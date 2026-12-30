import CariqKit
import SwiftUI

/// One learning round: photo, four answers, immediate feedback, summary.
struct RoundView: View {
    let focus: Focus
    @Environment(AppModel.self) private var app
    @Environment(\.dismiss) private var dismiss
    @State private var questions: [Question] = []
    @State private var index = 0
    @State private var chosen: String?
    @State private var result = RoundResult()
    @State private var isFinished = false
    @State private var levelBefore = 1

    var body: some View {
        Group {
            if isFinished {
                RoundSummary(focus: focus, result: result, levelBefore: levelBefore, again: start, close: { dismiss() })
            } else if questions.indices.contains(index) {
                VStack(spacing: 0) {
                    bar
                    QuestionView(question: questions[index], chosen: chosen, choose: choose, next: next)
                        .id(index)
                }
            }
        }
        .screenBackground()
        .onAppear { if questions.isEmpty { start() } }
        .sensoryFeedback(trigger: chosen) { _, new in
            guard let new, questions.indices.contains(index) else { return nil }
            return new == questions[index].answerID ? .success : .error
        }
    }

    private var bar: some View {
        HStack(spacing: 14) {
            // Stopping an endless round early still counts what was reached.
            Button { if focus == .endless, result.total > 0 { end() } else { dismiss() } } label: {
                Image(systemName: "xmark").font(.headline).foregroundStyle(Theme.secondary).frame(width: 44, height: 44)
            }
            .accessibilityLabel("Runde beenden")
            if focus == .endless {
                HStack(spacing: 6) {
                    ForEach(0..<Economy.endlessLives, id: \.self) { life in
                        Image(systemName: life < lives ? "heart.fill" : "heart").foregroundStyle(life < lives ? Theme.wrong : Theme.tertiary)
                    }
                }
                .accessibilityElement(children: .ignore)
                .accessibilityLabel("Noch \(lives) Fehler erlaubt")
                Spacer()
                Text("\(result.correct) richtig").font(.subheadline.weight(.semibold)).monospacedDigit()
                    .foregroundStyle(Theme.secondary)
            } else {
                ProgressTrack(fraction: Double(index + (chosen == nil ? 0 : 1)) / Double(questions.count))
                Text("\(index + 1)/\(questions.count)").font(.subheadline.weight(.semibold)).monospacedDigit()
                    .foregroundStyle(Theme.secondary)
            }
        }
        .padding(.leading, 8)
        .padding(.trailing, Theme.margin)
    }

    private var lives: Int { max(0, Economy.endlessLives - (result.total - result.correct)) }

    private func start() {
        levelBefore = app.progress.level.number
        questions = app.makeRound(focus)
        index = 0
        chosen = nil
        result = RoundResult()
        isFinished = false
        if questions.isEmpty { dismiss() }
    }

    private func choose(_ optionID: String) {
        guard chosen == nil else { return }
        _ = app.answer(questions[index], optionID: optionID, result: &result)
        withAnimation(.snappy) { chosen = optionID }
    }

    private func next() {
        if focus == .endless {
            if lives == 0 { return end() }
            if index + 1 == questions.count { questions += app.makeEndlessBatch(questions.count / RoundBuilder.length) }
        }
        if index + 1 < questions.count {
            chosen = nil
            withAnimation(.snappy) { index += 1 }
        } else {
            end()
        }
    }

    private func end() {
        app.finish(focus, result: &result)
        withAnimation(.smooth) { isFinished = true }
    }
}

private struct QuestionView: View {
    let question: Question
    let chosen: String?
    let choose: (String) -> Void
    let next: () -> Void
    @Environment(AppModel.self) private var app

