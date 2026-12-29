import Foundation

/// What the user knows about one car. A Leitner box drives the repetition interval.
public struct Mastery: Codable, Hashable, Sendable {
    public var correct = 0
    public var wrong = 0
    public var box = 0
    public var due: Day

    public init(due: Day) { self.due = due }

    static let intervals = [0, 1, 3, 7, 16, 35]
    public var isMastered: Bool { box >= 4 }

    mutating func record(correct isCorrect: Bool, on day: Day) {
        if isCorrect {
            correct += 1
            // Several right answers on one day count as one step: spacing is what makes it stick.
            if due <= day || box == 0 { box = min(box + 1, Self.intervals.count - 1) }
        } else {
            wrong += 1
            box = 0
        }
        due = day + Self.intervals[box]
    }
}

public struct DayStats: Codable, Hashable, Sendable {
    public var xp = 0
    public var answered = 0
    public var correct = 0
    public var rounds = 0
    public var perfectRounds = 0
    /// Finished rounds per manufacturer focus.
    public var manufacturerRounds: [String: Int] = [:]
    public var claimedChallenges: Set<String> = []
    /// Finished engine and facelift rounds. Optional because stored days from the first version do not have it.
    public var topicRounds: [String: Int]?
    /// Paid workshop jobs, optional for the same reason.
    public var jobs: Int?

    public init() {}
}

/// Everything the app remembers about the user, as a plain value. Persistence and sync live outside.
public struct PlayerProgress: Codable, Hashable, Sendable {
    public var xp = 0
    public var credits = 0
    public var streak = 0
    public var bestStreak = 0
    public var lastLearningDay: Day?
    public var lastRewardDay: Day?
    /// Position in the seven-day reward cycle that was claimed last (0…6).
    public var lastRewardStep: Int?
    public var lastFocus: String?
    public var difficulty = Difficulty.advanced
    /// Keyed by `Question.masteryKey`: the car's ID for recognising it, with a prefix for the other topics.
    public var mastery: [String: Mastery] = [:]
    public var unlocked: [String: Date] = [:]
    /// Reached achievements by ID.
    public var achievements: [String: Date] = [:]
    public var days: [Day: DayStats] = [:]
    public var workshop = Workshop()
    /// Most right answers in one endless round.
    public var bestEndless = 0

    public init() {}

    public var level: Level { Level(xp: xp) }
    public var answered: Int { days.values.reduce(0) { $0 + $1.answered } }
    public var correct: Int { days.values.reduce(0) { $0 + $1.correct } }
    public var accuracy: Double? { answered == 0 ? nil : Double(correct) / Double(answered) }

    /// What is known about recognising cars, without the other topics.
    public var carMastery: [String: Mastery] { mastery.filter { !$0.key.contains("/") } }

    /// Right and all answers of one topic; for `.mixed` everything about recognising cars.
    public func score(of focus: Focus) -> (correct: Int, answered: Int) {
        let own = (focus.isTopic ? mastery.filter { $0.key.hasPrefix(focus.keyPrefix) } : carMastery).values
        let correct = own.reduce(0) { $0 + $1.correct }
        return (correct, correct + own.reduce(0) { $0 + $1.wrong })
    }

    /// The streak as it stands today; a missed day already counts as broken before the next answer.
    public func currentStreak(on day: Day) -> Int {
        guard let last = lastLearningDay, day - last <= 1 else { return 0 }
        return streak
    }

    public func unlockedNewestFirst() -> [String] {
        unlocked.sorted { ($0.value, $0.key) > ($1.value, $1.key) }.map(\.key)
    }
}

public struct Level: Hashable, Sendable {
    public let number: Int
    public let xpIntoLevel: Int
    public let xpForNext: Int
    public var fraction: Double { Double(xpIntoLevel) / Double(xpForNext) }

    /// Level n takes 100 + 50·(n−1) XP: the first ones come quickly, later ones need several good days.
    public init(xp: Int) {
        var number = 1, rest = max(0, xp)
        while rest >= Self.cost(number) {
            rest -= Self.cost(number)
            number += 1
        }
        self.number = number
        xpIntoLevel = rest
        xpForNext = Self.cost(number)
    }

    /// Levels at which the player gets a new title.
    public static let titleLevels = [1, 3, 6, 10, 15, 20, 30, 45]
    /// Index into `titleLevels`.
    public static func title(at level: Int) -> Int { titleLevels.lastIndex { $0 <= level } ?? 0 }
    public var title: Int { Self.title(at: number) }
    /// `nil` once the last title is reached.
    public var nextTitleLevel: Int? { Self.titleLevels.first { $0 > number } }

    static func cost(_ level: Int) -> Int { 100 + 50 * (level - 1) }
}
