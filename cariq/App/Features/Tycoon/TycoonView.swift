import CariqKit
import SwiftUI

/// The workshop is milestone 6. This screen says so instead of pretending; credits already count towards it.
struct TycoonView: View {
    @Environment(AppModel.self) private var app
    private let areas = [
        ("engine.combustion", "Motorenwerkstatt"), ("smoke", "Auspuffwerkstatt"), ("paintbrush", "Lackiererei"),
        ("tire", "Räder und Reifen"), ("stopwatch", "Fahrleistungstests"), ("cpu", "Diagnose"),
        ("gauge.with.dots.needle.67percent", "Leistungsprüfstand"),
    ]

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: Theme.sectionGap) {
                    VStack(alignment: .leading, spacing: 10) {
                        Text("Hier entsteht deine Werkstatt").font(.cardTitle).foregroundStyle(Theme.text)
                        Text("Dieser Teil ist noch nicht gebaut. Deine Credits sammelst du aber schon jetzt, sie gelten dann als Startkapital.")
                            .font(.subheadline).foregroundStyle(Theme.secondary)
                        CreditsLabel(amount: app.progress.credits).font(.figure).foregroundStyle(Theme.text).padding(.top, 6)
                    }
                    .card(padding: 20)
                    VStack(alignment: .leading, spacing: Theme.gap) {
                        SectionHeader(title: "Geplante Bereiche")
                        VStack(alignment: .leading, spacing: 18) {
                            ForEach(areas, id: \.1) { symbol, title in
                                HStack(spacing: 14) {
                                    Image(systemName: symbol).foregroundStyle(Theme.tertiary).frame(width: 28)
                                    Text(title).foregroundStyle(Theme.secondary)
                                }
                            }
                        }
                        .card()
                    }
                }
                .padding(.horizontal, Theme.margin)
                .padding(.vertical, 12)
            }
            .screenBackground()
            .navigationTitle("Werkstatt")
        }
    }
}
