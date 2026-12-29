import Foundation

public struct ManufacturerProgress: Identifiable, Hashable, Sendable {
    public let manufacturer: Manufacturer
    public let recognised: Int
    public let total: Int
    public let correct: Int
    public let answered: Int
    public var id: String { manufacturer.id }
    public var fraction: Double { total == 0 ? 0 : Double(recognised) / Double(total) }
    public var accuracy: Double? { answered == 0 ? nil : Double(correct) / Double(answered) }
}

public struct Recommendation: Identifiable, Hashable, Sendable {
    public enum Reason: Hashable, Sendable {
        case due(Int)
        case weak(accuracy: Double)
        case untouched
        case almostDone(missing: Int)
    }

    public let focus: Focus
    public let reason: Reason
    /// Represents the session.
    public let cover: Photo
    public var id: String { focus.storageKey }
}

/// Derives everything the dashboard suggests from catalogue and progress; stores nothing itself.
public struct LearningPlanner: Sendable {
    let catalog: Catalog

    public init(catalog: Catalog) { self.catalog = catalog }

    public func progress(of manufacturer: Manufacturer, in player: PlayerProgress) -> ManufacturerProgress {
        let cars = catalog.vehicles(of: manufacturer.id)
        let records = cars.compactMap { player.mastery[$0.id] }
        let correct = records.reduce(0) { $0 + $1.correct }
        return ManufacturerProgress(
            manufacturer: manufacturer,
            recognised: records.filter { $0.correct > 0 }.count,
            total: cars.count,
            correct: correct,
            answered: correct + records.reduce(0) { $0 + $1.wrong }
        )
    }

    /// The round behind "Weiterlernen": the last topic, unless enough repetitions have piled up.
    public func next(for player: PlayerProgress, on day: Day) -> Focus {
        if RoundBuilder(catalog: catalog).dueVehicles(player, on: day).count >= RoundBuilder.length { return .review }
        guard let focus = player.lastFocus.flatMap(Focus.init(storageKey:)) else { return .mixed }
        switch focus {
        case .manufacturer(let id) where catalog.vehicles(of: id).isEmpty: return .mixed
        case .review: return .mixed
        // A finished lesson leads on to all of them.
        case .lesson: return .technology
        case .job, .endless: return .mixed
        default: return focus
        }
    }

    public func cover(for focus: Focus, player: PlayerProgress, on day: Day) -> Photo? {
        switch focus {
        case .technology: return catalog.lessons.isEmpty ? nil : catalog.lessons[abs(day.number) % catalog.lessons.count].photo
        case .lesson(let id): return catalog.lesson(id)?.photo
        case .job(let job): return catalog.vehicle(job.vehicleID)?.heroPhoto
        default: break
        }
        let pool = RoundBuilder(catalog: catalog).pool(for: focus, progress: player, day: day)
        guard !pool.isEmpty else { return nil }
        return pool[abs(day.number) % pool.count].heroPhoto
    }

    public func recommendations(for player: PlayerProgress, on day: Day, limit: Int = 5) -> [Recommendation] {
        var result: [Recommendation] = []
        func add(_ focus: Focus, _ reason: Recommendation.Reason) {
            guard !result.contains(where: { $0.focus == focus }),
                  let cover = cover(for: focus, player: player, on: day) else { return }
            result.append(Recommendation(focus: focus, reason: reason, cover: cover))
        }

        let due = RoundBuilder(catalog: catalog).dueVehicles(player, on: day).count
        if due > 0 { add(.review, .due(due)) }

        let all = catalog.manufacturers.map { progress(of: $0, in: player) }.filter { $0.total > 0 }
        if let weak = all.filter({ $0.answered >= 4 && $0.accuracy! < 0.75 }).min(by: { $0.accuracy! < $1.accuracy! }) {
            add(.manufacturer(weak.id), .weak(accuracy: weak.accuracy!))
        }
        if let close = all.filter({ $0.fraction >= 0.5 && $0.recognised < $0.total }).max(by: { $0.fraction < $1.fraction }) {
            add(.manufacturer(close.id), .almostDone(missing: close.total - close.recognised))
        }
        // New topics once the first cars are known, before then brands are the better start.
        if all.reduce(0, { $0 + $1.recognised }) >= 5 {
            for topic in Focus.silentTopics where player.score(of: topic).answered == 0 { add(topic, .untouched) }
        }
        var rng = SeededGenerator(seed: UInt64(bitPattern: Int64(day.number)) ^ 0xCA12)
        for maker in all.filter({ $0.answered == 0 && $0.total >= 3 }).shuffled(using: &rng) where result.count < limit {
            add(.manufacturer(maker.id), .untouched)
        }
        return Array(result.prefix(limit))
    }
}
