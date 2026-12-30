import Foundation

public struct Question: Identifiable, Hashable, Sendable {
    public enum Kind: Hashable, Sendable {
        /// Which manufacturer built this car?
        case manufacturer
        /// Which model and generation is it?
        case generation
        /// Whose headlight, grille or rear light is this?
        case detail
        /// Which car has these figures?
        case specs(EngineVariant)
        /// Which car sounds like this?
        case sound(Sound)
        /// Does the photo show the car before or after its facelift?
        case facelift
        /// Something about one engine of the car.
        case engine(EngineTopic, EngineVariant)
        /// Which of four versions has the most power?
        case strongest
        /// Which of two cars wins? The options are the cars.
        case compare(Metric)
        /// Question number `item` of a technical lesson.
        case lesson(Lesson, item: Int)

        /// Only recognising a car on a photo moves it towards the garage.
        public var isRecognition: Bool { self == .manufacturer || self == .generation }
    }

    public enum EngineTopic: Hashable, Sendable, CaseIterable { case power, displacement, code, layout }

    public enum Metric: Hashable, Sendable, CaseIterable { case power, torque, displacement, sprint, topSpeed }

    public struct Option: Identifiable, Hashable, Sendable {
        public let id: String
        /// A name, an engine code or a bare number; the app adds units.
        public let title: String
        public var subtitle: String?
        /// The engine version behind this option; its figures are shown once the question is answered.
        public var variant: EngineVariant?
        public var photo: Photo?
    }

    public static let beforeFacelift = "before", afterFacelift = "after"

    public private(set) var id: Int
    public let kind: Kind
    /// The car it is about; technical questions have none.
    public let vehicle: Vehicle?
    public let photo: Photo
    public let options: [Option]
    public let answerID: String
    public var difficulty = Difficulty.advanced

    /// The whole car behind a close-up, a data sheet or a recording, to be shown once the question is answered.
    public var wholePhoto: Photo? {
        switch kind {
        case .detail: vehicle?.generation.photos.first { $0.pageURL == photo.pageURL }
        case .specs, .sound: photo
        default: nil
        }
    }

    public var xp: Int {
        let base = switch kind {
        case .manufacturer: 8
        case .facelift, .compare, .lesson: 10
        case .generation, .detail: 12
        case .engine, .strongest, .specs, .sound: 15
        }
        return difficulty == .expert ? base * 3 / 2 : base
    }

    func numbered(_ index: Int, difficulty: Difficulty) -> Question {
        var copy = self
        copy.id = index
        copy.difficulty = difficulty
        return copy
    }

    /// Each kind of knowledge about a car is repeated on its own schedule.
    public var masteryKey: String {
        let car = vehicle?.id ?? ""
        return switch kind {
        case .manufacturer, .generation: car
        case .detail: Focus.details.masteryKey(car)
        case .specs: Focus.specs.masteryKey(car)
        case .sound: Focus.sounds.masteryKey(car)
        case .facelift: Focus.facelift.masteryKey(car)
        case .engine, .strongest: Focus.engines.masteryKey(car)
        case .compare: Focus.compare.masteryKey(car)
        case .lesson(let lesson, let item): lesson.masteryKey(item)
        }
    }
}

public enum Difficulty: String, Codable, CaseIterable, Sendable {
    /// Clearly different answers, brands before models.
    case beginner
    /// Brands for unknown cars, then the closest relatives as answers.
    case advanced
    /// Always the exact model, no years as a hint, the other topics mixed in, more XP.
    case expert
}

/// What a learning round is about.
public enum Focus: Hashable, Sendable {
    case mixed
    case manufacturer(String)
    /// Cars whose repetition is due.
    case review
    case facelift
    /// Cars by their headlights, grilles and rear lights.
    case details
    /// Cars by their technical data.
    case specs
    /// Cars by the sound of their engine.
    case sounds
    case engines
    /// Two cars side by side.
    case compare
    /// Questions from all technical lessons.
    case technology
    case lesson(String)
    /// A customer job in the workshop.
    case job(Workshop.Job)
    /// Everything, ever harder, until `Economy.endlessLives` answers were wrong.
    case endless

