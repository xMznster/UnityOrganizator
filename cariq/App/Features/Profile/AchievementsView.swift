import CariqKit
import SwiftUI

struct AchievementsView: View {
    @Environment(AppModel.self) private var app

    var body: some View {
        let reached = Achievement.all.filter { app.progress.achievements[$0.id] != nil }
        let open = Achievement.all.filter { app.progress.achievements[$0.id] == nil }
        ScrollView {
            VStack(alignment: .leading, spacing: 28) {
                if !reached.isEmpty { section("Erreicht", reached) }
                if !open.isEmpty { section("Offen", open) }
            }
            .padding(.horizontal, Theme.margin)
            .padding(.vertical, 12)
        }
        .screenBackground()
        .navigationTitle("Erfolge")
        .navigationBarTitleDisplayMode(.inline)
    }

    private func section(_ title: String, _ items: [Achievement]) -> some View {
        VStack(alignment: .leading, spacing: Theme.gap) {
            SectionHeader(title: title, detail: "\(items.count)")
            VStack(spacing: 18) {
                ForEach(items) { item in
                    AchievementRow(item: item, value: item.value(in: app.progress, catalog: app.catalog))
                }
            }
            .card()
        }
    }
}

struct AchievementRow: View {
    let item: Achievement
    let value: Int
    @Environment(AppModel.self) private var app

    var body: some View {
        let isReached = app.progress.achievements[item.id] != nil
        HStack(spacing: 14) {
            Image(systemName: item.symbol).font(.body.weight(.semibold))
                .foregroundStyle(isReached ? Theme.onAccent : Theme.tertiary)
                .frame(width: 40, height: 40)
                .background(isReached ? Theme.accent : Theme.raised, in: Circle())
            VStack(alignment: .leading, spacing: 6) {
                Text(item.title).font(.subheadline.weight(.semibold)).foregroundStyle(Theme.text)
                if isReached {
                    Text("+\(item.credits) Credits erhalten").font(.footnote).foregroundStyle(Theme.secondary)
                } else {
                    HStack(spacing: 10) {
                        ProgressTrack(fraction: Double(value) / Double(item.goal))
                        Text("\(value.grouped)/\(item.goal.grouped)").font(.footnote).monospacedDigit().foregroundStyle(Theme.secondary)
                    }
                }
            }
            Spacer(minLength: 0)
        }
        .accessibilityElement(children: .combine)
    }
}
