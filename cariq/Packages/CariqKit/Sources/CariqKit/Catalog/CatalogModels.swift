import Foundation

// The automotive database schema. Tables are flat and linked by ID, so entries can be added,
// replaced or shipped remotely without touching the app:
//
//   Manufacturer ← VehicleModel ← Generation ← Powertrain → Engine
//                                      ↑
//                                    Photo

public enum VerificationStatus: String, Codable, Sendable {
    /// Compared with the linked source and found to match.
    case verified
    /// Parts of the entry could be confirmed, `verificationNote` says which.
    case partial
    /// Not confirmed. The UI must label it.
    case unverified
}

public struct SourceReference: Codable, Hashable, Sendable {
    public var title: String
    public var url: URL
    public var retrieved: String

    public init(title: String, url: URL, retrieved: String) {
        self.title = title
        self.url = url
        self.retrieved = retrieved
    }
}

public struct Manufacturer: Codable, Identifiable, Hashable, Sendable {
    public var id: String
    public var name: String
    /// ISO 3166 country code.
    public var country: String
    public var founded: Int
    public var logo: Photo?
    public var sources: [SourceReference]
}

public struct VehicleModel: Codable, Identifiable, Hashable, Sendable {
    public var id: String
    public var manufacturerID: String
    public var name: String
}

public enum BodyStyle: String, Codable, CaseIterable, Sendable {
    case sedan, wagon, hatchback, liftback, coupe, convertible, suv
}

public enum Segment: String, Codable, CaseIterable, Sendable {
    case compact, midsize, executive, sports, muscle, supercar, suv
}

public enum Rarity: String, Codable, CaseIterable, Comparable, Sendable {
    case common, uncommon, rare, epic, legendary, mythic

    public static func < (a: Rarity, b: Rarity) -> Bool {
        allCases.firstIndex(of: a)! < allCases.firstIndex(of: b)!
    }

    /// How often a car has to be recognised before it moves into the garage.
    public var recognitionsToUnlock: Int {
        switch self {
        case .common, .uncommon: 2
        case .rare: 3
        case .epic: 4
        case .legendary: 5
        case .mythic: 6
        }
    }
}

public struct Generation: Codable, Identifiable, Hashable, Sendable {
    public var id: String
    public var modelID: String
    /// Factory code or number, e.g. "B8". Empty when a model had a single generation.
    public var code: String
    public var productionStart: Int
    /// `nil` while the car is still being built.
    public var productionEnd: Int?
    public var faceliftYear: Int?
    public var bodyStyles: [BodyStyle]
    public var segment: Segment
    public var rarity: Rarity
    public var photos: [Photo]
    public var sources: [SourceReference]
    public var verification: VerificationStatus
    public var verificationNote: String?
}

public struct Photo: Codable, Hashable, Sendable {
    public enum View: String, Codable, Sendable { case front, rear, logo }

    /// File name inside the photo folder.
    public var file: String
    public var view: View
    /// Whether the picture shows the facelifted car. `nil`: not determined.
    public var facelift: Bool?
    public var author: String
    public var license: String
    public var licenseURL: URL?
    public var pageURL: URL
}

public enum FuelType: String, Codable, Sendable {
    case petrol, diesel, electric, hybrid, plugInHybrid
}

public enum Induction: String, Codable, Sendable {
    case naturallyAspirated, turbo, biturbo, supercharged, twincharged, quadTurbo, none
}

/// An engine family or code. Output is deliberately missing: it belongs to a `Powertrain`,
/// because the same engine code has different figures depending on car, year and market.
public struct Engine: Codable, Identifiable, Hashable, Sendable {
    public var id: String
    public var manufacturerID: String
    public var name: String
    public var codes: [String]
    public var displacementCC: Int?
    public var cylinders: Int?
    public var layout: String?
    public var fuel: FuelType
    public var induction: Induction
    public var sources: [SourceReference]
    public var verification: VerificationStatus
}

/// One engine in one car, for one period and one market.
public struct Powertrain: Codable, Identifiable, Hashable, Sendable {
    public var id: String
    public var generationID: String
    public var engineID: String
    public var badge: String
    public var bodyStyles: [BodyStyle]
    public var productionStart: Int
    public var productionEnd: Int?
    public var market: String
    public var powerKW: Int?
    public var torqueNm: Int?
    public var zeroToHundred: Double?
    public var topSpeedKmh: Int?
    public var kerbWeightKg: Int?
    public var sources: [SourceReference]
    public var verification: VerificationStatus

    /// Metric horsepower, derived so that kW and PS can never disagree.
    public var powerPS: Int? { powerKW.map { Int((Double($0) * 1.359_621_6).rounded()) } }
}

/// The file format of `catalog.json`.
public struct CatalogFile: Codable, Sendable {
    public static let supportedSchema = 1

    public var schema: Int
    public var version: String
    public var manufacturers: [Manufacturer]
    public var models: [VehicleModel]
    public var generations: [Generation]
    public var engines: [Engine]
    public var powertrains: [Powertrain]
}
