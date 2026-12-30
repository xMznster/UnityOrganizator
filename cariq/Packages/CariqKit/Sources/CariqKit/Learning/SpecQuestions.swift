import Foundation

/// Shows a data sheet and asks for the car. No other option may have a version that fits the same sheet.
struct SpecQuestions: Sendable {
    let catalog: Catalog

    func canAsk(about vehicle: Vehicle) -> Bool { vehicle.heroPhoto != nil && !sheets(of: vehicle).isEmpty }

    func question(_ index: Int, about vehicle: Vehicle, difficulty: Difficulty,
                  using rng: inout some RandomNumberGenerator) -> Question? {
        // One of the stronger versions: those are the ones people know figures of.
        guard let photo = vehicle.heroPhoto, let variant = sheets(of: vehicle).prefix(4).randomElement(using: &rng) else { return nil }
        let power = Double(variant.powertrain.powerPS)
        /// How far the closest output of the other car is away, as a ratio.
        func distance(_ other: Vehicle) -> Double {
            catalog.variants(of: other.id).map { max(Double($0.powertrain.powerPS), power) / min(Double($0.powertrain.powerPS), power) }.min() ?? .infinity
        }
        let fair = catalog.vehicles.filter { other in
            other.id != vehicle.id && !catalog.variants(of: other.id).isEmpty
                && !catalog.variants(of: other.id).contains { isSimilar($0, variant) }
        }.map { (car: $0, distance: distance($0)) }.shuffled(using: &rng)
        // Beginners get clearly weaker or stronger cars, experts the closest ones.
        let others = switch difficulty {
        case .beginner: fair.filter { $0.distance > 1.4 }.prefix(3)
        case .advanced: fair.sorted { ($0.distance < 1.35 ? 0 : 1) < ($1.distance < 1.35 ? 0 : 1) }.prefix(3)
        case .expert: fair.sorted { $0.distance < $1.distance }.prefix(8).shuffled(using: &rng).prefix(3)
        }
        guard others.count == 3 else { return nil }
        return Question(id: index, kind: .specs(variant), vehicle: vehicle, photo: photo,
                        options: ([vehicle] + others.map(\.car)).shuffled(using: &rng).map { .init(id: $0.id, title: $0.fullName) },
                        answerID: vehicle.id)
    }

    /// Versions with enough figures for a sheet and no hint in the name, strongest first.
    private func sheets(of vehicle: Vehicle) -> [EngineVariant] {
        catalog.variants(of: vehicle.id).filter { variant in
            let p = variant.powertrain
            let known = [p.torqueNm != nil, p.zeroToHundred != nil, p.topSpeedKmh != nil].filter { $0 }.count
            return variant.engine.displacementCC != nil && variant.engine.layout != nil && known >= 2
                && !EngineQuestions.names(vehicle.fullName, power: p.powerPS)
        }.sorted { $0.powertrain.powerKW > $1.powertrain.powerKW }
    }

    private func isSimilar(_ a: EngineVariant, _ b: EngineVariant) -> Bool {
        let power = abs(a.powertrain.powerPS - b.powertrain.powerPS) * 25 <= b.powertrain.powerPS
        let size = abs((a.engine.displacementCC ?? 0) - (b.engine.displacementCC ?? 0)) <= 60
        return power && size
    }
}
