import Foundation

/// All tuning values of the economy in one place.
public enum Economy {
    public static let creditsPerCorrect = 5
    public static let perfectRoundXP = 30
    public static let perfectRoundCredits = 20
    public static let endlessLives = 3
    public static let dailyRewards = [50, 60, 75, 90, 110, 130, 200]
}

public struct DailyReward: Hashable, Sendable {
    /// 0…6
    public let step: Int
    public let credits: Int
    public let isClaimed: Bool
}

public struct DailyChallenge: Identifiable, Hashable, Sendable {
    public enum Kind: Hashable, Sendable {
        case correctAnswers
        case perfectRound
        case manufacturerRound(String)
        /// A round about one of `Focus.silentTopics`.
        case topicRound(Focus)
    }

    public let id: String
    public let kind: Kind
    public let goal: Int
    public let xp: Int
    public let credits: Int

    public func progress(in stats: DayStats) -> Int {
        let value = switch kind {
        case .correctAnswers: stats.correct
        case .perfectRound: stats.perfectRounds
        case .manufacturerRound(let id): stats.manufacturerRounds[id] ?? 0
        case .topicRound(let focus): stats.topicRounds?[focus.storageKey] ?? 0
        }
        return min(value, goal)
    }

    /// The same three challenges for everyone on the same day, without a server.
    public static func forDay(_ day: Day, catalog: Catalog) -> [DailyChallenge] {
        var rng = SeededGenerator(seed: UInt64(bitPattern: Int64(day.number)))
        let goal = [10, 15, 20].randomElement(using: &rng)!
        let makers = catalog.manufacturers.filter { catalog.vehicles(of: $0.id).count >= 3 }
        var result = [
            DailyChallenge(id: "correct", kind: .correctAnswers, goal: goal, xp: goal * 3, credits: goal * 2),
        ]
        let topics = Focus.silentTopics.filter { RoundBuilder(catalog: catalog).isAvailable($0, day: day) }
        // Every other day the second challenge is about a topic instead of a brand.
        if day.number.isMultiple(of: 2), let topic = topics.randomElement(using: &rng) {
            result.append(DailyChallenge(id: "topic", kind: .topicRound(topic), goal: 1, xp: 40, credits: 30))
        } else if let maker = makers.randomElement(using: &rng) {
            result.append(DailyChallenge(id: "maker", kind: .manufacturerRound(maker.id), goal: 1, xp: 30, credits: 25))
        }
        result.append(DailyChallenge(id: "perfect", kind: .perfectRound, goal: 1, xp: 50, credits: 40))
        return result
    }
}

/// Three goals from Monday to Sunday. Like the daily ones they follow from the date alone.
public struct WeeklyMission: Identifiable, Hashable, Sendable {
    public enum Kind: String, CaseIterable, Sendable { case correctAnswers, learningDays, topicRounds, jobs, perfectRounds }

    public let kind: Kind
    public let goal: Int
    public let xp: Int
    public let credits: Int
    /// Stored next to the daily challenges of the week's Monday.
    public var id: String { "week-\(kind.rawValue)" }

    public static func forWeek(of day: Day) -> [WeeklyMission] {
        var rng = SeededGenerator(seed: UInt64(bitPattern: Int64(day.startOfWeek.number)) &* 7_919)
        let others = Kind.allCases.dropFirst().shuffled(using: &rng).prefix(2)
        return ([.correctAnswers] + others).map { kind in
            let goals = switch kind {
            case .correctAnswers: [60, 80, 100]
            case .learningDays: [4, 5]
            case .topicRounds: [4, 6]
            case .jobs: [5, 8]
            case .perfectRounds: [2, 3]
            }
            return WeeklyMission(kind: kind, goal: goals.randomElement(using: &rng)!, xp: 100, credits: 120)
        }
    }
}

public struct WeekSummary: Hashable, Sendable {
    public let start: Day
    /// XP Monday to Sunday.
    public let xpPerDay: [Int]
    public var total: Int { xpPerDay.reduce(0, +) }
    /// Place of this week among all of the user's own weeks, 1 = best.
    public let rank: Int
    public let weeks: Int
}

extension PlayerProgress {
    public func dailyReward(on day: Day) -> DailyReward {
        let count = Economy.dailyRewards.count
        if lastRewardDay == day, let step = lastRewardStep {
            return DailyReward(step: step, credits: Economy.dailyRewards[step], isClaimed: true)
        }
        let continues = lastRewardDay.map { day - $0 == 1 } ?? false
        let step = continues ? ((lastRewardStep ?? -1) + 1) % count : 0
        return DailyReward(step: step, credits: Economy.dailyRewards[step], isClaimed: false)
    }

    /// Returns the credits paid out, or `nil` when today's reward is already taken or the clock went backwards.
    @discardableResult
    public mutating func claimDailyReward(on day: Day) -> Int? {
        if let last = lastRewardDay, day <= last { return nil }
        let reward = dailyReward(on: day)
        lastRewardDay = day
        lastRewardStep = reward.step
        credits += reward.credits
        return reward.credits
    }

    @discardableResult
    public mutating func claim(_ challenge: DailyChallenge, on day: Day) -> Bool {
        var stats = days[day] ?? DayStats()
        guard challenge.progress(in: stats) >= challenge.goal,
              stats.claimedChallenges.insert(challenge.id).inserted else { return false }
        stats.xp += challenge.xp
        days[day] = stats
        xp += challenge.xp
        credits += challenge.credits
        return true
    }

    public func value(of mission: WeeklyMission, on day: Day) -> Int {
        let week = (0..<7).compactMap { days[day.startOfWeek + $0] }
        let value = switch mission.kind {
        case .correctAnswers: week.reduce(0) { $0 + $1.correct }
        case .learningDays: week.filter { $0.answered > 0 }.count
        case .topicRounds: week.reduce(0) { $0 + ($1.topicRounds?.values.reduce(0, +) ?? 0) }
        case .jobs: week.reduce(0) { $0 + ($1.jobs ?? 0) }
        case .perfectRounds: week.reduce(0) { $0 + $1.perfectRounds }
        }
        return min(value, mission.goal)
    }

    public func isClaimed(_ mission: WeeklyMission, on day: Day) -> Bool {
        days[day.startOfWeek]?.claimedChallenges.contains(mission.id) ?? false
    }

    @discardableResult
    public mutating func claim(_ mission: WeeklyMission, on day: Day) -> Bool {
        guard value(of: mission, on: day) >= mission.goal,
              days[day.startOfWeek, default: DayStats()].claimedChallenges.insert(mission.id).inserted else { return false }
        days[day, default: DayStats()].xp += mission.xp
        xp += mission.xp
        credits += mission.credits
        return true
    }

    public func week(of day: Day) -> WeekSummary {
        let start = day.startOfWeek
        var totals: [Day: Int] = [start: 0]
        for (d, stats) in days { totals[d.startOfWeek, default: 0] += stats.xp }
        let own = totals[start]!
        return WeekSummary(
            start: start,
            xpPerDay: (0..<7).map { days[start + $0]?.xp ?? 0 },
            rank: 1 + totals.values.filter { $0 > own }.count,
            weeks: totals.count
        )
    }
}
