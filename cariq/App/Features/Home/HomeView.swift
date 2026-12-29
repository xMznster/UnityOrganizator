import CariqKit
import SwiftUI

struct HomeView: View {
    let openGarage: () -> Void
    @Environment(AppModel.self) private var app

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: Theme.sectionGap) {
                    StatusHeader()
                    ContinueCard()
                    DailyRewardCard()
                    ChallengeSection()
                    RecommendationShelf()
                    UnlockedShelf(openGarage: openGarage)
                    WeekSection()
                    OverviewSection()
                }
                .padding(.horizontal, Theme.margin)
                .padding(.top, 8)
                .padding(.bottom, 32)
            }
            .screenBackground()
            // Without a navigation bar the photos would scroll underneath the clock.
            .overlay(alignment: .top) {
                Color.clear.frame(height: 0).background(Theme.background, ignoresSafeAreaEdges: .top)
            }
            .toolbarVisibility(.hidden, for: .navigationBar)
            .navigationDestination(for: Vehicle.self) { VehicleDetailView(vehicle: $0) }
        }
    }
}

// MARK: - Level, streak, credits

private struct StatusHeader: View {
    @Environment(AppModel.self) private var app

    var body: some View {
        let level = app.progress.level
        let streak = app.progress.currentStreak(on: app.today)
        HStack(spacing: 20) {
            LevelGauge(level: level)
            VStack(alignment: .leading, spacing: 10) {
                Text("CARIQ").font(.screenTitle).foregroundStyle(Theme.text).accessibilityAddTraits(.isHeader)
                Text("Noch \((level.xpForNext - level.xpIntoLevel).grouped) XP bis Level \(level.number + 1)")
                    .font(.subheadline).foregroundStyle(Theme.secondary)
                HStack(spacing: 16) {
                    HStack(spacing: 4) {
                        Image(systemName: "flame.fill").imageScale(.small)
                            .foregroundStyle(streak > 0 ? Theme.accent : Theme.tertiary)
                        Text(streak == 1 ? "1 Tag" : "\(streak) Tage").monospacedDigit()
                    }
                    .accessibilityElement(children: .ignore)
                    .accessibilityLabel("Lernserie \(streak) Tage")
                    CreditsLabel(amount: app.progress.credits)
                }
                .font(.subheadline.weight(.semibold))
                .foregroundStyle(Theme.text)
            }
            Spacer(minLength: 0)
        }
        .animation(.smooth, value: app.progress.credits)
    }
}

// MARK: - Continue learning

private struct ContinueCard: View {
    @Environment(AppModel.self) private var app
    @Environment(\.startRound) private var startRound

    var body: some View {
        let focus = app.planner.next(for: app.progress, on: app.today)
        let cover = app.planner.cover(for: focus, player: app.progress, on: app.today)
        VStack(alignment: .leading, spacing: 14) {
            Spacer(minLength: 150)
            VStack(alignment: .leading, spacing: 4) {
                Text(focus.title(in: app.catalog)).font(.screenTitle).foregroundStyle(.white)
                Text(focus.isTopic ? "\(RoundBuilder.length) Fragen, eigene Trefferquote" : "\(RoundBuilder.length) Fotos: Welches Auto ist das?")
                    .font(.subheadline).foregroundStyle(.white.opacity(0.85))
            }
            Button(app.progress.answered == 0 ? "Erste Runde starten" : "Weiterlernen") { startRound(focus) }
                .buttonStyle(PrimaryButtonStyle())
                .accessibilityIdentifier("continueLearning")
        }
        .padding(18)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background { PhotoView(photo: cover?.heroPhoto).photoScrim() }
        .clipShape(RoundedRectangle(cornerRadius: 24, style: .continuous))
    }
}

// MARK: - Daily reward

private struct DailyRewardCard: View {
    @Environment(AppModel.self) private var app

