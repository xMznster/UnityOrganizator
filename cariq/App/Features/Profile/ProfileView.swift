import CariqKit
import SwiftUI

struct ProfileView: View {
    @Environment(AppModel.self) private var app
    @State private var confirmsReset = false

    var body: some View {
        let p = app.progress
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: Theme.sectionGap) {
                    HStack(spacing: 20) {
                        LevelGauge(level: p.level)
                        VStack(alignment: .leading, spacing: 4) {
                            Text(p.level.titleName).font(.figure).foregroundStyle(Theme.text)
                            Text("\(p.xp.grouped) XP gesammelt").font(.subheadline).foregroundStyle(Theme.secondary)
                            if let next = p.level.nextTitle {
                                Text(next).font(.footnote).foregroundStyle(Theme.tertiary)
                            }
                        }
                    }
                    LazyVGrid(columns: [GridItem(.adaptive(minimum: 150), spacing: Theme.gap)], spacing: Theme.gap) {
                        stat("Trefferquote", p.accuracy?.percent ?? "–")
                        stat("Antworten", p.answered.grouped)
                        stat("Längste Serie", p.bestStreak == 1 ? "1 Tag" : "\(p.bestStreak) Tage")
                        stat("In der Garage", "\(p.unlocked.count) von \(app.catalog.vehicles.count)")
                    }
                    achievements
                    topics
                    brands
                    VStack(spacing: 0) {
                        NavigationLink { PhotoCreditsView() } label: { linkRow("Quellen und Lizenzen") }
                        Divider().overlay(Theme.line)
                        NavigationLink { DataStatusView() } label: { linkRow("Stand der Fahrzeugdaten") }
                    }
                    .card(padding: 0)
                    Button("Fortschritt löschen", role: .destructive) { confirmsReset = true }
                        .foregroundStyle(Theme.wrong).frame(maxWidth: .infinity, minHeight: 44)
                }
                .padding(.horizontal, Theme.margin)
                .padding(.vertical, 12)
            }
            .screenBackground()
            .navigationTitle("Profil")
            .confirmationDialog("Gesamten Fortschritt löschen?", isPresented: $confirmsReset, titleVisibility: .visible) {
                Button("Endgültig löschen", role: .destructive) { app.resetProgress() }
            } message: {
                Text("Level, Credits, Serie und Garage gehen verloren. Das lässt sich nicht rückgängig machen.")
            }
        }
    }

    private func stat(_ title: String, _ value: String) -> some View {
        VStack(alignment: .leading, spacing: 4) {
            Text(value).font(.figure).foregroundStyle(Theme.text).lineLimit(1).minimumScaleFactor(0.7)
            Text(title).font(.subheadline).foregroundStyle(Theme.secondary)
        }
        .card()
        .accessibilityElement(children: .combine)
    }

    /// The three goals closest to done, the rest one tap away.
    private var achievements: some View {
        let open = Achievement.all.filter { app.progress.achievements[$0.id] == nil }
            .map { (item: $0, value: $0.value(in: app.progress, catalog: app.catalog)) }
            .sorted { Double($0.value) / Double($0.item.goal) > Double($1.value) / Double($1.item.goal) }
        return VStack(alignment: .leading, spacing: Theme.gap) {
            SectionHeader(title: "Erfolge", detail: "\(Achievement.all.count - open.count) von \(Achievement.all.count)")
            VStack(spacing: 0) {
                VStack(spacing: 16) {
                    ForEach(open.prefix(3), id: \.item.id) { entry in AchievementRow(item: entry.item, value: entry.value) }
                }
                .padding(16)
                Divider().overlay(Theme.line)
                NavigationLink { AchievementsView() } label: { linkRow("Alle Erfolge") }.accessibilityIdentifier("allAchievements")
            }
            .card(padding: 0)
        }
    }

    /// Appears once there is more than recognising cars to compare.
    @ViewBuilder private var topics: some View {
        let known = ([.mixed] + Focus.topics).filter { app.progress.score(of: $0).answered > 0 }
        if known.contains(where: \.isTopic) {
            VStack(alignment: .leading, spacing: Theme.gap) {
                SectionHeader(title: "Trefferquote nach Thema")
                VStack(spacing: 16) {
                    ForEach(known, id: \.self) { topic in
                        let score = app.progress.score(of: topic)
                        bar(topic.isTopic ? topic.title(in: app.catalog) : "Autos erkennen", Double(score.correct) / Double(score.answered))
                    }
                }
                .card()
            }
        }
    }

    private func bar(_ title: String, _ accuracy: Double) -> some View {
        VStack(spacing: 8) {
            HStack {
                Text(title).foregroundStyle(Theme.text)
                Spacer()
                Text(accuracy.percent).monospacedDigit().foregroundStyle(Theme.secondary)
            }
            .font(.subheadline)
            ProgressTrack(fraction: accuracy)
        }
        .accessibilityElement(children: .combine)
    }

    @ViewBuilder private var brands: some View {
        let known = app.catalog.manufacturers.map { app.planner.progress(of: $0, in: app.progress) }
            .filter { $0.answered > 0 }.sorted { $0.answered > $1.answered }
        if !known.isEmpty {
            VStack(alignment: .leading, spacing: Theme.gap) {
                SectionHeader(title: "Trefferquote nach Marke")
                VStack(spacing: 16) {
                    ForEach(known) { bar($0.manufacturer.name, $0.accuracy ?? 0) }
                }
                .card()
            }
        }
    }

    private func linkRow(_ title: String) -> some View {
        HStack {
            Text(title).foregroundStyle(Theme.text)
            Spacer()
            Image(systemName: "chevron.right").font(.footnote.weight(.semibold)).foregroundStyle(Theme.tertiary)
        }
        .padding(16)
        .contentShape(Rectangle())
    }
}