    public var storageKey: String {
        switch self {
        case .mixed: "mixed"
        case .review: "review"
        case .facelift: "facelift"
        case .details: "details"
        case .specs: "specs"
        case .sounds: "sounds"
        case .engines: "engines"
        case .compare: "compare"
        case .technology: "technology"
        case .lesson(let id): "lesson:\(id)"
        case .job: "job"
        case .endless: "endless"
        case .manufacturer(let id): "maker:\(id)"
        }
    }

    public init?(storageKey: String) {
        switch storageKey {
        case "mixed": self = .mixed
        case "review": self = .review
        case "facelift": self = .facelift
        case "details": self = .details
        case "specs": self = .specs
        case "sounds": self = .sounds
        case "engines": self = .engines
        case "compare": self = .compare
        case "technology": self = .technology
        case "endless": self = .endless
        case let key where key.hasPrefix("lesson:"): self = .lesson(String(key.dropFirst(7)))
        case let key where key.hasPrefix("maker:"): self = .manufacturer(String(key.dropFirst(6)))
        default: return nil
        }
    }

    /// Topics that are not about recognising cars. They keep their own record.
    public static let topics: [Focus] = [.technology, .details, .specs, .sounds, .engines, .compare, .facelift]
    /// Topics that may turn up unasked. Not everyone can listen to an engine right now.
    public static let silentTopics = topics.filter { $0 != .sounds }
    public var isTopic: Bool {
        switch self {
        case .mixed, .manufacturer, .review, .job, .endless: false
        case .facelift, .details, .specs, .sounds, .engines, .compare, .technology, .lesson: true
        }
    }

    /// Start of every mastery key that belongs to this topic.
    var keyPrefix: String {
        switch self {
        case .mixed, .manufacturer, .review, .job, .endless: ""
        case .lesson(let id): "technology/\(id)/"
        case .facelift, .details, .specs, .sounds, .engines, .compare, .technology: storageKey + "/"
        }
    }

    func masteryKey(_ vehicleID: String) -> String { keyPrefix + vehicleID }
}

extension Lesson {
    func masteryKey(_ item: Int) -> String { Focus.lesson(id).keyPrefix + String(item) }

    /// How many of its questions have been answered correctly at least once.
    public func known(by player: PlayerProgress) -> Int {
        questions.indices.filter { (player.mastery[masteryKey($0)]?.correct ?? 0) > 0 }.count
    }
    public func isComplete(for player: PlayerProgress) -> Bool { known(by: player) == questions.count }
}

public struct RoundBuilder: Sendable {
    public static let length = 8
    let catalog: Catalog

    public init(catalog: Catalog) { self.catalog = catalog }

    /// Cars due for repetition first, then new ones, then whatever comes up next.
    public func build(_ focus: Focus, progress: PlayerProgress, day: Day,
                      using rng: inout some RandomNumberGenerator) -> [Question] {
        switch focus {
        case .technology: return lessonRound(catalog.lessons, progress: progress, day: day, using: &rng)
        case .lesson(let id): return lessonRound(catalog.lesson(id).map { [$0] } ?? [], progress: progress, day: day, using: &rng)
        case .endless: return endless(batch: 0, progress: progress, day: day, using: &rng)
        case .job(let job): return jobRound(job, progress: progress, day: day, using: &rng)
        default: break
        }
        let pool = pool(for: focus, progress: progress, day: day)
        func priority(_ vehicle: Vehicle) -> Int {
            guard let mastery = progress.mastery[focus.masteryKey(vehicle.id)] else { return 1 }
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
            var question = question(index, vehicle: vehicle, turn: turn, focus: focus, progress: progress, using: &rng)
            question?.difficulty = progress.difficulty
            return question
        }
    }

