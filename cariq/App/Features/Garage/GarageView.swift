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
        .padding(.top, 80)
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
