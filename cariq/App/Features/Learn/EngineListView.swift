import CariqKit
import SwiftUI

/// All engines of one car, grouped by fuel, weakest first.
struct EngineListView: View {
    let vehicle: Vehicle
    @Environment(AppModel.self) private var app

    var body: some View {
        let groups = Dictionary(grouping: app.catalog.variants(of: vehicle.id), by: \.engine.fuel)
        ScrollView {
            VStack(alignment: .leading, spacing: 28) {
                ForEach([FuelType.petrol, .diesel, .hybrid, .plugInHybrid, .electric], id: \.self) { fuel in
                    if let variants = groups[fuel] {
                        VStack(alignment: .leading, spacing: Theme.gap) {
                            SectionHeader(title: fuel.title, detail: "\(variants.count)")
                            LazyVStack(spacing: 0) {
                                let sorted = variants.sorted { $0.powertrain.powerKW < $1.powertrain.powerKW }
                                ForEach(sorted) { variant in
                                    EngineRow(variant: variant)
                                    if variant.id != sorted.last?.id { Divider().overlay(Theme.line).padding(.leading, 16) }
                                }
                            }
                            .card(padding: 0)
                        }
                    }
                }
                source
            }
            .padding(.horizontal, Theme.margin)
            .padding(.vertical, 12)
        }
        .screenBackground()
        .navigationTitle("Motoren \(vehicle.shortName)")
        .navigationBarTitleDisplayMode(.inline)
    }

    private var source: some View {
        VStack(alignment: .leading, spacing: 8) {
            Label("Werte stehen gleich in der deutschen und der englischen Wikipedia", systemImage: VerificationStatus.verified.symbol)
            Text("Ohne Zeichen steht der Motor nur in einer davon. 0–100 und Spitze sind die besten Werte über alle Karosserien und Getriebe, bei Hybriden gilt die Systemleistung.")
            if let source = vehicle.generation.engineSource {
                Link("\(source.title), abgerufen am \(source.retrieved)", destination: source.url)
            }
        }
        .font(.footnote)
        .foregroundStyle(Theme.secondary)
    }
}

private struct EngineRow: View {
    let variant: EngineVariant

    var body: some View {
        let p = variant.powertrain, e = variant.engine
        VStack(alignment: .leading, spacing: 6) {
            HStack(alignment: .firstTextBaseline, spacing: 6) {
                Text(variant.badge).font(.body.weight(.semibold)).foregroundStyle(Theme.text)
                if p.verification == .verified {
                    Image(systemName: VerificationStatus.verified.symbol).font(.caption2).foregroundStyle(Theme.tertiary)
                        .accessibilityLabel("in zwei Quellen gleich")
                }
                Spacer()
                Text("\(p.powerPS.grouped) PS").font(.body.weight(.semibold)).monospacedDigit().foregroundStyle(Theme.accent)
            }
            line([e.displacementCC.map { "\($0.grouped) cm³" }, e.layout.map(Engine.layoutTitle), p.drive?.title, variant.years])
                .foregroundStyle(Theme.secondary)
            line([p.torqueNm.map { "\($0.grouped) Nm" }, p.zeroToHundred.map { "0–100 in \($0.oneDecimal) s" }, p.topSpeedKmh.map { "\($0) km/h" }])
                .foregroundStyle(Theme.secondary)
            if !e.codes.isEmpty { line([e.codes.joined(separator: ", ")]).foregroundStyle(Theme.tertiary) }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(.horizontal, 16)
        .padding(.vertical, 14)
        .accessibilityElement(children: .combine)
    }

    @ViewBuilder private func line(_ parts: [String?]) -> some View {
        let known = parts.compactMap(\.self)
        if !known.isEmpty { Text(known.joined(separator: " · ")).font(.footnote).monospacedDigit() }
    }
}