/// The licences require naming the author, so every picture is listed.
private struct PhotoCreditsView: View {
    @Environment(AppModel.self) private var app

    var body: some View {
        List {
            Section {
                ForEach(app.catalog.vehicles) { car in
                    ForEach(car.generation.photos, id: \.self) { photo in credit(car.fullName, photo) }
                }
            } header: {
                Text("Alle Fotos stammen von Wikimedia Commons und wurden verkleinert. Nahaufnahmen sind Ausschnitte daraus.").textCase(nil)
            }
            Section {
                ForEach(app.catalog.vehicles) { car in
                    if let sound = car.generation.sound { credit(car.fullName, sound.author, sound.license, sound.pageURL) }
                }
            } header: {
                Text("Motorsounds von Wikimedia Commons und archive.org, gekürzt und in der Lautstärke angeglichen.").textCase(nil)
            }
            Section("Lektionen") {
                ForEach(app.catalog.lessons) { credit($0.title, $0.photo) }
            }
            Section("Werkstatt") {
                ForEach(Workshop.Area.allCases, id: \.self) { area in
                    if let photo = app.catalog.workshopPhotos[area.rawValue] { credit(area.title, photo) }
                }
                if let photo = app.catalog.workshopPhotos["hall"] { credit("Übersicht", photo) }
            }
            Section("Markenlogos") {
                ForEach(app.catalog.manufacturers) { maker in
                    if let logo = maker.logo { credit(maker.name, logo) }
                }
            }
        }
        .scrollContentBackground(.hidden)
        .screenBackground()
        .navigationTitle("Quellen und Lizenzen")
        .navigationBarTitleDisplayMode(.inline)
    }

    private func credit(_ title: String, _ photo: Photo) -> some View {
        credit(title, photo.author, photo.license, photo.pageURL)
    }

    private func credit(_ title: String, _ author: String, _ license: String, _ page: URL) -> some View {
        Link(destination: page) {
            VStack(alignment: .leading, spacing: 2) {
                Text(title).font(.subheadline).foregroundStyle(Theme.text)
                Text("\(author), \(license)").font(.footnote).foregroundStyle(Theme.secondary)
            }
        }
        .listRowBackground(Theme.surface)
    }
}

private struct DataStatusView: View {
    @Environment(AppModel.self) private var app

    var body: some View {
        List {
            Section {
                ForEach([VerificationStatus.verified, .partial, .unverified], id: \.self) { status in
                    LabeledContent {
                        Text("\(app.catalog.vehicles.filter { $0.generation.verification == status }.count)").monospacedDigit()
                    } label: {
                        Label(status.title, systemImage: status.symbol)
                    }
                    .listRowBackground(Theme.surface)
                }
            } footer: {
                Text("Abgeglichen wird die Bauzeit mit der Wikipedia. Facelift-Jahr, Karosserien und Klasse sind von Hand eingetragen. Katalog \(app.catalog.version).")
            }
            Section("Motoren") {
                count("In zwei Wikipedias gleich", app.catalog.powertrains.filter { $0.verification == .verified }.count)
                count("Nur in einer Wikipedia", app.catalog.powertrains.filter { $0.verification != .verified }.count)
                count("Autos ohne Motordaten", app.catalog.vehicles.filter { app.catalog.variants(of: $0.id).isEmpty }.count)
            }
        }
        .scrollContentBackground(.hidden)
        .screenBackground()
        .navigationTitle("Fahrzeugdaten")
        .navigationBarTitleDisplayMode(.inline)
    }

    private func count(_ title: String, _ number: Int) -> some View {
        LabeledContent(title) { Text(number.grouped).monospacedDigit() }.listRowBackground(Theme.surface)
    }
}