    var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            if case .compare(let metric) = question.kind { duel(metric) } else { choices }
            feedback
        }
        .padding(.horizontal, Theme.margin)
        .padding(.vertical, 12)
        .onDisappear { app.sounds.stop() }
    }

    /// Two cars, each one a button.
    private func duel(_ metric: Question.Metric) -> some View {
        VStack(alignment: .leading, spacing: Theme.gap) {
            Text(question.prompt).font(.cardTitle).foregroundStyle(Theme.text)
            ForEach(question.options) { option in
                let isAnswer = option.id == question.answerID
                Button { choose(option.id) } label: {
                    PhotoView(photo: option.photo)
                        .photoScrim()
                        .overlay(alignment: .bottomLeading) {
                            HStack(alignment: .lastTextBaseline) {
                                VStack(alignment: .leading, spacing: 2) {
                                    Text(option.title).font(.headline).foregroundStyle(.white)
                                    if let subtitle = option.subtitle {
                                        Text(subtitle).font(.subheadline).foregroundStyle(.white.opacity(0.85))
                                    }
                                }
                                Spacer()
                                if chosen != nil, let variant = option.variant {
                                    Text(metric.text(for: variant)).font(.cardTitle).monospacedDigit()
                                        .foregroundStyle(isAnswer ? Theme.correct : .white)
                                }
                            }
                            .multilineTextAlignment(.leading)
                            .padding(16)
                        }
                        .overlay(alignment: .topTrailing) {
                            if chosen != nil, isAnswer || option.id == chosen {
                                Image(systemName: isAnswer ? "checkmark.circle.fill" : "xmark.circle.fill").font(.title)
                                    .foregroundStyle(.white, isAnswer ? Theme.correct : Theme.wrong).padding(12)
                            }
                        }
                        .clipShape(RoundedRectangle(cornerRadius: 22, style: .continuous))
                        .overlay {
                            if chosen != nil, isAnswer || option.id == chosen {
                                RoundedRectangle(cornerRadius: 22, style: .continuous)
                                    .strokeBorder(isAnswer ? Theme.correct : Theme.wrong, lineWidth: 2)
                            }
                        }
                        .frame(maxHeight: 250)
                }
                .buttonStyle(PressableStyle())
                .disabled(chosen != nil)
                .accessibilityElement(children: .ignore)
                .accessibilityAddTraits(.isButton)
                .accessibilityLabel([option.title, option.subtitle, chosen == nil ? nil : option.variant.map(metric.text)]
                    .compactMap { $0 }.joined(separator: ", "))
                .accessibilityIdentifier(isAnswer ? "option-right" : "option-wrong")
            }
            Spacer(minLength: 0)
        }
    }

    private var choices: some View {
        VStack(alignment: .leading, spacing: 16) {
            media
                // One fixed shape before and after answering, so nothing jumps and the car stays whole.
                .aspectRatio(3 / 2, contentMode: .fit)
                .layoutPriority(1)
                .clipShape(RoundedRectangle(cornerRadius: 22, style: .continuous))

            VStack(alignment: .leading, spacing: 4) {
                if let context = question.context { Text(context).font(.subheadline).foregroundStyle(Theme.secondary) }
                Text(question.prompt).font(.cardTitle).foregroundStyle(Theme.text)
            }

            ScrollViewReader { proxy in
                ScrollView {
                    VStack(spacing: 8) { ForEach(question.options) { option in answer(option) } }
                }
                .scrollBounceBehavior(.basedOnSize)
                // The explanation takes space from below; on small screens keep the right answer in sight.
                .onChange(of: chosen) { withAnimation(.snappy) { proxy.scrollTo(question.answerID, anchor: .bottom) } }
            }
        }
    }

    @ViewBuilder private var media: some View {
        switch question.kind {
        case .specs(let variant) where chosen == nil:
            SpecSheet(variant: variant)
        case .sound(let sound) where chosen == nil:
            SoundPanel(sound: sound)
        default:
            // After a close-up, a sheet or a recording the whole car appears.
            let photo = (chosen == nil ? nil : question.wholePhoto) ?? question.photo
            PhotoView(photo: photo)
                .accessibilityElement()
                .accessibilityLabel(photo.view.spokenName)
                .overlay(alignment: .bottomTrailing) {
                    if case .sound(let sound) = question.kind { SoundButton(sound: sound, size: 56).padding(12) }
                }
        }
    }

    private func answer(_ option: Question.Option) -> some View {
        let isAnswer = option.id == question.answerID
        let state: Color? = chosen == nil ? nil : isAnswer ? Theme.correct : option.id == chosen ? Theme.wrong : nil
        return Button { choose(option.id) } label: {
            HStack {
                VStack(alignment: .leading, spacing: 2) {
                    Text(question.title(of: option)).font(.body.weight(.semibold)).foregroundStyle(Theme.text)
                    if chosen != nil, let power = option.variant?.powertrain.powerPS {
                        Text("\(power.grouped) PS").font(.footnote).monospacedDigit().foregroundStyle(Theme.secondary)
                    } else if let subtitle = option.subtitle {
                        Text(subtitle).font(.footnote).monospacedDigit().foregroundStyle(Theme.secondary)
                    }
                }
                Spacer()
                if let state { Image(systemName: isAnswer ? "checkmark" : "xmark").font(.headline).foregroundStyle(state) }
            }
            .multilineTextAlignment(.leading)
            .padding(.horizontal, 16)
            .frame(maxWidth: .infinity, minHeight: 52)
            .background(state?.opacity(0.16) ?? Theme.surface, in: RoundedRectangle(cornerRadius: 16, style: .continuous))
            .overlay { RoundedRectangle(cornerRadius: 16, style: .continuous).strokeBorder(state ?? .clear, lineWidth: 1.5) }
            .opacity(chosen != nil && state == nil ? 0.5 : 1)
        }
        .buttonStyle(PressableStyle())
        .disabled(chosen != nil)
        .accessibilityIdentifier(isAnswer ? "option-right" : "option-wrong")
    }

    @ViewBuilder private var feedback: some View {
        if let chosen {
            VStack(alignment: .leading, spacing: 12) {
                let correct = chosen == question.answerID
                Text(question.verdict(correct: correct))
                    .font(.subheadline.weight(.semibold))
                    .foregroundStyle(correct ? Theme.correct : Theme.text)
                if let text = question.explanation(correct: correct) {
                    Text(text).font(.subheadline).foregroundStyle(Theme.secondary)
                }
                Button("Weiter", action: next).buttonStyle(PrimaryButtonStyle()).accessibilityIdentifier("next")
            }
            .transition(.move(edge: .bottom).combined(with: .opacity))
        }
    }
}

