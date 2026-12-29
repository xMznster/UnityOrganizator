import Foundation

public struct Question: Identifiable, Hashable, Sendable {
    public enum Kind: Hashable, Sendable {
        /// Which manufacturer built this car?
        case manufacturer
        /// Which model and generation is it?
        case generation
    }

    public struct Option: Identifiable, Hashable, Sendable {
        public let id: String
        public let title: String
        public let subtitle: String?
    }

    public let id: Int
    public let kind: Kind
    public let vehicle: Vehicle
    public let photo: Photo
    public let options: [Option]
    public let answerID: String

    public var xp: Int { kind == .manufacturer ? 8 : 12 }
}

/// What a learning round is about.
public enum Focus: Hashable, Sendable {
    case mixed
    case manufacturer(String)
    /// Cars whose repetition is due.
    case review

    public var storageKey: String {
        switch self {
        case .mixed: "mixed"
        case .review: "review"
        case .manufacturer(let id): "maker:\(id)"
        }
    }

    public init?(storageKey: String) {
        switch storageKey {
        case "mixed": self = .mixed
        case "review": self = .review
        case let key where key.hasPrefix("maker:"): self = .manufacturer(String(key.dropFirst(6)))
        default: return nil
        }
    }
}

public struct RoundBuilder: Sendable {
    public static let length = 8
    let catalog: Catalog

    public init(catalog: Catalog) { self.catalog = catalog }

    /// Cars due for repetition first, then new ones, then whatever comes up next.
    public func build(_ focus: Focus, progress: PlayerProgress, day: Day,
                      using rng: inout some RandomNumberGenerator) -> [Question] {
        let pool = pool(for: focus, progress: progress, day: day)
        func priority(_ vehicle: Vehicle) -> Int {
            guard let mastery = progress.mastery[vehicle.id] else { return 1 }
            return mastery.due <= day ? 0 : 2 + (mastery.due - day)
        }
        var picked = Array(
            pool.shuffled(using: &rng).sorted { priority($0) < priority($1) }.prefix(Self.length)
        )
        // Manufacturers with few cars repeat them, with another photo where there is one.
        if !pool.isEmpty {
            while picked.count < Self.length { picked += pool.shuffled(using: &rng).prefix(Self.length - picked.count) }
        }

        var used: [String: Int] = [:]
        return picked.enumerated().compactMap { index, vehicle in
            let turn = used[vehicle.id, default: 0]
            used[vehicle.id] = turn + 1
            return question(index, vehicle: vehicle, turn: turn, focus: focus, progress: progress, using: &rng)
        }
    }

    func pool(for focus: Focus, progress: PlayerProgress, day: Day) -> [Vehicle] {
        let cars = switch focus {
        case .mixed: catalog.vehicles
        case .manufacturer(let id): catalog.vehicles(of: id)
        case .review: dueVehicles(progress, on: day)
        }
        return cars.filter { !$0.generation.photos.isEmpty }
    }

    public func dueVehicles(_ progress: PlayerProgress, on day: Day) -> [Vehicle] {
        catalog.vehicles.filter { progress.mastery[$0.id].map { $0.due <= day } ?? false }
    }

    private func question(_ index: Int, vehicle: Vehicle, turn: Int, focus: Focus, progress: PlayerProgress,
                          using rng: inout some RandomNumberGenerator) -> Question {
        let photos = vehicle.generation.photos
        let known = progress.mastery[vehicle.id]?.correct ?? 0
        // First contact shows the front; later any view can come up.
        let photo = known == 0 && turn == 0 ? vehicle.heroPhoto! : photos.randomElement(using: &rng)!

        // An unknown car starts with the easy question, unless the round already gives the brand away.
        var easy = known == 0 && turn == 0
        if case .manufacturer = focus { easy = false }

        if easy {
            let others = catalog.manufacturers.filter { $0.id != vehicle.manufacturer.id }
                .shuffled(using: &rng)
                // Same country first: Audi against BMW is a better question than Audi against Dodge.
                .sorted { ($0.country == vehicle.manufacturer.country ? 0 : 1) < ($1.country == vehicle.manufacturer.country ? 0 : 1) }
            let options = ([vehicle.manufacturer] + others.prefix(3)).shuffled(using: &rng)
            return Question(id: index, kind: .manufacturer, vehicle: vehicle, photo: photo,
                            options: options.map { .init(id: $0.id, title: $0.name, subtitle: nil) },
                            answerID: vehicle.manufacturer.id)
        }

        let distractors = catalog.vehicles.filter { $0.id != vehicle.id }
            .shuffled(using: &rng)
            .sorted { similarity($0, vehicle) > similarity($1, vehicle) }
            .prefix(3)
        let options = ([vehicle] + distractors).shuffled(using: &rng)
        return Question(id: index, kind: .generation, vehicle: vehicle, photo: photo,
                        options: options.map { .init(id: $0.id, title: $0.fullName, subtitle: $0.years) },
                        answerID: vehicle.id)
    }

    /// The closer the relation, the better the distractor.
    private func similarity(_ a: Vehicle, _ b: Vehicle) -> Int {
        (a.model.id == b.model.id ? 4 : 0)
            + (a.manufacturer.id == b.manufacturer.id ? 2 : 0)
            + (a.generation.segment == b.generation.segment ? 1 : 0)
    }
}

public struct RoundResult: Hashable, Sendable {
    public var correct = 0
    public var total = 0
    public var xp = 0
    public var credits = 0
    public var unlocked: [String] = []
    public var isPerfect: Bool { total > 0 && correct == total }

    public init() {}
}

extension PlayerProgress {
    /// Records one answer right away, so nothing is lost when the app is closed mid-round.
    public mutating func answer(_ question: Question, optionID: String, on day: Day, at now: Date,
                                result: inout RoundResult) -> Bool {
        let isCorrect = optionID == question.answerID
        touchStreak(on: day)

        var stats = days[day] ?? DayStats()
        stats.answered += 1
        result.total += 1

        var item = mastery[question.vehicle.id] ?? Mastery(due: day)
        item.record(correct: isCorrect, on: day)
        mastery[question.vehicle.id] = item

        if isCorrect {
            stats.correct += 1
            stats.xp += question.xp
            xp += question.xp
            credits += Economy.creditsPerCorrect
            result.correct += 1
            result.xp += question.xp
            result.credits += Economy.creditsPerCorrect
            if unlocked[question.vehicle.id] == nil,
               item.correct >= question.vehicle.generation.rarity.recognitionsToUnlock {
                unlocked[question.vehicle.id] = now
                result.unlocked.append(question.vehicle.id)
            }
        }
        days[day] = stats
        return isCorrect
    }

    public mutating func finishRound(_ focus: Focus, on day: Day, result: inout RoundResult) {
        guard result.total > 0 else { return }
        var stats = days[day] ?? DayStats()
        stats.rounds += 1
        if case .manufacturer(let id) = focus { stats.manufacturerRounds[id, default: 0] += 1 }
        if result.isPerfect {
            stats.perfectRounds += 1
            stats.xp += Economy.perfectRoundXP
            xp += Economy.perfectRoundXP
            credits += Economy.perfectRoundCredits
            result.xp += Economy.perfectRoundXP
            result.credits += Economy.perfectRoundCredits
        }
        days[day] = stats
        lastFocus = focus.storageKey
    }

    private mutating func touchStreak(on day: Day) {
        if let last = lastLearningDay {
            if day <= last { return }
            streak = day - last == 1 ? streak + 1 : 1
        } else {
            streak = 1
        }
        lastLearningDay = day
        bestStreak = max(bestStreak, streak)
    }
}
