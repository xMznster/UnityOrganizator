import CariqKit
import SwiftUI

struct LearnView: View {
    @Environment(AppModel.self) private var app
    @Environment(\.startRound) private var startRound
    @State private var query = ""

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: Theme.sectionGap) {
                    if query.isEmpty {
                        level
                        technology
                        topics
                        brands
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
            .navigationDestination(for: Lesson.self) { LessonView(lesson: $0) }
        }
    }

    private var level: some View {
        VStack(alignment: .leading, spacing: Theme.gap) {
            SectionHeader(title: "Schwierigkeit")
            Picker("Schwierigkeit", selection: Binding(get: { app.progress.difficulty }, set: { app.setDifficulty($0) })) {
                ForEach(Difficulty.allCases, id: \.self) { Text($0.title).tag($0) }
            }
            .pickerStyle(.segmented)
            Text(app.progress.difficulty.explanation).font(.footnote).foregroundStyle(Theme.secondary)
        }
    }

    private var technology: some View {
        let lessons = app.catalog.lessons
        let done = lessons.filter { $0.isComplete(for: app.progress) }.count
        return VStack(alignment: .leading, spacing: Theme.gap) {
            HStack(alignment: .firstTextBaseline) {
                SectionHeader(title: "Lektionen", detail: "\(done) von \(lessons.count)")
                NavigationLink("Alle ansehen") { LessonListView() }.font(.subheadline).accessibilityIdentifier("allLessons")
            }
            ScrollView(.horizontal) {
                LazyHStack(spacing: Theme.gap) {
                    // What is still open comes first.
                    ForEach(lessons.filter { !$0.isComplete(for: app.progress) } + lessons.filter { $0.isComplete(for: app.progress) }) { lesson in
                        NavigationLink(value: lesson) { LessonTile(lesson: lesson).frame(width: 220) }
                            .buttonStyle(PressableStyle())
                            .accessibilityIdentifier("lesson-\(lesson.id)")
                    }
                }
                .scrollTargetLayout()
            }
            .frame(height: 163)
            .scrollIndicators(.hidden)
            .scrollTargetBehavior(.viewAligned)
            .contentMargins(.horizontal, Theme.margin, for: .scrollContent)
            .padding(.horizontal, -Theme.margin)
        }
    }

    private var topics: some View {
        VStack(alignment: .leading, spacing: Theme.gap) {
            SectionHeader(title: "Quiz")
            VStack(spacing: 0) {
                ForEach(Focus.topics, id: \.self) { topic in
                    Button { startRound(topic) } label: { row(topic) }
                        .buttonStyle(PressableStyle())
                        .accessibilityIdentifier("topic-\(topic.storageKey)")
                    Divider().overlay(Theme.line).padding(.leading, 116)
                }
                Button { startRound(.endless) } label: { row(.endless) }
                    .buttonStyle(PressableStyle())
                    .accessibilityIdentifier("topic-endless")
            }
            .card(padding: 0)
        }
    }

    private func row(_ topic: Focus) -> some View {
        let score = app.progress.score(of: topic)
        return HStack(spacing: 14) {
            PhotoView(photo: app.planner.cover(for: topic, player: app.progress, on: app.today), maxPixel: 400)
                .frame(width: 86, height: 62)
                .clipShape(RoundedRectangle(cornerRadius: 12, style: .continuous))
            VStack(alignment: .leading, spacing: 3) {
                Text(topic.title(in: app.catalog)).font(.body.weight(.semibold)).foregroundStyle(Theme.text)
                Text(topic.explanation)
                    .font(.footnote).foregroundStyle(Theme.secondary)
                if topic == .endless {
                    if app.progress.bestEndless > 0 {
                        Text("Rekord: \(app.progress.bestEndless) richtig").font(.footnote).foregroundStyle(Theme.accent)
                    }
                } else if score.answered > 0 {
                    Text("Trefferquote \((Double(score.correct) / Double(score.answered)).percent)")
                        .font(.footnote).foregroundStyle(Theme.accent)
                }
            }
            .multilineTextAlignment(.leading)
            Spacer(minLength: 0)
            Image(systemName: "play.fill").font(.footnote).foregroundStyle(Theme.accent)
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 12)
        .contentShape(Rectangle())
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