private struct SpecSheet: View {
    let variant: EngineVariant

    // No ViewThatFits and no ForEach here: during the transition iOS 26 measures the alternatives on a background thread,
    // and a ForEach closure bound to the main actor then crashes the app.
    var body: some View {
        let sheet = variant.sheet
        ScrollView {
            Grid(alignment: .leading, horizontalSpacing: 16, verticalSpacing: 9) {
                row(0, of: sheet)
                row(2, of: sheet)
                row(4, of: sheet)
                row(6, of: sheet)
            }
            .padding(14)
        }
        // Moves only when large text needs more room than the photo has.
        .scrollBounceBehavior(.basedOnSize)
        .defaultScrollAnchor(.center, for: .alignment)
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .background(Theme.surface)
    }

    @ViewBuilder private func row(_ index: Int, of sheet: [(name: String, value: String)]) -> some View {
        if index < sheet.count {
            GridRow {
                figure(sheet[index].name, sheet[index].value)
                if index + 1 < sheet.count { figure(sheet[index + 1].name, sheet[index + 1].value) }
            }
        }
    }

    private func figure(_ name: String, _ value: String) -> some View {
        VStack(alignment: .leading, spacing: 1) {
            Text(name).font(.footnote).foregroundStyle(Theme.secondary)
            Text(value).font(.headline).monospacedDigit().foregroundStyle(Theme.text).lineLimit(1).minimumScaleFactor(0.6)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .accessibilityElement(children: .combine)
    }
}

private struct SoundPanel: View {
    let sound: Sound

    var body: some View {
        VStack(spacing: 14) {
            SoundButton(sound: sound, size: 88)
            Text("Antippen und zuhören").font(.subheadline).foregroundStyle(Theme.secondary)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .background(Theme.surface)
    }
}

private struct RoundSummary: View {
    let focus: Focus
    let result: RoundResult
    let levelBefore: Int
    let again: () -> Void
    let close: () -> Void
    @Environment(AppModel.self) private var app

