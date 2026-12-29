import CariqKit
import SwiftUI

/// All technical lessons by category.
struct LessonListView: View {
    @Environment(AppModel.self) private var app

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 28) {
                ForEach(Lesson.Category.allCases, id: \.self) { category in
                    let lessons = app.catalog.lessons.filter { $0.category == category }
                    if !lessons.isEmpty {
                        VStack(alignment: .leading, spacing: Theme.gap) {
                            SectionHeader(title: category.title)
                            LazyVGrid(columns: [GridItem(.adaptive(minimum: 150), spacing: Theme.gap)], spacing: Theme.gap) {
                                ForEach(lessons) { lesson in
                                    NavigationLink(value: lesson) { LessonTile(lesson: lesson) }.buttonStyle(PressableStyle())
                                }
                            }
                        }
                    }
                }
            }
            .padding(.horizontal, Theme.margin)
            .padding(.vertical, 12)
        }
        .screenBackground()
        .navigationTitle("Technik")
        .navigationBarTitleDisplayMode(.inline)
    }
}

struct LessonTile: View {
    let lesson: Lesson
    @Environment(AppModel.self) private var app

    var body: some View {
        let known = lesson.known(by: app.progress)
        PhotoView(photo: lesson.photo, maxPixel: 700)
            .aspectRatio(1.35, contentMode: .fit)
            .photoScrim()
            .overlay(alignment: .bottomLeading) {
                VStack(alignment: .leading, spacing: 8) {
                    Text(lesson.title).font(.subheadline.weight(.semibold)).foregroundStyle(.white).lineLimit(2)
                        .multilineTextAlignment(.leading)
                    if known > 0, known < lesson.questions.count {
                        ProgressTrack(fraction: Double(known) / Double(lesson.questions.count))
                    }
                }
                .padding(12)
            }
            .overlay(alignment: .topTrailing) {
                if known == lesson.questions.count {
                    Image(systemName: "checkmark.circle.fill").font(.title3).foregroundStyle(.white, Theme.correct).padding(10)
                }
            }
            .clipShape(RoundedRectangle(cornerRadius: Theme.radius, style: .continuous))
            .accessibilityElement(children: .ignore)
            .accessibilityLabel("\(lesson.title), \(known) von \(lesson.questions.count) Fragen gewusst")
    }
}

struct LessonView: View {
    let lesson: Lesson
    @Environment(AppModel.self) private var app
    @Environment(\.startRound) private var startRound

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 24) {
                VStack(alignment: .leading, spacing: 8) {
                    PhotoView(photo: lesson.photo).aspectRatio(4 / 3, contentMode: .fit)
                    Link(destination: lesson.photo.pageURL) {
                        Text("Foto: \(lesson.photo.author), \(lesson.photo.license)").multilineTextAlignment(.leading)
                    }
                    .font(.caption).foregroundStyle(Theme.tertiary).padding(.horizontal, Theme.margin)
                }
                VStack(alignment: .leading, spacing: 24) {
                    VStack(alignment: .leading, spacing: 8) {
                        Text(lesson.title).font(.screenTitle).foregroundStyle(Theme.text)
                        Text(lesson.summary).font(.title3).foregroundStyle(Theme.secondary)
                    }
                    ForEach(lesson.sections, id: \.heading) { section in
                        VStack(alignment: .leading, spacing: 6) {
                            Text(section.heading).font(.sectionTitle).foregroundStyle(Theme.text).accessibilityAddTraits(.isHeader)
                            Text(section.text).font(.body).lineSpacing(3).foregroundStyle(Theme.secondary)
                        }
                    }
                    VStack(alignment: .leading, spacing: 6) {
                        Text("Zum Nachlesen").foregroundStyle(Theme.tertiary)
                        ForEach(lesson.sources, id: \.self) { source in
                            Link("\(source.title), abgerufen am \(source.retrieved)", destination: source.url)
                        }
                    }
                    .font(.footnote)
                }
                .padding(.horizontal, Theme.margin)
            }
            .padding(.bottom, 24)
        }
        .safeAreaInset(edge: .bottom) {
            let known = lesson.known(by: app.progress)
            Button(known == lesson.questions.count ? "Noch einmal abfragen" : "\(lesson.questions.count) Fragen beantworten") {
                startRound(.lesson(lesson.id))
            }
            .buttonStyle(PrimaryButtonStyle())
            .accessibilityIdentifier("startLesson")
            .padding(.horizontal, Theme.margin)
            .padding(.vertical, 12)
            .background(Theme.background)
        }
        .screenBackground()
        .navigationTitle(lesson.title)
        .navigationBarTitleDisplayMode(.inline)
    }
}
