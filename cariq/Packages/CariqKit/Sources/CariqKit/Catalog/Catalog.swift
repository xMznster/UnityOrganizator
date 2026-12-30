import Foundation

/// A generation together with its parents: what most screens and questions work with.
public struct Vehicle: Identifiable, Hashable, Sendable {
    public let manufacturer: Manufacturer
    public let model: VehicleModel
    public let generation: Generation

    public var id: String { generation.id }

    /// "A4 B8"
    public var shortName: String {
        generation.code.isEmpty ? model.name : "\(model.name) \(generation.code)"
    }

    /// "Audi A4 B8"
    public var fullName: String { "\(manufacturer.name) \(shortName)" }

    /// "2007–2015" or "seit 2018"
    public var years: String {
        let start = String(generation.productionStart)
        guard let end = generation.productionEnd else { return "seit \(start)" }
        return end == generation.productionStart ? start : "\(start)–\(end)"
    }

    public var heroPhoto: Photo? {
        generation.photos.first { $0.view == .front } ?? generation.photos.first
    }

    public static func == (a: Vehicle, b: Vehicle) -> Bool { a.id == b.id }
    public func hash(into hasher: inout Hasher) { hasher.combine(id) }
}

/// A powertrain together with its engine.
public struct EngineVariant: Identifiable, Hashable, Sendable {
    public let powertrain: Powertrain
    public let engine: Engine
    public var id: String { powertrain.id }
    public var badge: String { powertrain.badge }
}

public enum CatalogError: Error, Equatable {
    case unsupportedSchema(Int)
    case duplicateID(String)
    case brokenLink(from: String, to: String)
}

/// Read-only, validated view of a catalogue file with fast lookups.
public struct Catalog: Sendable {
    public let version: String
    public let manufacturers: [Manufacturer]
    public let vehicles: [Vehicle]
    public let engines: [Engine]
    public let powertrains: [Powertrain]
    public let lessons: [Lesson]
    public let workshopPhotos: [String: Photo]

    private let vehicleByID: [String: Vehicle]
    private let vehiclesByManufacturer: [String: [Vehicle]]
    private let engineByID: [String: Engine]
    private let variantsByVehicle: [String: [EngineVariant]]

    public init(data: Data) throws {
        try self.init(file: JSONDecoder().decode(CatalogFile.self, from: data))
    }

    public init(file: CatalogFile) throws {
        guard file.schema == CatalogFile.supportedSchema else { throw CatalogError.unsupportedSchema(file.schema) }
        let makers = try Self.index(file.manufacturers)
        let models = try Self.index(file.models)
        let engineIDs = try Self.index(file.engines)

        var vehicles: [Vehicle] = []
        for generation in file.generations {
            guard let model = models[generation.modelID] else {
                throw CatalogError.brokenLink(from: generation.id, to: generation.modelID)
            }
            guard let maker = makers[model.manufacturerID] else {
                throw CatalogError.brokenLink(from: model.id, to: model.manufacturerID)
            }
            vehicles.append(Vehicle(manufacturer: maker, model: model, generation: generation))
        }
        let byID = try Self.index(vehicles)
        _ = try Self.index(file.powertrains)
        var variants: [String: [EngineVariant]] = [:]
        for powertrain in file.powertrains {
            guard byID[powertrain.generationID] != nil else {
                throw CatalogError.brokenLink(from: powertrain.id, to: powertrain.generationID)
            }
            guard let engine = engineIDs[powertrain.engineID] else {
                throw CatalogError.brokenLink(from: powertrain.id, to: powertrain.engineID)
            }
            variants[powertrain.generationID, default: []].append(EngineVariant(powertrain: powertrain, engine: engine))
        }

        version = file.version
        manufacturers = file.manufacturers
        engines = file.engines
        powertrains = file.powertrains
        lessons = file.lessons ?? []
        workshopPhotos = file.workshop ?? [:]
        _ = try Self.index(lessons)
        self.vehicles = vehicles
        vehicleByID = byID
        engineByID = engineIDs
        variantsByVehicle = variants
        vehiclesByManufacturer = Dictionary(grouping: vehicles, by: \.manufacturer.id)
    }

    public func vehicle(_ id: String) -> Vehicle? { vehicleByID[id] }
    public func vehicles(of manufacturerID: String) -> [Vehicle] { vehiclesByManufacturer[manufacturerID] ?? [] }
    public func lesson(_ id: String) -> Lesson? { lessons.first { $0.id == id } }
    func variant(_ powertrain: Powertrain) -> EngineVariant? {
        engineByID[powertrain.engineID].map { EngineVariant(powertrain: powertrain, engine: $0) }
    }
    /// All known engines of a car, in the order of the source.
    public func variants(of vehicleID: String) -> [EngineVariant] { variantsByVehicle[vehicleID] ?? [] }
    public func manufacturer(_ id: String) -> Manufacturer? { manufacturers.first { $0.id == id } }

    private static func index<T: Identifiable>(_ items: [T]) throws -> [String: T] where T.ID == String {
        var result: [String: T] = [:]
        for item in items where result.updateValue(item, forKey: item.id) != nil {
            throw CatalogError.duplicateID(item.id)
        }
        return result
    }
}
