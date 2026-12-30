import AVFoundation
import CariqKit
import Observation

/// Plays one engine recording at a time. Only ever started by a tap, so it may also be heard with the ring switch off.
@MainActor @Observable
final class SoundPlayer: NSObject, AVAudioPlayerDelegate {
    /// File name of the recording that is running.
    private(set) var playing: String?
    @ObservationIgnored private let folder: URL
    @ObservationIgnored private var player: AVAudioPlayer?

    init(folder: URL) { self.folder = folder }

    func toggle(_ sound: Sound) {
        // After a phone call the player stands still although it was never stopped: then the tap starts it again.
        if playing == sound.file, player?.isPlaying == true { return stop() }
        stop()
        do {
            try AVAudioSession.sharedInstance().setCategory(.playback, mode: .default, options: .duckOthers)
            let player = try AVAudioPlayer(contentsOf: folder.appending(path: sound.file))
            player.delegate = self
            guard player.play() else { return }
            self.player = player
            playing = sound.file
        } catch {
            stop()
        }
    }

    func stop() {
        guard player != nil else { return }
        player?.stop()
        player = nil
        playing = nil
        // Music of another app comes back to full volume.
        try? AVAudioSession.sharedInstance().setActive(false, options: .notifyOthersOnDeactivation)
    }

    nonisolated func audioPlayerDidFinishPlaying(_ player: AVAudioPlayer, successfully flag: Bool) {
        let finished = ObjectIdentifier(player)
        Task { @MainActor in
            if self.player.map({ ObjectIdentifier($0) }) == finished { stop() }
        }
    }
}
