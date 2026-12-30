import CariqKit
import SwiftUI

// MARK: - Photo

/// A catalogue photo that fills its frame. Decodes off the main thread at display size.
struct PhotoView: View {
    let photo: Photo?
    var maxPixel = 1200
    @Environment(AppModel.self) private var app
    @State private var image: UIImage?

    var body: some View {
        // The clear base takes exactly the offered size; the picture can never push the layout apart.
        Color.clear
            .overlay {
                if let shown = image ?? photo.flatMap({ app.photos.cached($0, maxPixel: maxPixel) }) {
                    Image(uiImage: shown).resizable().scaledToFill()
                } else {
                    Theme.raised
                }
            }
            .clipped()
            .contentShape(Rectangle())
            .task(id: photo) {
                image = nil
                guard let photo else { return }
                image = await app.photos.load(photo, maxPixel: maxPixel)
            }
            .accessibilityHidden(true)
    }
}

/// Plays an engine recording, or stops it.
struct SoundButton: View {
    let sound: Sound
    let size: CGFloat
    @Environment(AppModel.self) private var app

    var body: some View {
        let isPlaying = app.sounds.playing == sound.file
        Button { app.sounds.toggle(sound) } label: {
            Image(systemName: isPlaying ? "stop.fill" : "play.fill")
                .font(.system(size: size * 0.36, weight: .bold)).foregroundStyle(Theme.background)
                .frame(width: size, height: size)
                .background(Theme.accent, in: Circle())
        }
        .buttonStyle(PressableStyle())
        .accessibilityLabel(isPlaying ? "Motorsound anhalten" : "Motorsound abspielen")
        .accessibilityIdentifier("playSound")
    }
}

/// Brand logos are drawn for light paper, so they sit on a light plate.
struct LogoPlate: View {
    let manufacturer: Manufacturer
    var size: CGFloat = 52
    @Environment(AppModel.self) private var app
    @State private var image: UIImage?

    var body: some View {
        RoundedRectangle(cornerRadius: size * 0.24, style: .continuous)
            .fill(Color(hex: 0xECEDEA))
            .overlay {
                if let image {
                    Image(uiImage: image).resizable().scaledToFit().padding(size * 0.16)
                } else {
                    Text(manufacturer.name.prefix(1)).font(.cardTitle).foregroundStyle(Color(hex: 0x23272B))
                }
            }
            // Wider than tall: many brands use a wordmark.
            .frame(width: size * 1.35, height: size)
            .task(id: manufacturer.id) {
                if let logo = manufacturer.logo { image = await app.photos.load(logo, maxPixel: 200) }
            }
            .accessibilityHidden(true)
    }
}

// MARK: - Small parts

/// Generation code set like a type plate.
struct Plate: View {
    let text: String
    var body: some View {
        Text(text)
            .font(.plate)
            .foregroundStyle(Theme.text)
            .padding(.horizontal, 7)
            .padding(.vertical, 3)
            .background(.black.opacity(0.55), in: RoundedRectangle(cornerRadius: 5, style: .continuous))
            .overlay { RoundedRectangle(cornerRadius: 5, style: .continuous).strokeBorder(.white.opacity(0.35), lineWidth: 1) }
    }
}

struct SectionHeader: View {
    let title: String
    var detail: String?
    var body: some View {
        HStack(alignment: .firstTextBaseline) {
            Text(title).font(.sectionTitle).foregroundStyle(Theme.text).accessibilityAddTraits(.isHeader)
            Spacer()
            if let detail { Text(detail).font(.subheadline).foregroundStyle(Theme.tertiary).monospacedDigit() }
        }
    }
}

struct ProgressTrack: View {
    let fraction: Double
    var tint = Theme.accent
    var height: CGFloat = 5
    var body: some View {
        GeometryReader { geo in
            Capsule().fill(Theme.line)
            Capsule().fill(tint)
                .frame(width: fraction <= 0 ? 0 : max(height, geo.size.width * min(1, fraction)))
        }
        .frame(height: height)
        .animation(.smooth, value: fraction)
        .accessibilityHidden(true)
    }
}

struct CreditsLabel: View {
    let amount: Int
    var signed = false
    var body: some View {
        HStack(spacing: 4) {
            Image(systemName: "hexagon.fill").imageScale(.small).foregroundStyle(Theme.accent)
            Text((signed ? "+" : "") + amount.grouped).monospacedDigit().contentTransition(.numericText())
        }
        .accessibilityElement(children: .ignore)
        .accessibilityLabel("\(amount) Credits")
    }
}