    var body: some View {
        let reward = app.progress.dailyReward(on: app.today)
        VStack(alignment: .leading, spacing: 14) {
            HStack {
                VStack(alignment: .leading, spacing: 2) {
                    Text("Tagesbonus").font(.sectionTitle).foregroundStyle(Theme.text)
                    Text(reward.isClaimed ? "Morgen gibt es den nächsten." : "Tag \(reward.step + 1) von 7")
                        .font(.subheadline).foregroundStyle(Theme.secondary)
                }
                Spacer()
                if reward.isClaimed {
                    Label("Abgeholt", systemImage: "checkmark").font(.subheadline.weight(.semibold))
                        .foregroundStyle(Theme.correct)
                } else {
                    Button { app.claimDailyReward() } label: { Text("\(reward.credits) Credits abholen") }
                        .buttonStyle(PrimaryButtonStyle(fullWidth: false))
                        .font(.subheadline)
                        .accessibilityIdentifier("claimDailyReward")
                }
            }
            HStack(spacing: 6) {
                ForEach(0..<Economy.dailyRewards.count, id: \.self) { step in
                    let done = step < reward.step || (step == reward.step && reward.isClaimed)
                    VStack(spacing: 6) {
                        Capsule().fill(done ? Theme.accent : Theme.line).frame(height: 5)
                        Text("\(Economy.dailyRewards[step])").font(.caption2).monospacedDigit()
                            .foregroundStyle(step == reward.step ? Theme.text : Theme.tertiary)
                    }
                }
            }
            .accessibilityHidden(true)
        }
        .card()
        .sensoryFeedback(.success, trigger: app.progress.lastRewardDay)
    }
}

// MARK: - Challenges

private struct ChallengeSection: View {
    @Environment(AppModel.self) private var app
    @Environment(\.startRound) private var startRound

    var body: some View {
        let stats = app.todayStats
        let challenges = app.challenges
        VStack(alignment: .leading, spacing: Theme.gap) {
            SectionHeader(title: "Heute", detail: "\(stats.claimedChallenges.count) von \(challenges.count)")
            VStack(spacing: 0) {
                ForEach(challenges) { challenge in
                    row(challenge, stats: stats)
                    if challenge.id != challenges.last?.id { Divider().overlay(Theme.line).padding(.leading, 40) }
                }
            }
            .card(padding: 0)
        }
    }

    private func row(_ challenge: DailyChallenge, stats: DayStats) -> some View {
        let value = challenge.progress(in: stats)
        let claimed = stats.claimedChallenges.contains(challenge.id)
        return HStack(spacing: 14) {
            Image(systemName: claimed ? "checkmark" : challenge.symbol)
                .foregroundStyle(claimed ? Theme.correct : Theme.accent).frame(width: 24)
            VStack(alignment: .leading, spacing: 6) {
                Text(challenge.title(in: app.catalog)).font(.body.weight(.medium))
                    .foregroundStyle(claimed ? Theme.secondary : Theme.text)
                if claimed || challenge.goal == 1 {
                    Text("+\(challenge.xp) XP, +\(challenge.credits) Credits").font(.footnote).foregroundStyle(Theme.tertiary)
                } else {
                    HStack(spacing: 10) {
                        ProgressTrack(fraction: Double(value) / Double(challenge.goal))
                        Text("\(value)/\(challenge.goal)").font(.footnote).monospacedDigit().foregroundStyle(Theme.secondary)
                    }
                }
            }
            Spacer(minLength: 0)
            if !claimed {
                if value >= challenge.goal {
                    Button("Abholen") { app.claim(challenge) }.buttonStyle(PrimaryButtonStyle(fullWidth: false))
                } else {
                    Button { startRound(challenge.focus) } label: {
                        Image(systemName: "play.fill").foregroundStyle(Theme.text)
                            .frame(width: 44, height: 44).background(Theme.raised, in: Circle())
                    }
                    .buttonStyle(PressableStyle())
                    .accessibilityLabel("\(challenge.title(in: app.catalog)) starten")
                }
            }
        }
        .padding(16)
    }
}

// MARK: - Shelves

private struct RecommendationShelf: View {
    @Environment(AppModel.self) private var app
    @Environment(\.startRound) private var startRound

    var body: some View {
        let items = app.planner.recommendations(for: app.progress, on: app.today)
        VStack(alignment: .leading, spacing: Theme.gap) {
            SectionHeader(title: "Empfohlen")
            Shelf {
                ForEach(items) { item in
                    Button { startRound(item.focus) } label: {
                        PhotoView(photo: item.cover.heroPhoto, maxPixel: 800)
                            .frame(width: 240, height: 168)
                            .photoScrim()
                            .overlay(alignment: .bottomLeading) {
                                VStack(alignment: .leading, spacing: 2) {
                                    Text(item.focus.title(in: app.catalog)).font(.cardTitle).foregroundStyle(.white)
                                    Text(item.reason.text).font(.footnote).foregroundStyle(.white.opacity(0.85))
                                }
                                .padding(14)
                            }
                            .clipShape(RoundedRectangle(cornerRadius: Theme.radius, style: .continuous))
                    }
                    .buttonStyle(PressableStyle())
                }
            }
        }
    }
}

