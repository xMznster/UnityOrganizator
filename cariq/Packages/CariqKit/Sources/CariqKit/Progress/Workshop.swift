import Foundation

/// The workshop. Credits earned by learning buy upgrades, and every customer job is worked off by answering
/// questions that fit it. There is no idle income: whoever wants to grow has to know something.
public struct Workshop: Codable, Hashable, Sendable {
    public enum Area: String, Codable, CaseIterable, Identifiable, Sendable {
        case engine, exhaust, wheels, diagnostics, paint, testing, dyno
        public var id: String { rawValue }

        /// Percent of the base price.
        var priceFactor: Int {
            switch self {
            case .engine, .exhaust, .paint: 100
            case .wheels, .diagnostics: 80
            case .testing: 130
            case .dyno: 160
            }
        }

        /// What has to stand before this area makes sense.
        public var requirement: (area: Area, level: Int)? {
            switch self {
            case .engine, .exhaust, .wheels, .diagnostics: nil
            case .paint: (.exhaust, 1)
            case .testing: (.wheels, 2)
            case .dyno: (.engine, 3)
            }
        }
    }

    public struct Job: Codable, Identifiable, Hashable, Sendable {
        public var id: Int
        public var area: Area
        /// 1…5, never above the level of the area when the customer arrived.
        public var level: Int
        public var vehicleID: String
    }

    public enum Obstacle: Hashable, Sendable {
        case playerLevel(Int)
        case area(Area, level: Int)
        case credits(missing: Int)
    }

    public static let maxLevel = 5
    static let prices = [150, 400, 900, 1800, 3500]
    static let playerLevels = [1, 2, 4, 7, 10]
    static let pay = [60, 110, 180, 280, 420]
    public static let openJobs = 3
    public static let questionsPerJob = 4

    /// A lift and a tool trolley: the engine workshop is there from the start.
    public var levels: [Area: Int] = [.engine: 1]
    public var jobs: [Job] = []
    public var nextJobID = 1
    public var finishedJobs = 0
    public var earned = 0

    public init() {}

    public func level(of area: Area) -> Int { levels[area] ?? 0 }
    public var totalLevel: Int { levels.values.reduce(0, +) }

    /// `nil` at the top level.
    public func price(of area: Area) -> Int? {
        let level = level(of: area)
        return level < Self.maxLevel ? Self.prices[level] * area.priceFactor / 100 : nil
    }

    /// Full pay for a job; better equipment than needed earns 10 % more per level.
    public func pay(for job: Job) -> Int {
        Self.pay[job.level - 1] * (10 + max(0, level(of: job.area) - job.level)) / 10
    }

    /// Three of four right pays three quarters. Below half the customer leaves without paying.
    public func pay(for job: Job, correct: Int, of total: Int) -> Int {
        guard total > 0, correct * 2 >= total else { return 0 }
        return pay(for: job) * correct / total
    }

    /// Fills the yard up with customers.
    mutating func refill(catalog: Catalog, using rng: inout some RandomNumberGenerator) {
        jobs.removeAll { catalog.vehicle($0.vehicleID) == nil }
        while jobs.count < Self.openJobs {
            // Different areas and cars at a time, as far as there are enough.
            let owned = Area.allCases.filter { level(of: $0) > 0 }
            let fresh = owned.filter { area in !jobs.contains { $0.area == area } }
            guard let area = (fresh.isEmpty ? owned : fresh).randomElement(using: &rng),
                  let car = catalog.vehicles.filter({ car in area.suits(car, in: catalog) && !jobs.contains { $0.vehicleID == car.id } })
                      .randomElement(using: &rng) else { return }
            jobs.append(Job(id: nextJobID, area: area, level: Int.random(in: 1...level(of: area), using: &rng), vehicleID: car.id))
            nextJobID += 1
        }
    }
}

extension Workshop.Area {
    /// No oil change for an electric car, no fault memory in a classic.
    func suits(_ car: Vehicle, in catalog: Catalog) -> Bool {
        guard car.heroPhoto != nil else { return false }
        let variants = catalog.variants(of: car.id)
        let burnsFuel = variants.contains { $0.engine.fuel != .electric }
        return switch self {
        case .engine, .exhaust: burnsFuel
        case .diagnostics: car.generation.productionStart >= 1998
        case .testing, .dyno: !variants.isEmpty
        case .wheels, .paint: true
        }
    }
}

extension PlayerProgress {
    /// Everything that stands between the player and the next level of an area. Empty: can be bought.
    public func obstacles(to area: Workshop.Area) -> [Workshop.Obstacle] {
        guard let price = workshop.price(of: area) else { return [] }
        var result: [Workshop.Obstacle] = []
        let needed = Workshop.playerLevels[workshop.level(of: area)]
        if level.number < needed { result.append(.playerLevel(needed)) }
        if let required = area.requirement, workshop.level(of: required.area) < required.level {
            result.append(.area(required.area, level: required.level))
        }
        if credits < price { result.append(.credits(missing: price - credits)) }
        return result
    }

    @discardableResult
    public mutating func upgrade(_ area: Workshop.Area) -> Bool {
        guard let price = workshop.price(of: area), obstacles(to: area).isEmpty else { return false }
        credits -= price
        workshop.levels[area, default: 0] += 1
        return true
    }

    public mutating func refillJobs(catalog: Catalog, using rng: inout some RandomNumberGenerator) {
        workshop.refill(catalog: catalog, using: &rng)
    }

    /// Closes a job, pays for it and returns the pay. A job that is no longer open pays nothing.
    mutating func finish(_ job: Workshop.Job, result: RoundResult) -> Int {
        guard let index = workshop.jobs.firstIndex(of: job) else { return 0 }
        workshop.jobs.remove(at: index)
        let pay = workshop.pay(for: job, correct: result.correct, of: result.total)
        if pay > 0 { workshop.finishedJobs += 1 }
        workshop.earned += pay
        credits += pay
        return pay
    }
}
