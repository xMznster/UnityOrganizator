import Foundation

/// The mythic cars are not earned by recognising them often, but by a learning goal that fits them.
public enum SpecialGoal: Hashable, Sendable {
    /// All lessons of a category.
    case lessons(Lesson.Category)
    /// Every car of a manufacturer recognised at least once.
    case manufacturer(String)
    /// Right answers in one of `Focus.topics`.
    case topic(Focus, Int)
    /// Right answers in one endless round.
    case endless(Int)
    case perfectRounds(Int)
    case streak(Int)
    case jobs(Int)

    /// Keyed by vehicle ID.
    public static let all: [String: SpecialGoal] = [
        "mercedes-300-sl-w198": .topic(.compare, 60),
        "porsche-918-spyder": .endless(30),
        "ferrari-f40-f120": .lessons(.boost),
        "ferrari-enzo-f140": .topic(.technology, 80),
        "ferrari-laferrari-f150": .manufacturer("ferrari"),
        "lamborghini-miura": .lessons(.history),
        "mclaren-f1": .lessons(.motorsport),
        "mclaren-p1": .perfectRounds(10),
        "toyota-2000gt": .streak(7),
        "bugatti-veyron-16-4": .lessons(.engine),
        "bugatti-chiron": .topic(.engines, 100),
        "astonmartin-db5": .topic(.details, 60),
        "pagani-zonda": .lessons(.exhaust),
        "pagani-huayra": .jobs(20),
    ]

    /// How far the player is; `value` never exceeds `goal`.
    public func progress(in player: PlayerProgress, catalog: Catalog) -> (value: Int, goal: Int) {
        let (value, goal): (Int, Int) = switch self {
        case .lessons(let category):
            { lessons in (lessons.filter { $0.isComplete(for: player) }.count, lessons.count) }(catalog.lessons.filter { $0.category == category })
        case .manufacturer(let id):
            { cars in (cars.filter { player.hasRecognised($0) }.count, cars.count) }(catalog.vehicles(of: id))
        case .topic(let focus, let goal): (player.score(of: focus).correct, goal)
        case .endless(let goal): (player.bestEndless, goal)
        case .perfectRounds(let goal): (player.days.values.reduce(0) { $0 + $1.perfectRounds }, goal)
        case .streak(let goal): (player.bestStreak, goal)
        case .jobs(let goal): (player.workshop.finishedJobs, goal)
        }
        return (min(value, goal), goal)
    }
}

extension Catalog {
    /// Cars with a goal of their own, in the order of the catalogue.
    public var specialCars: [(vehicle: Vehicle, goal: SpecialGoal)] {
        vehicles.compactMap { car in SpecialGoal.all[car.id].map { (car, $0) } }
    }
}

extension PlayerProgress {
    public func hasRecognised(_ vehicle: Vehicle) -> Bool { (mastery[vehicle.id]?.correct ?? 0) > 0 }

    /// Moves special cars into the garage whose goal is reached and that were recognised at least once. Returns their IDs.
    @discardableResult
    public mutating func collectSpecialCars(catalog: Catalog, at now: Date) -> [String] {
        let earned = catalog.specialCars.filter { car, goal in
            let (value, needed) = goal.progress(in: self, catalog: catalog)
            return unlocked[car.id] == nil && hasRecognised(car) && needed > 0 && value >= needed
        }.map(\.vehicle.id)
        for id in earned { unlocked[id] = now }
        return earned
    }
}