    private func lessonRound(_ lessons: [Lesson], progress: PlayerProgress, day: Day,
                             using rng: inout some RandomNumberGenerator) -> [Question] {
        func priority(_ key: String) -> Int {
            guard let mastery = progress.mastery[key] else { return 1 }
            return mastery.due <= day ? 0 : 2 + (mastery.due - day)
        }
        let picked = lessons.flatMap { lesson in lesson.questions.indices.map { (lesson: lesson, item: $0) } }
            .shuffled(using: &rng)
            .sorted { priority($0.lesson.masteryKey($0.item)) < priority($1.lesson.masteryKey($1.item)) }
            .prefix(Self.length)
        return picked.enumerated().map { index, pick in
            let item = pick.lesson.questions[pick.item]
            let options = ([item.answer] + item.wrong).shuffled(using: &rng).map { Question.Option(id: $0, title: $0) }
            return Question(id: index, kind: .lesson(pick.lesson, item: pick.item), vehicle: nil, photo: pick.lesson.photo,
                            options: options, answerID: item.answer, difficulty: progress.difficulty)
        }
    }

    /// The next questions of an endless round. The first batch is easy, from the third on it is expert level.
    public func endless(batch: Int, progress: PlayerProgress, day: Day, using rng: inout some RandomNumberGenerator) -> [Question] {
        var player = progress
        player.difficulty = Difficulty.allCases[min(batch, Difficulty.allCases.count - 1)]
        var sources = ([.mixed] + Focus.silentTopics).map { build($0, progress: player, day: day, using: &rng) }
        var result: [Question] = []
        // Cars first and most often, one question from each topic in between.
        for turn in 0..<Self.length * sources.count where result.count < Self.length {
            let source = turn.isMultiple(of: 2) ? 0 : 1 + (turn / 2 + batch) % (sources.count - 1)
            if !sources[source].isEmpty { result.append(sources[source].removeFirst()) }
        }
        return result.enumerated().map { $1.numbered(batch * Self.length + $0, difficulty: player.difficulty) }
    }

    /// Questions that fit the work: exhaust jobs ask about exhausts, the dyno about power.
    private func jobRound(_ job: Workshop.Job, progress: PlayerProgress, day: Day,
                          using rng: inout some RandomNumberGenerator) -> [Question] {
        guard let car = catalog.vehicle(job.vehicleID) else { return [] }
        let engines = EngineQuestions(catalog: catalog), compare = CompareQuestions(catalog: catalog)
        func theory(_ categories: [Lesson.Category]) -> [Question] {
            lessonRound(catalog.lessons.filter { categories.contains($0.category) }, progress: progress, day: day, using: &rng)
        }
        func about(_ make: (inout SeededGenerator) -> Question?) -> [Question] {
            var seeded = SeededGenerator(seed: rng.next())
            return (0..<8).compactMap { _ in make(&seeded) }
        }
        let engineQuestions = about { engines.question(0, about: car, using: &$0) }
        let comparisons = about { compare.question(0, about: car, difficulty: progress.difficulty, using: &$0) }
        // The first list opens the job, then they take turns.
        let sources: [[Question]] = switch job.area {
        case .engine: [engineQuestions, theory([.engine, .boost])]
        case .exhaust: [theory([.exhaust])]
        case .wheels: [theory([.chassis, .drive])]
        case .diagnostics: [theory([.gearbox, .exhaust, .boost])]
        case .paint: [about { generation(0, vehicle: car, using: &$0) },
                      build(.facelift, progress: progress, day: day, using: &rng)]
        case .testing: [comparisons, theory([.chassis])]
        case .dyno: [engineQuestions, comparisons, theory([.boost])]
        }
        var result: [Question] = [], asked: Set<String> = []
        for turn in 0..<Self.length {
            for source in sources where turn < source.count && result.count < Workshop.questionsPerJob {
                let q = source[turn]
                // By what the player sees: the same two cars with other engines would feel like a repetition.
                let key = q.masteryKey + "\(q.kind)" + q.options.map(\.title).sorted().joined()
                if asked.insert(key).inserted { result.append(q.numbered(result.count, difficulty: progress.difficulty)) }
            }
        }
        // A car with little data: fill up with theory, so that every job has the same length.
        for q in theory(Lesson.Category.allCases) where result.count < Workshop.questionsPerJob {
            if !result.contains(where: { $0.masteryKey == q.masteryKey }) { result.append(q.numbered(result.count, difficulty: progress.difficulty)) }
        }
        return result
    }

