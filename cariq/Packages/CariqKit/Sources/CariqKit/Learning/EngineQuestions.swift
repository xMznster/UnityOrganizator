import Foundation

/// Builds questions from the engine table. A question is only asked when the catalogue allows exactly one right answer:
/// "Golf V 2.0 TDI" exists with several outputs, so nobody is asked for its power.
struct EngineQuestions: Sendable {
    let catalog: Catalog

    func canAsk(about vehicle: Vehicle) -> Bool {
        let variants = catalog.variants(of: vehicle.id)
        return variants.contains { variant in Question.EngineTopic.allCases.contains { isClear($0, variant, of: vehicle, among: variants) } }
    }

    func question(_ index: Int, about vehicle: Vehicle, using rng: inout some RandomNumberGenerator) -> Question? {
        guard let photo = vehicle.heroPhoto else { return nil }
        let variants = catalog.variants(of: vehicle.id)
        if Int.random(in: 0..<4, using: &rng) == 0, let options = versions(of: vehicle, using: &rng) {
            let answer = options.max { $0.variant!.powertrain.powerKW < $1.variant!.powertrain.powerKW }!
            return Question(id: index, kind: .strongest, vehicle: vehicle, photo: photo, options: options, answerID: answer.id)
        }
        for topic in Question.EngineTopic.allCases.shuffled(using: &rng) {
            guard let variant = variants.filter({ isClear(topic, $0, of: vehicle, among: variants) }).randomElement(using: &rng),
                  let answer = value(topic, of: variant) else { continue }
            let wrong = distractors(topic, for: variant, answer: answer, siblings: variants, using: &rng)
            guard wrong.count == 3 else { continue }
            let options = ([answer] + wrong).shuffled(using: &rng).map { Question.Option(id: $0, title: $0) }
            return Question(id: index, kind: .engine(topic, variant), vehicle: vehicle, photo: photo, options: options, answerID: answer)
        }
        return nil
    }

    private func value(_ topic: Question.EngineTopic, of variant: EngineVariant) -> String? {
        switch topic {
        case .power: String(variant.powertrain.powerPS)
        case .displacement: variant.engine.displacementCC.map(String.init)
        case .code: variant.engine.codes.count == 1 ? variant.engine.codes[0] : nil
        case .layout: variant.engine.layout
        }
    }

    /// Exactly one answer, and the name of the version does not already contain it.
    private func isClear(_ topic: Question.EngineTopic, _ variant: EngineVariant, of vehicle: Vehicle, among variants: [EngineVariant]) -> Bool {
        guard let answer = value(topic, of: variant),
              variants.allSatisfy({ $0.badge != variant.badge || value(topic, of: $0) == answer }) else { return false }
        let badge = variant.badge.replacingOccurrences(of: ",", with: ".")
        switch topic {
        case .displacement:
            let tenths = Int((Double(variant.engine.displacementCC!) / 100).rounded())
            return !badge.contains("\(tenths / 10).\(tenths % 10)")
        case .layout, .code: return !badge.contains(answer)
        case .power:
            return !Self.names("\(vehicle.fullName) \(badge)", power: variant.powertrain.powerPS)
        }
    }

    /// "720S" has 721 PS: a number in the name close to the output gives it away.
    static func names(_ text: String, power: Int) -> Bool {
        text.split { !$0.isNumber }.compactMap { Int($0) }.contains { abs($0 - power) * 50 <= power }
    }

    private func distractors(_ topic: Question.EngineTopic, for variant: EngineVariant, answer: String, siblings: [EngineVariant],
                             using rng: inout some RandomNumberGenerator) -> [String] {
        let others = catalog.powertrains.lazy.compactMap { powertrain in
            catalog.variant(powertrain).flatMap { $0.engine.fuel == variant.engine.fuel ? $0 : nil }
        }
        switch topic {
        case .power, .displacement:
            // Real values from the catalogue, near enough to be tempting and far enough apart to be fair.
            let target = Int(answer)!
            let gap = topic == .power ? max(8, target / 12) : max(90, target / 20)
            let values = Set(others.compactMap { value(topic, of: $0).flatMap(Int.init) })
                .filter { $0 != target && $0 > target * 11 / 20 && $0 < target * 17 / 10 }
                .sorted().shuffled(using: &rng)
            var chosen = [target]
            for number in values where chosen.count < 4 && chosen.allSatisfy({ abs($0 - number) >= gap }) { chosen.append(number) }
            return chosen.dropFirst().map(String.init)
        case .code:
            let taken = Set(siblings.filter { $0.badge == variant.badge }.flatMap(\.engine.codes) + [answer])
            let pool = others.filter { !$0.engine.codes.isEmpty && !$0.engine.codes.contains(where: taken.contains) }
            var chosen: [String] = []
            let size = variant.engine.displacementCC ?? 0
            let ranked = Array(pool).shuffled(using: &rng).sorted { a, b in
                func rank(_ other: EngineVariant) -> Int {
                    (other.engine.manufacturerID == variant.engine.manufacturerID ? 0 : 10_000) + abs((other.engine.displacementCC ?? 0) - size) / 400
                }
                return rank(a) < rank(b)
            }
            for code in ranked.compactMap(\.engine.codes.first) where chosen.count < 3 && !chosen.contains(code) { chosen.append(code) }
            return chosen
        case .layout:
            let cylinders = variant.engine.cylinders ?? 4
            let pool = ["R3", "R4", "R5", "R6", "V6", "V8", "V10", "V12", "B4", "B6"].filter { $0 != answer }
            return Array(pool.shuffled(using: &rng).sorted { a, b in
                func distance(_ layout: String) -> Int { abs(Int(layout.dropFirst())! - cylinders) / 2 }
                return distance(a) < distance(b)
            }.prefix(3))
        }
    }

    /// Four versions of one car with clearly different output.
    private func versions(of vehicle: Vehicle, using rng: inout some RandomNumberGenerator) -> [Question.Option]? {
        let variants = catalog.variants(of: vehicle.id)
        var chosen: [EngineVariant] = []
        for variant in variants.shuffled(using: &rng) where isClear(.power, variant, of: vehicle, among: variants) {
            let power = variant.powertrain.powerPS
            if chosen.count < 4, chosen.allSatisfy({ $0.badge != variant.badge && abs($0.powertrain.powerPS - power) * 20 >= power }) {
                chosen.append(variant)
            }
        }
        guard chosen.count == 4 else { return nil }
        return chosen.map { .init(id: $0.id, title: $0.badge, variant: $0) }
    }
}
