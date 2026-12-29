import CariqKit
import SwiftUI

@main
struct CariqApp: App {
    @State private var launch = Launch()

    var body: some Scene {
        WindowGroup {
            Group {
                switch launch.state {
                case .success(let app): RootView().environment(app)
                case .failure(let error): LaunchFailureView(message: String(describing: error))
                }
            }
            .preferredColorScheme(.dark)
            .tint(Theme.accent)
        }
    }
}

/// Composition root: the only place that knows the concrete implementations.
@MainActor private final class Launch {
    let state: Result<AppModel, any Error>

    init() {
        state = Result {
            guard let folder = Bundle.main.url(forResource: "Catalog", withExtension: nil) else {
                throw CocoaError(.fileNoSuchFile)
            }
            let catalog = try Catalog(data: Data(contentsOf: folder.appending(path: "catalog.json")))
            let isUITest = ProcessInfo.processInfo.arguments.contains("-inMemoryStore")
            return try AppModel(
                catalog: catalog,
                photos: PhotoStore(folder: folder.appending(path: "photos")),
                sounds: SoundPlayer(folder: folder.appending(path: "sounds")),
                repository: SwiftDataProgressRepository(inMemory: isUITest)
            )
        }
    }
}

private struct LaunchFailureView: View {
    let message: String
    var body: some View {
        ContentUnavailableView("CARIQ konnte nicht starten", systemImage: "exclamationmark.triangle",
                               description: Text("Dein Fortschritt wurde nicht verändert.\n\n\(message)"))
            .screenBackground()
    }
}