/// Level as a rev counter: the needle's sweep is the way to the next level.
struct LevelGauge: View {
    let level: Level
    var size: CGFloat = 108
    private let sweep = 0.75
    private let ticks = 25

    var body: some View {
        ZStack {
            Canvas { context, canvas in
                let center = CGPoint(x: canvas.width / 2, y: canvas.height / 2)
                let outer = canvas.width / 2
                for i in 0..<ticks {
                    let part = Double(i) / Double(ticks - 1)
                    let angle = Angle.degrees(135 + 360 * sweep * part).radians
                    let major = i % 6 == 0
                    let inner = outer - (major ? 13 : 8)
                    var path = Path()
                    path.move(to: CGPoint(x: center.x + cos(angle) * inner, y: center.y + sin(angle) * inner))
                    path.addLine(to: CGPoint(x: center.x + cos(angle) * (outer - 1), y: center.y + sin(angle) * (outer - 1)))
                    let lit = part <= level.fraction && level.xpIntoLevel > 0
                    context.stroke(path, with: .color(lit ? Theme.accent : Theme.line),
                                   style: StrokeStyle(lineWidth: major ? 3 : 2, lineCap: .round))
                }
            }
            VStack(spacing: 0) {
                Text("\(level.number)").font(.system(size: size * 0.34, weight: .bold).width(.expanded)).monospacedDigit()
                    .foregroundStyle(Theme.text).contentTransition(.numericText())
                Text("Level").font(.caption).foregroundStyle(Theme.secondary)
            }
        }
        .frame(width: size, height: size)
        .animation(.smooth, value: level)
        .accessibilityElement(children: .ignore)
        .accessibilityLabel("Level \(level.number), \(level.xpIntoLevel) von \(level.xpForNext) XP")
    }
}

// MARK: - Buttons and cards

struct PrimaryButtonStyle: ButtonStyle {
    var fullWidth = true
    @Environment(\.isEnabled) private var isEnabled
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .font(.headline)
            .foregroundStyle(isEnabled ? Theme.onAccent : Theme.tertiary)
            .padding(.horizontal, 20)
            .frame(maxWidth: fullWidth ? .infinity : nil, minHeight: fullWidth ? 52 : 44)
            .background(isEnabled ? Theme.accent : Theme.raised, in: Capsule())
            .scaleEffect(configuration.isPressed ? 0.97 : 1)
            .animation(.snappy(duration: 0.18), value: configuration.isPressed)
    }
}

struct PressableStyle: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .scaleEffect(configuration.isPressed ? 0.98 : 1)
            .opacity(configuration.isPressed ? 0.88 : 1)
            .animation(.snappy(duration: 0.18), value: configuration.isPressed)
    }
}

extension View {
    func card(padding: CGFloat = 16) -> some View {
        self.padding(padding)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(Theme.surface, in: RoundedRectangle(cornerRadius: Theme.radius, style: .continuous))
    }

    /// Darkens the lower part of a photo so that white text on it stays readable.
    func photoScrim() -> some View {
        overlay {
            LinearGradient(stops: [.init(color: .black.opacity(0), location: 0.3),
                                   .init(color: .black.opacity(0.82), location: 1)],
                           startPoint: .top, endPoint: .bottom)
        }
    }

    func screenBackground() -> some View {
        background(Theme.background.ignoresSafeArea())
    }
}

/// Car tile used in shelves and grids.
struct VehicleTile: View {
    let vehicle: Vehicle
    var body: some View {
        PhotoView(photo: vehicle.heroPhoto, maxPixel: 700)
            .aspectRatio(1.35, contentMode: .fit)
            .photoScrim()
            .overlay(alignment: .bottomLeading) {
                VStack(alignment: .leading, spacing: 2) {
                    Text(vehicle.manufacturer.name).font(.caption).foregroundStyle(.white.opacity(0.8))
                    Text(vehicle.shortName).font(.subheadline.weight(.semibold)).foregroundStyle(.white).lineLimit(2)
                }
                .padding(12)
            }
            .overlay(alignment: .topTrailing) {
                Circle().fill(vehicle.generation.rarity.color).frame(width: 10, height: 10)
                    .overlay { Circle().strokeBorder(.black.opacity(0.4), lineWidth: 1) }
                    .padding(12)
            }
            .clipShape(RoundedRectangle(cornerRadius: Theme.radius, style: .continuous))
            .accessibilityElement(children: .ignore)
            .accessibilityLabel("\(vehicle.fullName), \(vehicle.generation.rarity.title)")
    }
}
