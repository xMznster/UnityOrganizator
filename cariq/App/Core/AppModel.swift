import CariqKit
import Foundation
import Observation

/// The single source of truth for the UI: catalogue plus player progress.
///
/// Views never change progress directly; they call the methods here, which apply the rules from
/// `CariqKit` and hand the result to the repository. Dependencies are injected, so tests and previews
/// can run with an in-memory store and a fixed clock.
@MainActor @Observable
final class AppModel {
    let catalog: Catalog
    let photos: PhotoStore
    let sounds: SoundPlayer
    /// Topics the catalogue has questions for.
    let topics: [Focus]
    private(set) var progress: PlayerProgress
    /// Shown as a banner when saving failed; nothing is swallowed silently.
    private(set) var saveError: String?

    @ObservationIgnored private let repository: any ProgressRepository
    @ObservationIgnored private let clock: @MainActor () -> Date

    init(catalog: Catalog, photos: PhotoStore, sounds: SoundPlayer, repository: any ProgressRepository,
         clock: @escaping @MainActor () -> Date = { Date() }) throws {
        self.catalog = catalog
        self.photos = photos
        self.sounds = sounds
        self.repository = repository
        self.clock = clock
        progress = try repository.load()
        let day = Day(clock())
        today = day
        topics = Focus.topics.filter { RoundBuilder(catalog: catalog).isAvailable($0, day: day) }
        refillJobs()
        // Goals added by an update count for what was learned before it.
        let cars = progress.collectSpecialCars(catalog: catalog, at: clock())
        if !progress.collectAchievements(catalog: catalog, at: clock()).isEmpty || !cars.isEmpty { save() }
    }

    /// Kept as state so the dashboard changes over at midnight; refreshed whenever the app becomes active.
    private(set) var today: Day

    func refreshDay() {
        let day = Day(clock())
        if day != today { today = day }
    }

    // MARK: Derived

    var planner: LearningPlanner { LearningPlanner(catalog: catalog) }
    var challenges: [DailyChallenge] { DailyChallenge.forDay(today, catalog: catalog) }
    var missions: [WeeklyMission] { WeeklyMission.forWeek(of: today) }
    var todayStats: DayStats { progress.days[today] ?? DayStats() }
    var unlockedVehicles: [Vehicle] { progress.unlockedNewestFirst().compactMap(catalog.vehicle) }

    // MARK: Actions

    func claimDailyReward() {
        refreshDay()
        guard progress.claimDailyReward(on: today) != nil else { return }
        save()
    }

    func claim(_ challenge: DailyChallenge) {
        guard progress.claim(challenge, on: today) else { return }
        save()
    }

    func claim(_ mission: WeeklyMission) {
        guard progress.claim(mission, on: today) else { return }
        save()
    }

    func makeRound(_ focus: Focus) -> [Question] {
        refreshDay()
        var rng = SystemRandomNumberGenerator()
        return RoundBuilder(catalog: catalog).build(focus, progress: progress, day: today, using: &rng)
    }

    func makeEndlessBatch(_ batch: Int) -> [Question] {
        var rng = SystemRandomNumberGenerator()
        return RoundBuilder(catalog: catalog).endless(batch: batch, progress: progress, day: today, using: &rng)
    }

    func answer(_ question: Question, optionID: String, result: inout RoundResult) -> Bool {
        refreshDay()
        let correct = progress.answer(question, optionID: optionID, on: today, at: clock(), result: &result)
        save()
        return correct
    }

    func finish(_ focus: Focus, result: inout RoundResult) {
        progress.finishRound(focus, on: today, result: &result)
        // Before the achievements, some of which count the cars in the garage.
        result.unlocked += progress.collectSpecialCars(catalog: catalog, at: clock())
        result.achievements = progress.collectAchievements(catalog: catalog, at: clock())
        result.credits += result.achievements.reduce(0) { $0 + $1.credits }
        refillJobs()
        save()
    }

    /// Returns the achievements that came with it, or `nil` when something is still missing.
    func upgrade(_ area: Workshop.Area) -> [Achievement]? {
        guard progress.upgrade(area) else { return nil }
        let achievements = progress.collectAchievements(catalog: catalog, at: clock())
        save()
        return achievements
    }

    private func refillJobs() {
        var rng = SystemRandomNumberGenerator()
        progress.refillJobs(catalog: catalog, using: &rng)
    }

    func setDifficulty(_ difficulty: Difficulty) {
        progress.difficulty = difficulty
        save()
    }

    func resetProgress() {
        let difficulty = progress.difficulty
        progress = PlayerProgress()
        progress.difficulty = difficulty
        refillJobs()
        save()
    }

    private func save() {
        do {
            try repository.save(progress)
            saveError = nil
        } catch {
            saveError = "Fortschritt konnte nicht gespeichert werden: \(error.localizedDescription)"
        }
    }
}
