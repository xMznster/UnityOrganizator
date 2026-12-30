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
                    engines
                    sound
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
        .onDisappear { app.sounds.stop() }
    }

    @ViewBuilder private var sound: some View {
        if let sound = generation.sound {
            HStack(spacing: 14) {
                SoundButton(sound: sound, size: 48)
                VStack(alignment: .leading, spacing: 2) {
                    Text("Motorsound").font(.body.weight(.semibold)).foregroundStyle(Theme.text)
                    Text("\(sound.version), \(Engine.layoutTitle(sound.layout))").font(.subheadline).foregroundStyle(Theme.secondary)
                    Link("Aufnahme: \(sound.author), \(sound.license)", destination: sound.pageURL)
                        .font(.caption).foregroundStyle(Theme.tertiary).multilineTextAlignment(.leading)
                }
                Spacer(minLength: 0)
            }
            .card()
        }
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
            if app.catalog.variants(of: vehicle.id).isEmpty { row("Motoren", "Noch nicht erfasst") }
        }
        .card()
    }

    @ViewBuilder private var engines: some View {
        let variants = app.catalog.variants(of: vehicle.id)
        let power = variants.map(\.powertrain.powerPS)
        if let least = power.min(), let most = power.max() {
            NavigationLink { EngineListView(vehicle: vehicle) } label: {
                HStack(spacing: 14) {
                    Image(systemName: "engine.combustion").font(.title3).foregroundStyle(Theme.accent).frame(width: 32)
                    VStack(alignment: .leading, spacing: 2) {
                        Text("Motoren").font(.body.weight(.semibold)).foregroundStyle(Theme.text)
                        Text("\(variants.count == 1 ? "1 Version" : "\(variants.count) Versionen"), \(least == most ? "" : "\(least.grouped) bis ")\(most.grouped) PS")
                            .font(.subheadline).foregroundStyle(Theme.secondary)
                    }
                    Spacer()
                    Image(systemName: "chevron.right").font(.footnote.weight(.semibold)).foregroundStyle(Theme.tertiary)
                }
                .card()
            }
            .buttonStyle(PressableStyle())
            .accessibilityIdentifier("engines")
        }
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
            } else if let goal = SpecialGoal.all[vehicle.id] {
                let (value, target) = goal.progress(in: app.progress, catalog: app.catalog)
                Text("Dieses Auto bekommst du für ein Lernziel.").foregroundStyle(Theme.text)
                condition(goal.title(in: app.catalog), isMet: value >= target, detail: "\(value) von \(target)")
                ProgressTrack(fraction: Double(value) / Double(max(target, 1)))
                condition("Erkenne ihn einmal auf einem Foto", isMet: app.progress.hasRecognised(vehicle), detail: nil)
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

    private func condition(_ text: String, isMet: Bool, detail: String?) -> some View {
        HStack(alignment: .firstTextBaseline, spacing: 10) {
            Image(systemName: isMet ? "checkmark.circle.fill" : "circle").foregroundStyle(isMet ? Theme.correct : Theme.tertiary)
            Text(text).foregroundStyle(Theme.text)
            Spacer()
            if let detail { Text(detail).monospacedDigit().foregroundStyle(Theme.secondary) }
        }
        .accessibilityElement(children: .combine)
        .accessibilityValue(isMet ? "erreicht" : "offen")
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