    var body: some View {
        let unlocked = result.unlocked.compactMap(app.catalog.vehicle)
        ScrollView {
            VStack(spacing: 28) {
                LevelGauge(level: app.progress.level, size: 168).padding(.top, 36)
                VStack(spacing: 8) {
                    Text(focus == .endless ? "\(result.correct) richtig" : "\(result.correct) von \(result.total) richtig").font(.screenTitle).foregroundStyle(Theme.text)
                    if let pay = result.jobPay {
                        Text(pay > 0 ? "Auftrag erledigt. Der Kunde zahlt \(pay.grouped) Credits."
                             : "Zu viele Fehler, der Kunde zahlt nicht. Der nächste wartet schon.")
                            .foregroundStyle(pay > 0 ? Theme.accent : Theme.secondary)
                    }
                    if let record = result.endlessRecord {
                        Text(result.isNewRecord ? "Das ist dein neuer Rekord." : "Dein Rekord liegt bei \(record).")
                            .foregroundStyle(result.isNewRecord ? Theme.accent : Theme.secondary)
                    }
                    if app.progress.level.number > levelBefore {
                        Text(app.progress.level.title > Level.title(at: levelBefore)
                             ? "Level \(app.progress.level.number), neuer Titel: \(app.progress.level.titleName)"
                             : "Du bist jetzt Level \(app.progress.level.number).")
                            .foregroundStyle(Theme.accent)
                    } else if result.isPerfect, focus != .endless {
                        Text("Fehlerfrei. Dafür gibt es \(Economy.perfectRoundXP) XP extra.").foregroundStyle(Theme.accent)
                    } else if result.jobPay == nil, focus != .endless {
                        Text("Was falsch war, kommt bald wieder dran.").foregroundStyle(Theme.secondary)
                    }
                }
                .multilineTextAlignment(.center)

                HStack(spacing: Theme.gap) {
                    VStack(alignment: .leading, spacing: 4) {
                        Text("+\(result.xp)").font(.figure).foregroundStyle(Theme.text)
                        Text("XP").font(.subheadline).foregroundStyle(Theme.secondary)
                    }
                    .card()
                    VStack(alignment: .leading, spacing: 4) {
                        Text("+\(result.credits)").font(.figure).foregroundStyle(Theme.text)
                        Text("Credits").font(.subheadline).foregroundStyle(Theme.secondary)
                    }
                    .card()
                }

                if !result.achievements.isEmpty {
                    VStack(alignment: .leading, spacing: Theme.gap) {
                        SectionHeader(title: result.achievements.count == 1 ? "Neuer Erfolg" : "Neue Erfolge")
                        VStack(spacing: 16) { ForEach(result.achievements) { AchievementRow(item: $0, value: $0.goal) } }.card()
                    }
                }

                if !unlocked.isEmpty {
                    VStack(alignment: .leading, spacing: Theme.gap) {
                        SectionHeader(title: "Neu in der Garage")
                        ForEach(unlocked) { VehicleTile(vehicle: $0) }
                    }
                }
            }
            .padding(.horizontal, Theme.margin)
            .padding(.bottom, 24)
        }
        .safeAreaInset(edge: .bottom) {
            VStack(spacing: 4) {
                // A job is done once; the next one is chosen in the workshop.
                if result.jobPay != nil {
                    Button("Zurück zur Werkstatt", action: close).buttonStyle(PrimaryButtonStyle()).accessibilityIdentifier("finishJob")
                } else {
                    Button("Noch eine Runde", action: again).buttonStyle(PrimaryButtonStyle())
                    Button("Fertig", action: close).font(.headline).foregroundStyle(Theme.secondary)
                        .frame(maxWidth: .infinity, minHeight: 48).accessibilityIdentifier("finishRound")
                }
            }
            .padding(.horizontal, Theme.margin)
            .padding(.top, 12)
            .background(Theme.background)
        }
    }
}
