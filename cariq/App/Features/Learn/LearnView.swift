import CariqKit
import SwiftUI

struct LearnView: View {
    @Environment(AppModel.self) private var app
    @State private var query = ""

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: Theme.sectionGap) {
                    if query.isEmpty {
                        brands
                        PlannedModules()
                    } else {
                        results
                    }
                }
                .padding(.horizontal, Theme.margin)
                .padding(.vertical, 12)
            }
            .screenBackground()
            .navigationTitle("Lernen")
            .searchable(text: $query, prompt: "Marke, Modell oder Baureihe")
            .navigationDestination(for: Manufacturer.self) { ManufacturerView(manufacturer: $0) }
            .navigationDestination(for: Vehicle.self) { VehicleDetailView(vehicle: $0) }
        }
    }

    private var brands: some View {
        VStack(alignment: .leading, spacing: Theme.gap) {
            SectionHeader(title: "Marken", detail: "\(app.catalog.vehicles.count) Autos")
            LazyVStack(spacing: 0) {
                ForEach(app.catalog.manufacturers) { maker in
                    NavigationLink(value: maker) { row(maker) }.buttonStyle(PressableStyle())
                    if maker.id != app.catalog.manufacturers.last?.id {
                        Divider().overlay(Theme.line).padding(.leading, 97)
                    }
                }
            }
            .card(padding: 0)
        }
    }

    private func row(_ maker: Manufacturer) -> some View {
        let progress = app.planner.progress(of: maker, in: app.progress)
        return HStack(spacing: 14) {
            LogoPlate(manufacturer: maker, size: 50)
            VStack(alignment: .leading, spacing: 8) {
                HStack {
                    Text(maker.name).font(.body.weight(.semibold)).foregroundStyle(Theme.text)
                    Spacer()
                    Text("\(progress.recognised)/\(progress.total)").font(.subheadline).monospacedDigit()
                        .foregroundStyle(Theme.secondary)
                }
                ProgressTrack(fraction: progress.fraction)
            }
            Image(systemName: "chevron.right").font(.footnote.weight(.semibold)).foregroundStyle(Theme.tertiary)
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 12)
        .contentShape(Rectangle())
        .accessibilityElement(children: .combine)
        .accessibilityIdentifier("brand-\(maker.id)")
    }

    @ViewBuilder private var results: some View {
        // Every word has to appear, so "audi b8" finds the A4 B8.
        let words = query.split(separator: " ").map(String.init)
        let hits = app.catalog.vehicles.filter { car in words.allSatisfy { car.fullName.localizedStandardContains($0) } }
        if hits.isEmpty {
            ContentUnavailableView.search(text: query)
        } else {
            VehicleGrid(vehicles: hits)
        }
    }
}

struct VehicleGrid: View {
    let vehicles: [Vehicle]
    var body: some View {
        LazyVGrid(columns: [GridItem(.adaptive(minimum: 150), spacing: Theme.gap)], spacing: Theme.gap) {
            ForEach(vehicles) { car in
                NavigationLink(value: car) { VehicleTile(vehicle: car) }
                    .buttonStyle(PressableStyle())
                    .accessibilityIdentifier("vehicle-\(car.id)")
            }
        }
    }
}

/// What the brief asks for but does not work yet. Listed openly, not tappable.
private struct PlannedModules: View {
    private let modules = [
        ("engine.combustion", "Motoren", "Hubraum, Leistung und Kennbuchstaben, jeweils mit Quelle"),
        ("gearshape.2", "Technik", "Turbo, Getriebe, Antrieb, Abgasanlage"),
        ("arrow.left.and.right", "Vergleiche", "Welches Auto ist stärker, schwerer, schneller?"),
    ]

    var body: some View {
        VStack(alignment: .leading, spacing: Theme.gap) {
            SectionHeader(title: "Noch nicht verfügbar")
            VStack(alignment: .leading, spacing: 18) {
                ForEach(modules, id: \.1) { symbol, title, text in
                    HStack(alignment: .top, spacing: 14) {
                        Image(systemName: symbol).foregroundStyle(Theme.tertiary).frame(width: 28)
                        VStack(alignment: .leading, spacing: 2) {
                            Text(title).font(.body.weight(.medium)).foregroundStyle(Theme.secondary)
                            Text(text).font(.footnote).foregroundStyle(Theme.tertiary)
                        }
                    }
                }
            }
            .card()
        }
    }
}

struct ManufacturerView: View {
    let manufacturer: Manufacturer
    @Environment(AppModel.self) private var app
    @Environment(\.startRound) private var startRound

    var body: some View {
        let cars = app.catalog.vehicles(of: manufacturer.id)
        let progress = app.planner.progress(of: manufacturer, in: app.progress)
        ScrollView {
            VStack(alignment: .leading, spacing: 24) {
                HStack(spacing: 16) {
                    LogoPlate(manufacturer: manufacturer, size: 76)
                    VStack(alignment: .leading, spacing: 4) {
                        Text("\(manufacturer.countryName), seit \(String(manufacturer.founded))").foregroundStyle(Theme.secondary)
                        Text("\(progress.recognised) von \(progress.total) erkannt").foregroundStyle(Theme.text)
                        if let accuracy = progress.accuracy {
                            Text("Trefferquote \(accuracy.percent)").foregroundStyle(Theme.secondary)
                        }
                    }
                    .font(.subheadline)
                }
                Button("\(manufacturer.name) üben") { startRound(.manufacturer(manufacturer.id)) }
                    .buttonStyle(PrimaryButtonStyle())
                VehicleGrid(vehicles: cars)
            }
            .padding(.horizontal, Theme.margin)
            .padding(.vertical, 12)
        }
        .screenBackground()
        .navigationTitle(manufacturer.name)
    }
}
