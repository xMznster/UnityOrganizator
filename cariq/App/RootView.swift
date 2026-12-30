import CariqKit
import SwiftUI

struct RootView: View {
    enum Section: Hashable { case home, learn, garage, tycoon, profile }

    @Environment(AppModel.self) private var app
    @Environment(\.scenePhase) private var scenePhase
    @State private var section = Section.home
    @State private var round: RoundRequest?

    var body: some View {
        TabView(selection: $section) {
            Tab("Start", systemImage: "gauge.with.needle", value: Section.home) {
                HomeView(openGarage: { section = .garage })
            }
            Tab("Lernen", systemImage: "book.closed", value: Section.learn) { LearnView() }
            Tab("Garage", systemImage: "car.2", value: Section.garage) { GarageView(openLearn: { section = .learn }) }
            Tab("Werkstatt", systemImage: "wrench.and.screwdriver", value: Section.tycoon) { TycoonView() }
            Tab("Profil", systemImage: "person.crop.circle", value: Section.profile) { ProfileView() }
        }
        .environment(\.startRound) { round = RoundRequest(focus: $0) }
        .fullScreenCover(item: $round) { RoundView(focus: $0.focus) }
        .safeAreaInset(edge: .top) {
            if let error = app.saveError {
                Label(error, systemImage: "exclamationmark.triangle.fill")
                    .font(.footnote).foregroundStyle(Theme.wrong).padding(12).background(Theme.raised, in: Capsule())
            }
        }
        .onChange(of: scenePhase) { _, phase in
            if phase == .active { app.refreshDay() }
            if phase == .background { app.sounds.stop() }
        }
    }
}

private struct RoundRequest: Identifiable {
    let id = UUID()
    let focus: Focus
}

extension EnvironmentValues {
    /// Starts a learning round from anywhere without the caller knowing how it is presented.
    @Entry var startRound: @MainActor (Focus) -> Void = { _ in }
}
