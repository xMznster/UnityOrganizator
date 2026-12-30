import CariqKit
import SwiftUI

struct GarageView: View {
    let openLearn: () -> Void
    @Environment(AppModel.self) private var app
    @State private var rarity: Rarity?

    var body: some View {
        let cars = app.unlockedVehicles
        NavigationStack {
            ScrollView {
                if cars.isEmpty {
                    empty
                } else {
                    VStack(alignment: .leading, spacing: 20) {
                        filter(cars)
                        VehicleGrid(vehicles: cars.filter { rarity == nil || $0.generation.rarity == rarity })
                    }
                    .padding(.horizontal, Theme.margin)
                    .padding(.vertical, 12)
                }
                special
            }
            .screenBackground()
            .navigationTitle("Garage")
            .navigationDestination(for: Vehicle.self) { VehicleDetailView(vehicle: $0) }
        }
    }

    private var empty: some View {
        ContentUnavailableView {
            Label("Noch leer", systemImage: "car.2")
        } description: {
            Text("Ein Auto kommt in die Garage, wenn du es auf Fotos mehrmals richtig erkannt hast. Seltene Autos brauchen mehr Treffer.")
        } actions: {
            Button("Zu den Marken", action: openLearn).buttonStyle(PrimaryButtonStyle(fullWidth: false))
        }
        .padding(.vertical, 40)
    }

    /// Cars that are earned with a learning goal; the ones already earned stand above with the others.
    @ViewBuilder private var special: some View {
        let open = app.catalog.vehicles.filter { SpecialGoal.all[$0.id] != nil && app.progress.unlocked[$0.id] == nil }
        if !open.isEmpty {
            VStack(alignment: .leading, spacing: Theme.gap) {
                SectionHeader(title: "Besondere Autos")
                Text("Diese Autos bekommst du für Lernziele.").font(.subheadline).foregroundStyle(Theme.secondary)
                LazyVStack(spacing: Theme.gap) {
                    ForEach(open) { car in
                        if let goal = SpecialGoal.all[car.id] {
                            NavigationLink(value: car) { SpecialCarRow(vehicle: car, goal: goal) }
                                .buttonStyle(PressableStyle())
                                .accessibilityIdentifier("special-\(car.id)")
                        }
                    }
                }
            }
            .padding(.horizontal, Theme.margin)
            .padding(.vertical, 20)
        }
    }

    private func filter(_ cars: [Vehicle]) -> some View {
        ScrollView(.horizontal) {
            HStack(spacing: 8) {
                chip("Alle", count: cars.count, value: nil, dot: nil)
                ForEach(Rarity.allCases.reversed(), id: \.self) { item in
                    let count = cars.filter { $0.generation.rarity == item }.count
                    if count > 0 { chip(item.title, count: count, value: item, dot: item.color) }
                }
            }
        }
        .scrollIndicators(.hidden)
        .contentMargins(.horizontal, Theme.margin, for: .scrollContent)
        .padding(.horizontal, -Theme.margin)
    }

    private func chip(_ title: String, count: Int, value: Rarity?, dot: Color?) -> some View {
        let isOn = rarity == value
        return Button { withAnimation(.snappy) { rarity = value } } label: {
            HStack(spacing: 6) {
                if let dot { Circle().fill(dot).frame(width: 8, height: 8) }
                Text("\(title) \(count)").monospacedDigit()
            }
            .font(.subheadline.weight(.medium))
            .foregroundStyle(isOn ? Theme.background : Theme.text)
            .padding(.horizontal, 14)
            .frame(minHeight: 44)
            .background(isOn ? Theme.text : Theme.surface, in: Capsule())
        }
        .buttonStyle(PressableStyle())
        .accessibilityAddTraits(isOn ? .isSelected : [])
    }
}

private struct SpecialCarRow: View {
    let vehicle: Vehicle
    let goal: SpecialGoal
    @Environment(AppModel.self) private var app

    var body: some View {
        let (value, target) = goal.progress(in: app.progress, catalog: app.catalog)
        HStack(spacing: 14) {
            PhotoView(photo: vehicle.heroPhoto)
                .frame(width: 112, height: 84)
                .clipShape(RoundedRectangle(cornerRadius: 14, style: .continuous))
            VStack(alignment: .leading, spacing: 6) {
                Text(vehicle.fullName).font(.body.weight(.semibold)).foregroundStyle(Theme.text)
                Text(goal.title(in: app.catalog)).font(.footnote).foregroundStyle(Theme.secondary)
                HStack(spacing: 10) {
                    ProgressTrack(fraction: Double(value) / Double(max(target, 1)))
                    Text("\(value)/\(target)").font(.footnote).monospacedDigit().foregroundStyle(Theme.secondary)
                }
                if value >= target {
                    Text("Jetzt noch einmal auf einem Foto erkennen").font(.footnote).foregroundStyle(Theme.accent)
                }
            }
            .multilineTextAlignment(.leading)
        }
        .padding(10)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(Theme.surface, in: RoundedRectangle(cornerRadius: 22, style: .continuous))
        .accessibilityElement(children: .combine)
    }
}
