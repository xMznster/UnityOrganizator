import SwiftUI

extension Color {
    init(hex: UInt32) {
        self.init(.sRGB, red: Double((hex >> 16) & 0xFF) / 255, green: Double((hex >> 8) & 0xFF) / 255,
                  blue: Double(hex & 0xFF) / 255)
    }
}

/// Design tokens. The look: a dark garage in which the photographs are the light source.
/// There is one accent, selective yellow, the colour of old rally and fog lamps.
enum Theme {
    static let background = Color(hex: 0x0D0F11)
    static let surface = Color(hex: 0x16191C)
    static let raised = Color(hex: 0x20252A)
    static let line = Color(hex: 0x2B3137)

    static let text = Color(hex: 0xF2F3F0)
    static let secondary = Color(hex: 0xA7AEB4)
    static let tertiary = Color(hex: 0x838B92)

    static let accent = Color(hex: 0xFFBA00)
    static let onAccent = Color(hex: 0x1A1300)
    static let correct = Color(hex: 0x4FC38A)
    static let wrong = Color(hex: 0xF0645E)

    static let margin: CGFloat = 20
    static let gap: CGFloat = 12
    static let sectionGap: CGFloat = 32
    static let radius: CGFloat = 18
    static let smallRadius: CGFloat = 12
}

/// Type roles. Headings use the expanded cut of SF Pro, close to the lettering on boot lids; all scale with Dynamic Type.
extension Font {
    static let screenTitle = Font.system(.title, weight: .bold).width(.expanded)
    static let cardTitle = Font.system(.title3, weight: .semibold).width(.expanded)
    static let sectionTitle = Font.system(.headline, weight: .semibold).width(.expanded)
    static let figure = Font.system(.title2, weight: .semibold).width(.expanded).monospacedDigit()
    static let plate = Font.system(.caption, weight: .bold).width(.condensed)
}
