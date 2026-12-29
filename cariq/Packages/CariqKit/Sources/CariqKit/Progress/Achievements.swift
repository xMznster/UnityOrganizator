import Foundation

/// A lasting goal. Everything is derived from progress, so nothing can be counted twice or get lost.
public struct Achievement: Identifiable, Hashable, Sendable {
    public enum Kind: Hashable, Sendable {
        case recognisedCars, garage, legends, completeBrands
        case correctAnswers, perfectRounds, streak
        case topic(Focus)
        case lessons
        case jobs, workshopLevels
        case endless

        var key: String {
            switch self {
            case .recognisedCars: "cars"
            case .garage: "garage"
            case .legends: "legends"
            case .completeBrands: "brands"
            case .correctAnswers: "answers"
            case .perfectRounds: "perfect"
            case .streak: "streak"
            case .topic(let focus): focus.storageKey
            case .lessons: "lessons"
            case .jobs: "jobs"
            case .workshopLevels: "workshop"
            case .endless: "endless"
            }
        }
    }

    public let kind: Kind
    public let goal: Int
    public let credits: Int
    /// Stored; never change the keys.
    public var id: String { "\(kind.key)-\(goal)" }

    /// Every kind in rising steps, the easiest first.
    public static let all: [Achievement] = [
        (.recognisedCars, [10, 50, 100]),
        (.garage, [1, 10, 50]),
        (.legends, [1, 10]),
        (.completeBrands, [1, 5, 15]),
        (.correctAnswers, [50, 500, 2500]),
        (.perfectRounds, [1, 10, 50]),
        (.streak, [3, 7, 30]),
        (.lessons, [1, 10, 20]),
        (.endless, [15, 40, 80]),
        (.jobs, [1, 25, 150]),
        (.workshopLevels, [5, 20, 35]),
        (.topic(.details), [20, 150]),
        (.topic(.specs), [20, 150]),
        (.topic(.sounds), [10, 60]),
        (.topic(.engines), [20, 150]),
        (.topic(.compare), [20, 150]),
        (.topic(.facelift), [20, 100]),
    ].flatMap { (kind: Kind, goals: [Int]) in
        zip(goals, [50, 150, 400]).map { Achievement(kind: kind, goal: $0, credits: $1) }
    }

    /// Not capped, so the caller can show "63 of 50".
    public func value(in player: PlayerProgress, catalog: Catalog) -> Int {
        switch kind {
        case .recognisedCars: player.carMastery.values.filter { $0.correct > 0 }.count
        case .garage: player.unlocked.count
        case .legends: player.unlocked.keys.filter { [.legendary, .mythic].contains(catalog.vehicle($0)?.generation.rarity) }.count
        case .completeBrands:
            catalog.manufacturers.map { LearningPlanner(catalog: catalog).progress(of: $0, in: player) }
                // Brands with a single car would be a gift.
                .filter { $0.total > 1 && $0.recognised == $0.total }.count
        case .correctAnswers: player.correct
        case .perfectRounds: player.days.values.reduce(0) { $0 + $1.perfectRounds }
        case .streak: player.bestStreak
        case .topic(let focus): player.score(of: focus).correct
        case .lessons: catalog.lessons.filter { $0.isComplete(for: player) }.count
        case .jobs: player.workshop.finishedJobs
        case .workshopLevels: player.workshop.totalLevel
        case .endless: player.bestEndless
        }
    }
}

extension PlayerProgress {
    /// Records and pays whatever has been reached since the last call.
    @discardableResult
    public mutating func collectAchievements(catalog: Catalog, at now: Date) -> [Achievement] {
        let reached = Achievement.all.filter { achievements[$0.id] == nil && $0.value(in: self, catalog: catalog) >= $0.goal }
        for item in reached {
            achievements[item.id] = now
            credits += item.credits
        }
        return reached
    }
}
