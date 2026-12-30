// swift-tools-version:6.0
import PackageDescription

let package = Package(
    name: "CariqKit",
    platforms: [.iOS(.v18), .macOS(.v15)],
    products: [.library(name: "CariqKit", targets: ["CariqKit"])],
    targets: [
        .target(name: "CariqKit"),
        .testTarget(name: "CariqKitTests", dependencies: ["CariqKit"]),
    ]
)
