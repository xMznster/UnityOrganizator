import CariqKit
import Foundation
import SwiftData

/// Where progress is stored. The app only knows this protocol, a cloud-backed version can replace it.
@MainActor protocol ProgressRepository {
    func load() throws -> PlayerProgress
    func save(_ progress: PlayerProgress) throws
}

// One row per car and per day instead of one big blob: later a sync only has to send rows that changed.

@Model final class PlayerRecord {
    var xp: Int = 0
    var credits: Int = 0
    var streak: Int = 0
    var bestStreak: Int = 0
    var lastLearningDay: Int?
    var lastRewardDay: Int?
    var lastRewardStep: Int?
    var lastFocus: String?
    /// Optional: rows from before the levels existed have none.
    var difficulty: String?
    /// `Workshop` as JSON; it is small and always changes as a whole.
    var workshop: Data?
    var bestEndless: Int = 0
    init() {}
}

@Model final class MasteryRecord {
    /// `Question.masteryKey`: the car's ID, with a prefix for engine and facelift knowledge.
    @Attribute(.unique) var vehicleID: String
    var correct: Int = 0
    var wrong: Int = 0
    var box: Int = 0
    var due: Int = 0
    var unlockedAt: Date?
    init(vehicleID: String) { self.vehicleID = vehicleID }
}

@Model final class AchievementRecord {
    @Attribute(.unique) var id: String
    var reachedAt: Date
    init(id: String, reachedAt: Date) {
        self.id = id
        self.reachedAt = reachedAt
    }
}

@Model final class DayRecord {
    @Attribute(.unique) var day: Int
    /// `DayStats` as JSON.
    var stats: Data
    init(day: Int, stats: Data) {
        self.day = day
        self.stats = stats
    }
}

@MainActor final class SwiftDataProgressRepository: ProgressRepository {
    private let context: ModelContext
    private var player: PlayerRecord?
    private var mastery: [String: MasteryRecord] = [:]
    private var days: [Int: DayRecord] = [:]
    private var achievements: [String: AchievementRecord] = [:]
    private var saved = PlayerProgress()

    init(inMemory: Bool = false) throws {
        let configuration = ModelConfiguration(isStoredInMemoryOnly: inMemory)
        let container = try ModelContainer(for: PlayerRecord.self, MasteryRecord.self, DayRecord.self, AchievementRecord.self,
                                           configurations: configuration)
        context = ModelContext(container)
        context.autosaveEnabled = false
    }

    func load() throws -> PlayerProgress {
        var p = PlayerProgress()
        player = try context.fetch(FetchDescriptor<PlayerRecord>()).first
        if let player {
            p.xp = player.xp
            p.credits = player.credits
            p.streak = player.streak
            p.bestStreak = player.bestStreak
            p.lastLearningDay = player.lastLearningDay.map(Day.init(number:))
            p.lastRewardDay = player.lastRewardDay.map(Day.init(number:))
            p.lastRewardStep = player.lastRewardStep
            p.lastFocus = player.lastFocus
            p.bestEndless = player.bestEndless
            p.difficulty = player.difficulty.flatMap(Difficulty.init) ?? .advanced
            if let data = player.workshop { p.workshop = try JSONDecoder().decode(Workshop.self, from: data) }
        }
        for record in try context.fetch(FetchDescriptor<MasteryRecord>()) {
            mastery[record.vehicleID] = record
            var item = Mastery(due: Day(number: record.due))
            item.correct = record.correct
            item.wrong = record.wrong
            item.box = record.box
            p.mastery[record.vehicleID] = item
            if let date = record.unlockedAt { p.unlocked[record.vehicleID] = date }
        }
        for record in try context.fetch(FetchDescriptor<AchievementRecord>()) {
            achievements[record.id] = record
            p.achievements[record.id] = record.reachedAt
        }
        for record in try context.fetch(FetchDescriptor<DayRecord>()) {
            days[record.day] = record
            p.days[Day(number: record.day)] = try JSONDecoder().decode(DayStats.self, from: record.stats)
        }
        saved = p
        return p
    }

    func save(_ p: PlayerProgress) throws {
        let row = player ?? PlayerRecord()
        if player == nil {
            context.insert(row)
            player = row
        }
        row.xp = p.xp
        row.credits = p.credits
        row.streak = p.streak
        row.bestStreak = p.bestStreak
        row.lastLearningDay = p.lastLearningDay?.number
        row.lastRewardDay = p.lastRewardDay?.number
        row.lastRewardStep = p.lastRewardStep
        row.lastFocus = p.lastFocus
        row.bestEndless = p.bestEndless
        row.difficulty = p.difficulty.rawValue
        if row.workshop == nil || p.workshop != saved.workshop { row.workshop = try JSONEncoder().encode(p.workshop) }

        for (id, item) in p.mastery where saved.mastery[id] != item || saved.unlocked[id] != p.unlocked[id] {
            let record = mastery[id] ?? MasteryRecord(vehicleID: id)
            if mastery[id] == nil {
                context.insert(record)
                mastery[id] = record
            }
            record.correct = item.correct
            record.wrong = item.wrong
            record.box = item.box
            record.due = item.due.number
            record.unlockedAt = p.unlocked[id]
        }
        for (id, record) in mastery where p.mastery[id] == nil {
            context.delete(record)
            mastery[id] = nil
        }
        for (day, stats) in p.days where saved.days[day] != stats {
            let data = try JSONEncoder().encode(stats)
            if let record = days[day.number] {
                record.stats = data
            } else {
                let record = DayRecord(day: day.number, stats: data)
                context.insert(record)
                days[day.number] = record
            }
        }
        for (number, record) in days where p.days[Day(number: number)] == nil {
            context.delete(record)
            days[number] = nil
        }
        for (id, date) in p.achievements where achievements[id] == nil {
            let record = AchievementRecord(id: id, reachedAt: date)
            context.insert(record)
            achievements[id] = record
        }
        for (id, record) in achievements where p.achievements[id] == nil {
            context.delete(record)
            achievements[id] = nil
        }
        try context.save()
        saved = p
    }
}
