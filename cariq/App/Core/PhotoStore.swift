import CariqKit
import ImageIO
import SwiftUI
import UIKit

/// Loads catalogue photos from a folder, scaled to the size they are shown at.
/// The folder is injected: today it is the app bundle, a downloaded database can bring its own.
final class PhotoStore: Sendable {
    private let folder: URL
    // NSCache is thread-safe.
    nonisolated(unsafe) private let cache = NSCache<NSString, UIImage>()

    init(folder: URL) {
        self.folder = folder
        cache.totalCostLimit = 96 * 1024 * 1024
    }

    func cached(_ photo: Photo, maxPixel: Int) -> UIImage? {
        cache.object(forKey: key(photo, maxPixel))
    }

    func load(_ photo: Photo, maxPixel: Int) async -> UIImage? {
        if let hit = cached(photo, maxPixel: maxPixel) { return hit }
        let url = folder.appending(path: photo.file)
        let image = await Task.detached(priority: .userInitiated) { () -> UIImage? in
            guard let source = CGImageSourceCreateWithURL(url as CFURL, nil) else { return nil }
            let options: [CFString: Any] = [
                kCGImageSourceCreateThumbnailFromImageAlways: true,
                kCGImageSourceCreateThumbnailWithTransform: true,
                kCGImageSourceShouldCacheImmediately: true,
                kCGImageSourceThumbnailMaxPixelSize: maxPixel,
            ]
            return CGImageSourceCreateThumbnailAtIndex(source, 0, options as CFDictionary).map { UIImage(cgImage: $0) }
        }.value
        if let image {
            cache.setObject(image, forKey: key(photo, maxPixel), cost: Int(image.size.width * image.size.height * 4))
        }
        return image
    }

    private func key(_ photo: Photo, _ maxPixel: Int) -> NSString { "\(photo.file)@\(maxPixel)" as NSString }
}
