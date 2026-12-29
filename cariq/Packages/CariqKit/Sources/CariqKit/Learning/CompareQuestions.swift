import Foundation

extension Question.Metric {
    /// `nil` when the source does not state the figure.
    public func value(of variant: EngineVariant) -> Double? {
        let p = variant.powertrain
        return switch self {
        case .power: Double(p.powerPS)
        case .torque: p.torqueNm.map(Double.init)
        case .displacement: variant.engine.displacementCC.map(Double.init)
        case .sprint: p.zeroToHundred
        case .topSpeed: p.topSpeedKmh.map(Double.init)
        }
    }

    public func wins(_ a: Double, over b: Double) -> Bool { self == .sprint ? a < b : a > b }

    /// How far apart two cars should be, as a ratio. Top speeds lie closer together than everything else.
    func gap(_ difficulty: Difficulty) -> ClosedRange<Double> {
        let range = switch difficulty {
        case .beginner: 1.35...2.5
        case .advanced: 1.1...1.6
        case .expert: 1.05...1.25
        }
        return self == .topSpeed ? range.lowerBound.squareRoot()...range.upperBound.squareRoot() : range
    }
}

/// Puts two cars side by side. Only versions whose name stands for exactly one figure take part.
struct CompareQuestions: Sendable {
    let catalog: Catalog

    func canAsk(about vehicle: Vehicle) -> Bool {
        vehicle.heroPhoto != nil && Question.Metric.allCases.contains { !candidates($0, of: vehicle).isEmpty }
    }

    func question(_ index: Int, about vehicle: Vehicle, difficulty: Difficulty,
                  using rng: inout some RandomNumberGenerator) -> Question? {
        guard let photo = vehicle.heroPhoto else { return nil }
        for metric in Question.Metric.allCases.shuffled(using: &rng) {
            // One of the stronger versions: those are the ones people compare.
            guard let own = candidates(metric, of: vehicle).prefix(3).randomElement(using: &rng),
                  let rival = rival(for: own, of: vehicle, metric: metric, gap: metric.gap(difficulty), using: &rng) else { continue }
            let options = [option(vehicle, own), option(rival.0, rival.1)].shuffled(using: &rng)
            let ownWins = metric.wins(metric.value(of: own)!, over: metric.value(of: rival.1)!)
            return Question(id: index, kind: .compare(metric), vehicle: vehicle, photo: photo, options: options,
                            answerID: ownWins ? own.id : rival.1.id)
        }
        return nil
    }

    private func option(_ vehicle: Vehicle, _ variant: EngineVariant) -> Question.Option {
        .init(id: variant.id, title: vehicle.fullName, subtitle: vehicle.fullName.contains(variant.badge) ? nil : variant.badge,
              variant: variant, photo: vehicle.heroPhoto)
    }

    /// Versions with one clear figure, strongest first.
    private func candidates(_ metric: Question.Metric, of vehicle: Vehicle) -> [EngineVariant] {
        let variants = catalog.variants(of: vehicle.id)
        var values: [String: Set<Double?>] = [:]
        for variant in variants { values[variant.badge, default: []].insert(metric.value(of: variant)) }
        return variants.filter { values[$0.badge]!.count == 1 && metric.value(of: $0) != nil }
            .sorted { $0.powertrain.powerKW > $1.powertrain.powerKW }
    }

    /// Same class first, then anything within the gap.
    private func rival(for own: EngineVariant, of vehicle: Vehicle, metric: Question.Metric, gap: ClosedRange<Double>,
                       using rng: inout some RandomNumberGenerator) -> (Vehicle, EngineVariant)? {
        let value = metric.value(of: own)!
        let others = catalog.vehicles.filter { $0.id != vehicle.id && $0.heroPhoto != nil }.shuffled(using: &rng)
            .sorted { ($0.generation.segment == vehicle.generation.segment ? 0 : 1) < ($1.generation.segment == vehicle.generation.segment ? 0 : 1) }
        for other in others {
            let fitting = candidates(metric, of: other).prefix(3).filter { variant in
                let figure = metric.value(of: variant)!
                return gap.contains(max(figure, value) / min(figure, value))
            }
            if let variant = fitting.randomElement(using: &rng) { return (other, variant) }
        }
        return nil
    }
}
