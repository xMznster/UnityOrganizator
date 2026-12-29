import CariqKit
import SwiftUI

/// The workshop: customer jobs are answered with knowledge, the pay buys better equipment.
struct TycoonView: View {
    @Environment(AppModel.self) private var app
    @Environment(\.startRound) private var startRound
    @State private var selected: Workshop.Area?

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: Theme.sectionGap) {
                    header
                    VStack(alignment: .leading, spacing: Theme.gap) {
                        SectionHeader(title: "Aufträge")
                        ForEach(Array(app.progress.workshop.jobs.enumerated()), id: \.element.id) { index, job in
                            Button { startRound(.job(job)) } label: { JobCard(job: job) }
                                .buttonStyle(PressableStyle())
                                .accessibilityIdentifier("job-\(index)")
                        }
                        Text("Jeder Auftrag sind \(Workshop.questionsPerJob) Fragen. Je mehr richtig, desto mehr zahlt der Kunde. Unter der Hälfte zahlt er nichts.")
                            .font(.footnote).foregroundStyle(Theme.tertiary)
                    }
                    VStack(alignment: .leading, spacing: Theme.gap) {
                        SectionHeader(title: "Bereiche")
                        LazyVGrid(columns: [GridItem(.adaptive(minimum: 150), spacing: Theme.gap)], spacing: Theme.gap) {
                            ForEach(Workshop.Area.allCases, id: \.self) { area in
                                Button { selected = area } label: { AreaTile(area: area) }
                                    .buttonStyle(PressableStyle())
                                    .accessibilityIdentifier("area-\(area.rawValue)")
                            }
                        }
                    }
                }
                .padding(.horizontal, Theme.margin)
                .padding(.vertical, 12)
            }
            .screenBackground()
            .navigationTitle("Werkstatt")
            .sheet(item: $selected) { AreaView(area: $0) }
        }
    }

    private var header: some View {
        let workshop = app.progress.workshop
        return PhotoView(photo: app.catalog.workshopPhotos["hall"])
            .aspectRatio(1.7, contentMode: .fit)
            .photoScrim()
            .overlay(alignment: .bottomLeading) {
                VStack(alignment: .leading, spacing: 4) {
                    CreditsLabel(amount: app.progress.credits).font(.figure).foregroundStyle(.white)
                    Text(workshop.finishedJobs == 0 ? "Nimm deinen ersten Auftrag an"
                         : "\(workshop.finishedJobs.grouped) \(workshop.finishedJobs == 1 ? "Auftrag" : "Aufträge") erledigt, \(workshop.earned.grouped) Credits verdient")
                        .font(.subheadline).foregroundStyle(.white.opacity(0.85))
                }
                .padding(16)
            }
            .clipShape(RoundedRectangle(cornerRadius: 22, style: .continuous))
            .accessibilityElement(children: .combine)
    }
}

private struct JobCard: View {
    let job: Workshop.Job
    @Environment(AppModel.self) private var app

    var body: some View {
        let car = app.catalog.vehicle(job.vehicleID)
        HStack(spacing: 14) {
            PhotoView(photo: car?.heroPhoto, maxPixel: 400)
                .frame(width: 104, height: 78)
                .clipShape(RoundedRectangle(cornerRadius: Theme.smallRadius, style: .continuous))
            VStack(alignment: .leading, spacing: 3) {
                Text(job.title).font(.headline).foregroundStyle(Theme.text)
                // The car itself stays unnamed where the job asks for its generation.
                Text(job.area == .paint ? (car?.manufacturer.name ?? "") : (car?.fullName ?? "")).font(.subheadline).foregroundStyle(Theme.secondary)
                Text(job.area.topics).font(.footnote).foregroundStyle(Theme.tertiary)
            }
            .multilineTextAlignment(.leading)
            Spacer(minLength: 0)
            VStack(alignment: .trailing, spacing: 0) {
                Text("+\(app.progress.workshop.pay(for: job).grouped)").font(.headline).monospacedDigit().foregroundStyle(Theme.accent)
                Text("Credits").font(.caption).foregroundStyle(Theme.tertiary)
            }
        }
        .card(padding: 12)
        .accessibilityElement(children: .combine)
    }
}

private struct AreaTile: View {
    let area: Workshop.Area
    @Environment(AppModel.self) private var app