    /// Which generation of the model stands in the yard? Several photos, the closest relatives as answers.
    private func generation(_ index: Int, vehicle: Vehicle, using rng: inout some RandomNumberGenerator) -> Question? {
        guard let photo = vehicle.generation.photos.randomElement(using: &rng) else { return nil }
        let others = catalog.vehicles.filter { $0.id != vehicle.id }.shuffled(using: &rng)
            .sorted { similarity($0, vehicle) > similarity($1, vehicle) }.prefix(3)
        return Question(id: index, kind: .generation, vehicle: vehicle, photo: photo,
                        options: ([vehicle] + others).shuffled(using: &rng).map { .init(id: $0.id, title: $0.fullName, subtitle: $0.years) },
                        answerID: vehicle.id)
    }

    /// Whether the catalogue has anything to ask about this.
    public func isAvailable(_ focus: Focus, day: Day) -> Bool {
        switch focus {
        case .technology: !catalog.lessons.isEmpty
        case .lesson(let id): catalog.lesson(id) != nil
        case .job(let job): catalog.vehicle(job.vehicleID) != nil
        default: !pool(for: focus, progress: PlayerProgress(), day: day).isEmpty
        }
    }

    func pool(for focus: Focus, progress: PlayerProgress, day: Day) -> [Vehicle] {
        let cars: [Vehicle] = switch focus {
        case .mixed, .endless: catalog.vehicles
        case .manufacturer(let id): catalog.vehicles(of: id)
        case .review: dueVehicles(progress, on: day)
        case .technology, .lesson, .job: []
        case .facelift: catalog.vehicles.filter { !faceliftPhotos($0).isEmpty }
        case .details: catalog.vehicles.filter { $0.generation.details?.isEmpty == false }
        case .specs: catalog.vehicles.filter { SpecQuestions(catalog: catalog).canAsk(about: $0) }
        case .sounds: catalog.vehicles.filter { $0.generation.sound != nil }
        case .engines: catalog.vehicles.filter { EngineQuestions(catalog: catalog).canAsk(about: $0) }
        case .compare: catalog.vehicles.filter { CompareQuestions(catalog: catalog).canAsk(about: $0) }
        }
        return cars.filter { !$0.generation.photos.isEmpty }
    }

    public func dueVehicles(_ progress: PlayerProgress, on day: Day) -> [Vehicle] {
        catalog.vehicles.filter { progress.mastery[$0.id].map { $0.due <= day } ?? false }
    }

