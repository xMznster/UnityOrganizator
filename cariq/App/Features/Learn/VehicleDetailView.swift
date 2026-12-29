import CariqKit
import SwiftUI

struct VehicleDetailView: View {
    let vehicle: Vehicle
    @Environment(AppModel.self) private var app
    @Environment(\.startRound) private var startRound
    @State private var page: Photo?

    private var generation: Generation { vehicle.generation }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 28) {
                gallery
                VStack(alignment: .leading, spacing: 28) {
                    title
                    facts
                    learning
                    source
                }
                .padding(.horizontal, Theme.margin)
            }
            .padding(.bottom, 32)
        }
        .screenBackground()
        .navigationBarTitleDisplayMode(.inline)
        .navigationTitle(vehicle.shortName)
    }

    private var gallery: some View {
        VStack(alignment: .leading, spacing: 8) {
            ScrollView(.horizontal) {
                LazyHStack(spacing: 0) {
                    ForEach(generation.photos, id: \.self) { photo in
                        PhotoView(photo: photo)
                            .containerRelativeFrame(.horizontal)
                            .overlay(alignment: .bottomLeading) { if let text = caption(photo) { Plate(text: text).padding(14) } }
                            .accessibilityElement()
                            .accessibilityLabel(photo.view == .rear ? "Foto von hinten" : "Foto von vorn")
                    }
                }
                .scrollTargetLayout()
            }
            .frame(height: 280)
            .scrollTargetBehavior(.paging)
            .scrollIndicators(.hidden)
            .scrollPosition(id: $page)

            let current = page ?? generation.photos.first
            HStack(alignment: .top) {
                if let current {
                    Link(destination: current.pageURL) {
                        Text("Foto: \(current.author), \(current.license)").lineLimit(2).multilineTextAlignment(.leading)
                    }
                    .foregroundStyle(Theme.tertiary)
                }
                Spacer()
                if generation.photos.count > 1, let current, let index = generation.photos.firstIndex(of: current) {
                    Text("\(index + 1)/\(generation.photos.count)").foregroundStyle(Theme.secondary).monospacedDigit()
                }
            }
            .font(.caption)
            .padding(.horizontal, Theme.margin)
        }
    }

    private func caption(_ photo: Photo) -> String? {
        switch photo.facelift {
        case true?: "Facelift"
        case false?: "Vor dem Facelift"
        case nil: nil
        }
    }

    private var title: some View {
        VStack(alignment: .leading, spacing: 6) {
            Text(vehicle.manufacturer.name).font(.subheadline).foregroundStyle(Theme.secondary)
            Text(vehicle.shortName).font(.screenTitle).foregroundStyle(Theme.text)
            HStack(spacing: 6) {
                Circle().fill(generation.rarity.color).frame(width: 9, height: 9)
                Text(generation.rarity.title).font(.subheadline).foregroundStyle(Theme.secondary)
            }
        }
    }

    private var facts: some View {
        VStack(spacing: 14) {
            row("Bauzeit", vehicle.years)
            if let year = generation.faceliftYear { row("Facelift", "ab \(year)") }
            row("Karosserie", generation.bodyStyles.map(\.title).formatted(.list(type: .and).locale(Locale(identifier: "de_DE"))))
            row("Klasse", generation.segment.title)
            row("Motoren", "Noch nicht erfasst")
        }
        .card()
    }

    private func row(_ name: String, _ value: String) -> some View {
        HStack(alignment: .firstTextBaseline, spacing: 16) {
            Text(name).foregroundStyle(Theme.secondary)
            Spacer()
            Text(value).foregroundStyle(Theme.text).multilineTextAlignment(.trailing)
        }
        .font(.subheadline)
        .accessibilityElement(children: .combine)
    }

    private var learning: some View {
        let item = app.progress.mastery[vehicle.id]
        let needed = generation.rarity.recognitionsToUnlock
        let count = min(item?.correct ?? 0, needed)
        return VStack(alignment: .leading, spacing: 14) {
            if app.progress.unlocked[vehicle.id] != nil {
                Label("Steht in deiner Garage", systemImage: "checkmark").foregroundStyle(Theme.correct)
            } else {
                Text("\(count) von \(needed) Mal erkannt, dann steht er in deiner Garage.").foregroundStyle(Theme.text)
                ProgressTrack(fraction: Double(count) / Double(needed))
            }
            Button("\(vehicle.manufacturer.name) üben") { startRound(.manufacturer(vehicle.manufacturer.id)) }
                .buttonStyle(PrimaryButtonStyle())
        }
        .font(.subheadline)
        .card()
    }

    private var source: some View {
        VStack(alignment: .leading, spacing: 8) {
            Label(generation.verification.title, systemImage: generation.verification.symbol)
                .foregroundStyle(generation.verification == .verified ? Theme.correct : Theme.secondary)
            if let note = generation.verificationNote { Text(note).foregroundStyle(Theme.tertiary) }
            ForEach(generation.sources, id: \.self) { source in
                Link("\(source.title), abgerufen am \(source.retrieved)", destination: source.url)
            }
        }
        .font(.footnote)
    }
}