    var body: some View {
        let level = app.progress.workshop.level(of: area)
        let ready = app.progress.workshop.price(of: area) != nil && app.progress.obstacles(to: area).isEmpty
        PhotoView(photo: app.catalog.workshopPhotos[area.rawValue], maxPixel: 700)
            .aspectRatio(1.2, contentMode: .fit)
            .saturation(level == 0 ? 0 : 1)
            .opacity(level == 0 ? 0.55 : 1)
            .photoScrim()
            .overlay(alignment: .bottomLeading) {
                VStack(alignment: .leading, spacing: 8) {
                    Text(area.title).font(.subheadline.weight(.semibold)).foregroundStyle(.white)
                    if level > 0 { LevelTrack(level: level) } else {
                        Text("Noch nicht gebaut").font(.caption).foregroundStyle(.white.opacity(0.8))
                    }
                }
                .multilineTextAlignment(.leading)
                .padding(12)
            }
            .overlay(alignment: .topTrailing) {
                if ready {
                    Image(systemName: "arrow.up.circle.fill").font(.title2).foregroundStyle(Theme.onAccent, Theme.accent).padding(10)
                }
            }
            .clipShape(RoundedRectangle(cornerRadius: Theme.radius, style: .continuous))
            .accessibilityElement(children: .ignore)
            .accessibilityLabel("\(area.title), Stufe \(level) von \(Workshop.maxLevel)\(ready ? ", Ausbau möglich" : "")")
    }
}

/// Five segments, one per level.
private struct LevelTrack: View {
    let level: Int

    var body: some View {
        HStack(spacing: 4) {
            ForEach(1...Workshop.maxLevel, id: \.self) { step in
                Capsule().fill(step <= level ? Theme.accent : Color.white.opacity(0.28)).frame(height: 5)
            }
        }
    }
}

private struct AreaView: View {
    let area: Workshop.Area
    @Environment(AppModel.self) private var app
    @Environment(\.dismiss) private var dismiss
    @State private var reached: [Achievement] = []

    var body: some View {
        let level = app.progress.workshop.level(of: area)
        let price = app.progress.workshop.price(of: area)
        let obstacles = app.progress.obstacles(to: area)
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 24) {
                    PhotoView(photo: app.catalog.workshopPhotos[area.rawValue])
                        .aspectRatio(1.6, contentMode: .fit)
                        .clipShape(RoundedRectangle(cornerRadius: 22, style: .continuous))
                    VStack(alignment: .leading, spacing: 6) {
                        Text(area.title).font(.screenTitle).foregroundStyle(Theme.text)
                        Text("Aufträge hier fragen nach: \(area.topics)").font(.subheadline).foregroundStyle(Theme.secondary)
                    }
                    VStack(alignment: .leading, spacing: 16) {
                        ForEach(1...Workshop.maxLevel, id: \.self) { step in
                            HStack(spacing: 14) {
                                Image(systemName: step <= level ? "checkmark.circle.fill" : step == level + 1 ? "circle" : "lock")
                                    .foregroundStyle(step <= level ? Theme.correct : Theme.tertiary).frame(width: 24)
                                Text(area.equipment(at: step) ?? "").foregroundStyle(step <= level + 1 ? Theme.text : Theme.tertiary)
                                Spacer()
                                Text("Stufe \(step)").font(.footnote).foregroundStyle(Theme.tertiary)
                            }
                            .accessibilityElement(children: .combine)
                        }
                    }
                    .card()
                    if !reached.isEmpty {
                        VStack(spacing: 16) { ForEach(reached) { AchievementRow(item: $0, value: $0.goal) } }.card()
                    }
                    Text(level == 0 ? "Mit Stufe 1 kommen Kunden für diesen Bereich."
                         : "Höhere Stufen bringen schwierigere Aufträge, die besser bezahlt werden. Einfache Aufträge bringen 10 % mehr je Stufe darüber.")
                        .font(.footnote).foregroundStyle(Theme.tertiary)
                }
                .padding(.horizontal, Theme.margin)
                .padding(.bottom, 24)
            }
            .safeAreaInset(edge: .bottom) {
                VStack(spacing: 10) {
                    if let price {
                        if !obstacles.isEmpty {
                            Text(obstacles.map(\.text).joined(separator: ". ")).font(.subheadline).foregroundStyle(Theme.secondary)
                                .multilineTextAlignment(.center)
                        }
                        Button(level == 0 ? "Bauen für \(price.grouped) Credits" : "Ausbauen für \(price.grouped) Credits") {
                            if let new = app.upgrade(area) { withAnimation(.snappy) { reached = new } }
                        }
                        .buttonStyle(PrimaryButtonStyle())
                        .disabled(!obstacles.isEmpty)
                        .opacity(obstacles.isEmpty ? 1 : 0.4)
                        .accessibilityIdentifier("upgrade")
                    } else {
                        Text("Voll ausgebaut").font(.headline).foregroundStyle(Theme.accent).padding(.vertical, 12)
                    }
                }
                .padding(.horizontal, Theme.margin)
                .padding(.vertical, 12)
                .frame(maxWidth: .infinity)
                .background(Theme.background)
            }
            .screenBackground()
            .toolbar { ToolbarItem(placement: .confirmationAction) { Button("Fertig") { dismiss() } } }
            .sensoryFeedback(.success, trigger: level)
        }
    }
}