    private func question(_ index: Int, vehicle: Vehicle, turn: Int, focus: Focus, progress: PlayerProgress,
                          using rng: inout some RandomNumberGenerator) -> Question? {
        let known = progress.mastery[vehicle.id]?.correct ?? 0
        let engines = EngineQuestions(catalog: catalog), compare = CompareQuestions(catalog: catalog)
        switch focus {
        case .facelift: return facelift(index, vehicle: vehicle, using: &rng)
        case .details: return detail(index, vehicle: vehicle, difficulty: progress.difficulty, using: &rng)
        case .specs: return SpecQuestions(catalog: catalog).question(index, about: vehicle, difficulty: progress.difficulty, using: &rng)
        case .sounds: return sound(index, vehicle: vehicle, difficulty: progress.difficulty, using: &rng)
        case .engines: return engines.question(index, about: vehicle, using: &rng)
        case .compare: return compare.question(index, about: vehicle, difficulty: progress.difficulty, using: &rng)
        case .mixed where progress.difficulty == .expert && known > 0 && Int.random(in: 0..<3, using: &rng) == 0:
            // A due car keeps its place in the queue, this question does not count as recognising it.
            let extra = switch Int.random(in: 0..<5, using: &rng) {
            case 0: facelift(index, vehicle: vehicle, using: &rng)
            case 3: SpecQuestions(catalog: catalog).question(index, about: vehicle, difficulty: .expert, using: &rng)
            case 2: detail(index, vehicle: vehicle, difficulty: .expert, using: &rng)
            case 1: compare.question(index, about: vehicle, difficulty: .expert, using: &rng)
            default: engines.question(index, about: vehicle, using: &rng)
            }
            if let extra { return extra }
        default: break
        }

        let photos = vehicle.generation.photos
        let firstContact = known == 0 && turn == 0
        // First contact shows the front; later any view can come up.
        let photo = firstContact ? vehicle.heroPhoto! : photos.randomElement(using: &rng)!

        // An unknown car starts with the easy question, unless the round already gives the brand away.
        var easy = firstContact && progress.difficulty != .expert
        if case .manufacturer = focus { easy = false }

        if easy {
            let others = catalog.manufacturers.filter { $0.id != vehicle.manufacturer.id }
                .shuffled(using: &rng)
                // Same country first: Audi against BMW is a better question than Audi against Dodge.
                .sorted { ($0.country == vehicle.manufacturer.country ? 0 : 1) < ($1.country == vehicle.manufacturer.country ? 0 : 1) }
            let options = ([vehicle.manufacturer] + others.prefix(3)).shuffled(using: &rng)
            return Question(id: index, kind: .manufacturer, vehicle: vehicle, photo: photo,
                            options: options.map { .init(id: $0.id, title: $0.name) }, answerID: vehicle.manufacturer.id)
        }

        var oneBrand = false
        if case .manufacturer = focus { oneBrand = true }
        func score(_ other: Vehicle) -> Int {
            progress.difficulty == .beginner ? contrast(other, vehicle, oneBrand: oneBrand) : similarity(other, vehicle)
        }
        let distractors = catalog.vehicles.filter { $0.id != vehicle.id }
            .shuffled(using: &rng)
            .sorted { score($0) > score($1) }
            .prefix(3)
        let options = ([vehicle] + distractors).shuffled(using: &rng)
        return Question(id: index, kind: .generation, vehicle: vehicle, photo: photo,
                        options: options.map {
                            .init(id: $0.id, title: $0.fullName, subtitle: progress.difficulty == .expert ? nil : $0.years)
                        },
                        answerID: vehicle.id)
    }

    /// Whose light or grille is this? Relatives as answers: the badge on a grille would otherwise give it away.
    private func detail(_ index: Int, vehicle: Vehicle, difficulty: Difficulty, using rng: inout some RandomNumberGenerator) -> Question? {
        guard let photo = vehicle.generation.details?.randomElement(using: &rng) else { return nil }
        let others = catalog.vehicles.filter { $0.id != vehicle.id }.shuffled(using: &rng).sorted {
            difficulty == .beginner
                ? contrast($0, vehicle, oneBrand: photo.view == .grille) > contrast($1, vehicle, oneBrand: photo.view == .grille)
                : similarity($0, vehicle) > similarity($1, vehicle)
        }.prefix(3)
        return Question(id: index, kind: .detail, vehicle: vehicle, photo: photo,
                        options: ([vehicle] + others).shuffled(using: &rng).map {
                            .init(id: $0.id, title: $0.fullName, subtitle: difficulty == .expert ? nil : $0.years)
                        },
                        answerID: vehicle.id)
    }

    /// Only experts have to tell two engines with the same layout apart.
    private func sound(_ index: Int, vehicle: Vehicle, difficulty: Difficulty, using rng: inout some RandomNumberGenerator) -> Question? {
        guard let sound = vehicle.generation.sound, let photo = vehicle.heroPhoto else { return nil }
        var layouts: Set<String> = [sound.layout]
        var others: [Vehicle] = []
        for other in catalog.vehicles.shuffled(using: &rng) where other.id != vehicle.id && others.count < 3 {
            guard let layout = other.generation.sound?.layout else { continue }
            if difficulty == .expert || layouts.insert(layout).inserted { others.append(other) }
        }
        guard others.count == 3 else { return nil }
        return Question(id: index, kind: .sound(sound), vehicle: vehicle, photo: photo,
                        options: ([vehicle] + others).shuffled(using: &rng).map {
                            .init(id: $0.id, title: $0.fullName, subtitle: difficulty == .expert ? nil : $0.generation.sound?.version)
                        },
                        answerID: vehicle.id)
    }