private struct UnlockedShelf: View {
    let openGarage: () -> Void
    @Environment(AppModel.self) private var app

    var body: some View {
        let cars = app.unlockedVehicles
        VStack(alignment: .leading, spacing: Theme.gap) {
            HStack(alignment: .firstTextBaseline) {
                SectionHeader(title: "Neu in der Garage")
                if !cars.isEmpty {
                    Button("Alle ansehen", action: openGarage).font(.subheadline)
                }
            }
            if cars.isEmpty {
                Text("Erkenne ein Auto mehrmals richtig, dann steht es in deiner Garage.")
                    .font(.subheadline).foregroundStyle(Theme.secondary).card()
            } else {
                Shelf {
                    ForEach(cars.prefix(8)) { car in
                        NavigationLink(value: car) { VehicleTile(vehicle: car).frame(width: 200) }
                            .buttonStyle(PressableStyle())
                    }
                }
            }
        }
    }
}

/// Horizontal row that bleeds to the screen edges.
private struct Shelf<Content: View>: View {
    @ViewBuilder let content: Content
    var body: some View {
        ScrollView(.horizontal) {
            LazyHStack(spacing: Theme.gap) { content }.scrollTargetLayout()
        }
        .scrollIndicators(.hidden)
        .scrollTargetBehavior(.viewAligned)
        .contentMargins(.horizontal, Theme.margin, for: .scrollContent)
        .padding(.horizontal, -Theme.margin)
    }
}

// MARK: - Week

private struct WeekSection: View {
    @Environment(AppModel.self) private var app
    private let names = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"]

    var body: some View {
        let week = app.progress.week(of: app.today)
        let peak = max(week.xpPerDay.max() ?? 0, 1)
        VStack(alignment: .leading, spacing: Theme.gap) {
            SectionHeader(title: "Diese Woche", detail: "\(week.total.grouped) XP")
            VStack(alignment: .leading, spacing: 14) {
                HStack(alignment: .bottom, spacing: 10) {
                    ForEach(0..<7, id: \.self) { i in
                        VStack(spacing: 8) {
                            RoundedRectangle(cornerRadius: 4, style: .continuous)
                                .fill(i == app.today.weekday ? Theme.accent : Theme.tertiary.opacity(week.xpPerDay[i] > 0 ? 1 : 0.35))
                                .frame(height: max(4, 72 * CGFloat(week.xpPerDay[i]) / CGFloat(peak)))
                            Text(names[i]).font(.caption)
                                .foregroundStyle(i == app.today.weekday ? Theme.text : Theme.tertiary)
                        }
                        .frame(maxWidth: .infinity)
                        .accessibilityElement(children: .ignore)
                        .accessibilityLabel("\(names[i]): \(week.xpPerDay[i]) XP")
                    }
                }
                .frame(height: 100, alignment: .bottom)
                Text(week.weeks == 1
                     ? "Ab der zweiten Woche siehst du hier deinen Platz unter deinen eigenen Wochen."
                     : "Platz \(week.rank) von \(week.weeks) deiner Wochen")
                    .font(.subheadline).foregroundStyle(Theme.secondary)
            }
            .card()
        }
    }
}

// MARK: - Overview

private struct OverviewSection: View {
    @Environment(AppModel.self) private var app

    var body: some View {
        let known = app.progress.mastery.values.filter { $0.correct > 0 }.count
        let mastered = app.progress.mastery.values.filter(\.isMastered).count
        let total = app.catalog.vehicles.count
        VStack(alignment: .leading, spacing: Theme.gap) {
            SectionHeader(title: "Dein Stand")
            VStack(spacing: 16) {
                line("Autos erkannt", known, of: total)
                line("Sicher gemerkt", mastered, of: total)
                line("In der Garage", app.progress.unlocked.count, of: total)
            }
            .card()
        }
    }

    private func line(_ title: String, _ value: Int, of total: Int) -> some View {
        VStack(spacing: 8) {
            HStack {
                Text(title).foregroundStyle(Theme.text)
                Spacer()
                Text("\(value) von \(total)").foregroundStyle(Theme.secondary).monospacedDigit()
            }
            .font(.subheadline)
            ProgressTrack(fraction: Double(value) / Double(max(1, total)))
        }
        .accessibilityElement(children: .combine)
    }
}
