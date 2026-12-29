import Foundation

/// A calendar day in the user's time zone, stored as days since 1970-01-01 so arithmetic is trivial.
public struct Day: Codable, Hashable, Comparable, Sendable {
    public let number: Int

    public init(number: Int) { self.number = number }

    public init(_ date: Date, calendar: Calendar = .current) {
        let c = calendar.dateComponents([.year, .month, .day], from: date)
        var utc = Calendar(identifier: .gregorian)
        utc.timeZone = TimeZone(identifier: "UTC")!
        // Components come from the user's calendar; make sure they are read as Gregorian.
        var gregorian = Calendar(identifier: .gregorian)
        gregorian.timeZone = calendar.timeZone
        let g = calendar.identifier == .gregorian ? c : gregorian.dateComponents([.year, .month, .day], from: date)
        number = Int((utc.date(from: g)!.timeIntervalSince1970 / 86_400).rounded(.down))
    }

    /// 0 = Monday … 6 = Sunday. 1970-01-01 was a Thursday.
    public var weekday: Int { ((number + 3) % 7 + 7) % 7 }
    public var startOfWeek: Day { Day(number: number - weekday) }

    public static func + (day: Day, days: Int) -> Day { Day(number: day.number + days) }
    public static func - (a: Day, b: Day) -> Int { a.number - b.number }
    public static func < (a: Day, b: Day) -> Bool { a.number < b.number }
}

/// Small deterministic generator (SplitMix64): same seed, same daily content, on every device.
public struct SeededGenerator: RandomNumberGenerator, Sendable {
    private var state: UInt64
    public init(seed: UInt64) { state = seed }

    public mutating func next() -> UInt64 {
        state &+= 0x9E37_79B9_7F4A_7C15
        var z = state
        z = (z ^ (z >> 30)) &* 0xBF58_476D_1CE4_E5B9
        z = (z ^ (z >> 27)) &* 0x94D0_49BB_1331_11EB
        return z ^ (z >> 31)
    }
}