    /// Photos that show clearly which side of the facelift the car is on.
    private func faceliftPhotos(_ vehicle: Vehicle) -> [Photo] {
        vehicle.generation.faceliftYear == nil ? [] : vehicle.generation.photos.filter { $0.facelift != nil }
    }

    private func facelift(_ index: Int, vehicle: Vehicle, using rng: inout some RandomNumberGenerator) -> Question? {
        let photos = faceliftPhotos(vehicle)
        // Both answers equally likely, however many photos there are of each.
        let wanted = Bool.random(using: &rng)
        guard let photo = photos.filter({ $0.facelift == wanted }).randomElement(using: &rng) ?? photos.randomElement(using: &rng)
        else { return nil }
        return Question(id: index, kind: .facelift, vehicle: vehicle, photo: photo,
                        options: [.init(id: Question.beforeFacelift, title: ""), .init(id: Question.afterFacelift, title: "")],
                        answerID: photo.facelift == true ? Question.afterFacelift : Question.beforeFacelift)
    }

    /// The closer the relation, the better the distractor.
    private func similarity(_ a: Vehicle, _ b: Vehicle) -> Int {
        (a.model.id == b.model.id ? 4 : 0)
            + (a.manufacturer.id == b.manufacturer.id ? 2 : 0)
            + (a.generation.segment == b.generation.segment ? 1 : 0)
    }

    /// For beginners: another model, and unless the whole round is about one brand, another brand.
    private func contrast(_ a: Vehicle, _ b: Vehicle, oneBrand: Bool) -> Int {
        (a.model.id != b.model.id ? 4 : 0) + ((a.manufacturer.id == b.manufacturer.id) == oneBrand ? 2 : 0)
    }
}

public struct RoundResult: Hashable, Sendable {
    public var correct = 0
    public var total = 0
    public var xp = 0
    public var credits = 0
    public var unlocked: [String] = []
    /// Reached with this round; their credits are included above.
    public var achievements: [Achievement] = []
    /// What the customer paid, included in the credits above. `nil` when the round was not a job.
    public var jobPay: Int?
    /// The best endless round so far, this one included. `nil` in all other rounds.
    public var endlessRecord: Int?
    public var isNewRecord = false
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

        var item = mastery[question.masteryKey] ?? Mastery(due: day)
        item.record(correct: isCorrect, on: day)
        mastery[question.masteryKey] = item

        if isCorrect {
            stats.correct += 1
            stats.xp += question.xp
            xp += question.xp
            credits += Economy.creditsPerCorrect
            result.correct += 1
            result.xp += question.xp
            result.credits += Economy.creditsPerCorrect
            if question.kind.isRecognition, let vehicle = question.vehicle, unlocked[vehicle.id] == nil,
               SpecialGoal.all[vehicle.id] == nil,
               item.correct >= vehicle.generation.rarity.recognitionsToUnlock {
                unlocked[vehicle.id] = now
                result.unlocked.append(vehicle.id)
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
        if focus.isTopic { stats.topicRounds = (stats.topicRounds ?? [:]).merging([focus.storageKey: 1], uniquingKeysWith: +) }
        if focus == .endless {
            result.isNewRecord = result.correct > bestEndless
            bestEndless = max(bestEndless, result.correct)
            result.endlessRecord = bestEndless
        } else if result.isPerfect {
            stats.perfectRounds += 1
            stats.xp += Economy.perfectRoundXP
            xp += Economy.perfectRoundXP
            credits += Economy.perfectRoundCredits
            result.xp += Economy.perfectRoundXP
            result.credits += Economy.perfectRoundCredits
        }
        if case .job(let job) = focus {
            let paid = finish(job, result: result)
            if paid > 0 { stats.jobs = (stats.jobs ?? 0) + 1 }
            result.jobPay = paid
            result.credits += paid
        } else {
            lastFocus = focus.storageKey
        }
        days[day] = stats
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
