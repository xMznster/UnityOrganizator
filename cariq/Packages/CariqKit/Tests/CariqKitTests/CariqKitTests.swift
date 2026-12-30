import Foundation
import Testing
@testable import CariqKit

private func makeCatalog(perMaker: Int = 4, rarity: Rarity = .common) throws -> Catalog {
    let url = URL(string: "https://example.org")!
    let makers = ["a", "b", "c", "d", "e"].map {
        Manufacturer(id: $0, name: $0.uppercased(), country: "DE", founded: 1900, logo: nil, sources: [])
    }
    let models = makers.map { VehicleModel(id: "\($0.id)-m", manufacturerID: $0.id, name: "M") }
    let generations = models.flatMap { model in
        (1...perMaker).map { n in
            Generation(id: "\(model.id)-\(n)", modelID: model.id, code: "G\(n)", productionStart: 1990 + n,
                       productionEnd: nil, faceliftYear: nil, bodyStyles: [.sedan], segment: .midsize, rarity: rarity,
                       photos: [Photo(file: "x.webp", view: .front, author: "", license: "CC0", pageURL: url)],
                       sources: [], verification: .unverified)
        }
    }
    return try Catalog(file: CatalogFile(schema: 1, version: "t", manufacturers: makers, models: models,
                                         generations: generations, engines: [], powertrains: []))
}

private let today = Day(number: 20_000)
private let now = Date(timeIntervalSince1970: 20_000 * 86_400)

/// Plays a round and answers everything right except the given question indices.
private func play(_ player: inout PlayerProgress, _ catalog: Catalog, _ focus: Focus = .mixed, on day: Day = today,
                  wrong: Set<Int> = []) -> RoundResult {
    var rng = SeededGenerator(seed: 1)
    var result = RoundResult()
    for q in RoundBuilder(catalog: catalog).build(focus, progress: player, day: day, using: &rng) {
        let option = wrong.contains(q.id) ? q.options.first { $0.id != q.answerID }!.id : q.answerID
        _ = player.answer(q, optionID: option, on: day, at: now, result: &result)
    }
    player.finishRound(focus, on: day, result: &result)
    return result
}

@Suite struct DayTests {
    @Test func knownDates() {
        var cal = Calendar(identifier: .gregorian)
        cal.timeZone = TimeZone(identifier: "Europe/Berlin")!
        // 1970-01-01 00:30 in Berlin is still 1969 in UTC; the local day counts.
        #expect(Day(Date(timeIntervalSince1970: -1800), calendar: cal).number == 0)
        #expect(Day(number: 0).weekday == 3)
        #expect(Day(number: 4).weekday == 0)
        #expect(Day(number: -3).weekday == 0)
        #expect(Day(number: 6).startOfWeek.number == 4)
    }

    @Test func daylightSavingDoesNotSkipDays() {
        var cal = Calendar(identifier: .gregorian)
        cal.timeZone = TimeZone(identifier: "Europe/Berlin")!
        let start = cal.date(from: DateComponents(year: 2026, month: 3, day: 27, hour: 12))!
        let numbers = (0..<5).map { Day(cal.date(byAdding: .day, value: $0, to: start)!, calendar: cal).number }
        #expect(numbers == Array(numbers[0]..<numbers[0] + 5))
    }
}

@Suite struct ProgressTests {
    @Test func levelCurve() {
        #expect(Level(xp: 0).number == 1)
        #expect(Level(xp: 99).number == 1)
        #expect(Level(xp: 100).number == 2)
        #expect(Level(xp: 249).number == 2)
        #expect(Level(xp: 250).number == 3)
        #expect(Level(xp: 260).xpIntoLevel == 10)
    }

    @Test func streakGrowsBreaksAndIgnoresSameDay() throws {
        let catalog = try makeCatalog()
        var p = PlayerProgress()
        _ = play(&p, catalog)
        _ = play(&p, catalog)
        #expect(p.streak == 1)
        _ = play(&p, catalog, on: today + 1)
        #expect(p.streak == 2)
        #expect(p.currentStreak(on: today + 2) == 2)
        #expect(p.currentStreak(on: today + 3) == 0)
        _ = play(&p, catalog, on: today + 5)
        #expect(p.streak == 1)
        #expect(p.bestStreak == 2)
    }

    @Test func dailyRewardCycle() {
        var p = PlayerProgress()
        for i in 0..<8 {
            let first = p.claimDailyReward(on: today + i)
            let second = p.claimDailyReward(on: today + i)
            #expect(first == Economy.dailyRewards[i % 7])
            #expect(second == nil)
        }
        #expect(p.dailyReward(on: today + 20).step == 0)
        let past = p.claimDailyReward(on: today)
        #expect(past == nil, "turning the clock back must not pay again")
    }

    @Test func roundPaysExactlyWhatItReports() throws {
        let catalog = try makeCatalog()
        var p = PlayerProgress()
        let r = play(&p, catalog, wrong: [0, 3])
        #expect(r.correct == 6 && r.total == 8 && !r.isPerfect)
        #expect(p.xp == r.xp && p.credits == r.credits)
        #expect(p.days[today]?.xp == r.xp)
        let before = p.xp
        let perfect = play(&p, catalog)
        #expect(perfect.isPerfect)
        #expect(p.xp - before == perfect.xp)
        #expect(p.days[today]?.perfectRounds == 1)
    }

    @Test func challengesPayOnce() throws {
        let catalog = try makeCatalog()
        var p = PlayerProgress()
        let challenges = DailyChallenge.forDay(today, catalog: catalog)
        #expect(challenges == DailyChallenge.forDay(today, catalog: catalog))
        #expect(challenges.count == 3)
        let perfect = challenges.first { $0.kind == .perfectRound }!
        let early = p.claim(perfect, on: today)
        _ = play(&p, catalog)
        let xp = p.xp
        let first = p.claim(perfect, on: today)
        let second = p.claim(perfect, on: today)
        #expect(!early && first && !second)
        #expect(p.xp == xp + perfect.xp)
    }

    @Test func manufacturerChallengeCountsOnlyItsBrand() throws {
        let catalog = try makeCatalog()
        var p = PlayerProgress()
        let c = DailyChallenge(id: "maker", kind: .manufacturerRound("a"), goal: 1, xp: 1, credits: 1)
        _ = play(&p, catalog, .manufacturer("b"))
        #expect(c.progress(in: p.days[today]!) == 0)
        _ = play(&p, catalog, .manufacturer("a"))
        #expect(c.progress(in: p.days[today]!) == 1)
    }

    @Test func weekRank() {
        var p = PlayerProgress()
        func set(_ day: Day, _ xp: Int) { var s = DayStats(); s.xp = xp; p.days[day] = s }
        set(today, 50); set(today + -7, 80); set(today + -14, 20)
        let w = p.week(of: today)
        #expect(w.total == 50 && w.rank == 2 && w.weeks == 3)
    }

    @Test func survivesCoding() throws {
        var p = PlayerProgress()
        _ = play(&p, try makeCatalog())
        #expect(try JSONDecoder().decode(PlayerProgress.self, from: JSONEncoder().encode(p)) == p)
    }
}

@Suite struct LearningTests {
    @Test func spacedRepetition() {
        var m = Mastery(due: today)
        m.record(correct: true, on: today)
        #expect(m.box == 1 && m.due == today + 1)
        m.record(correct: true, on: today)
        #expect(m.box == 1, "cramming on one day must not raise the box")
        m.record(correct: true, on: today + 1)
        #expect(m.box == 2 && m.due == today + 4)
        m.record(correct: false, on: today + 4)
        #expect(m.box == 0 && m.due == today + 4)
    }

    @Test func unlockNeedsRepeatedRecognition() throws {
        let catalog = try makeCatalog(perMaker: 2, rarity: .rare)
        var p = PlayerProgress()
        let r = play(&p, catalog, .manufacturer("a"))
        // Eight questions over two cars: each is recognised four times, three are enough.
        #expect(r.unlocked.count == 2)
        #expect(Set(p.unlocked.keys) == Set(r.unlocked))
    }

    @Test func questionsAreWellFormed() throws {
        let catalog = try makeCatalog()
        for seed in 0..<50 {
            var rng = SeededGenerator(seed: UInt64(seed))
            let round = RoundBuilder(catalog: catalog).build(.mixed, progress: PlayerProgress(), day: today, using: &rng)
            #expect(round.count == RoundBuilder.length)
            for q in round {
                #expect(q.options.count == 4)
                #expect(Set(q.options.map(\.title)).count == 4)
                #expect(q.options.filter { $0.id == q.answerID }.count == 1)
            }
        }
    }

    @Test func dueCarsComeFirst() throws {
        let catalog = try makeCatalog()
        var p = PlayerProgress()
        p.mastery["c-m-2"] = Mastery(due: today)
        var later = Mastery(due: today); later.record(correct: true, on: today)
        p.mastery["a-m-1"] = later
        var rng = SeededGenerator(seed: 3)
        let round = RoundBuilder(catalog: catalog).build(.mixed, progress: p, day: today, using: &rng)
        #expect(round.first?.vehicle!.id == "c-m-2")
        #expect(!round.contains { $0.vehicle!.id == "a-m-1" })
    }

    @Test func planner() throws {
        let catalog = try makeCatalog()
        let planner = LearningPlanner(catalog: catalog)
        var p = PlayerProgress()
        #expect(planner.next(for: p, on: today) == .mixed)
        #expect(planner.recommendations(for: p, on: today).count == 5)
        _ = play(&p, catalog, .manufacturer("a"), wrong: [0, 1, 2, 3, 4])
        #expect(planner.next(for: p, on: today) == .manufacturer("a"))
        let recs = planner.recommendations(for: p, on: today)
        #expect(recs.contains { if case .weak = $0.reason { $0.focus == .manufacturer("a") } else { false } })
        #expect(Focus(storageKey: Focus.manufacturer("a").storageKey) == .manufacturer("a"))
    }
}

@Suite struct CatalogTests {
    @Test func rejectsBrokenData() throws {
        let good = try makeCatalog()
        #expect(good.vehicles.count == 20)
        let maker = good.manufacturers[0]
        #expect(throws: CatalogError.duplicateID("a")) {
            try Catalog(file: CatalogFile(schema: 1, version: "", manufacturers: [maker, maker], models: [],
                                          generations: [], engines: [], powertrains: []))
        }
        #expect(throws: CatalogError.brokenLink(from: "m", to: "zz")) {
            var generation = good.vehicles[0].generation
            generation.modelID = "m"
            _ = try Catalog(file: CatalogFile(schema: 1, version: "", manufacturers: [maker],
                                              models: [VehicleModel(id: "m", manufacturerID: "zz", name: "")],
                                              generations: [generation], engines: [], powertrains: []))
        }
        #expect(throws: CatalogError.unsupportedSchema(9)) {
            try Catalog(file: CatalogFile(schema: 9, version: "", manufacturers: [], models: [], generations: [],
                                          engines: [], powertrains: []))
        }
    }

    /// The catalogue that ships with the app.
    @Test func shippedCatalogue() throws {
        let catalog = try shipped()
        #expect(catalog.vehicles.count >= 100)
        for vehicle in catalog.vehicles {
            let g = vehicle.generation
            #expect(!g.photos.isEmpty, "\(g.id) has no photo")
            #expect(!g.sources.isEmpty, "\(g.id) has no source")
            #expect(g.productionStart > 1900 && g.productionStart <= (g.productionEnd ?? 9999), "\(g.id)")
            for photo in g.photos {
                #expect(FileManager.default.fileExists(atPath: catalogFolder.appending(path: "photos/\(photo.file)").path), "\(photo.file)")
                #expect(!photo.author.isEmpty && !photo.license.isEmpty, "\(photo.file) lacks a credit")
            }
        }
    }

    @Test func shippedEngines() throws {
        let catalog = try shipped()
        #expect(catalog.powertrains.count > 1000)
        for vehicle in catalog.vehicles {
            let variants = catalog.variants(of: vehicle.id)
            #expect(variants.isEmpty == (vehicle.generation.engineSource == nil), "\(vehicle.id)")
            for v in variants {
                let p = v.powertrain, e = v.engine
                #expect((20...1500).contains(p.powerKW), "\(p.id)")
                #expect(e.manufacturerID == vehicle.manufacturer.id, "\(p.id)")
                #expect((e.displacementCC == nil) == (e.fuel == .electric), "\(p.id)")
                #expect((500...8500).contains(e.displacementCC ?? 1000), "\(p.id)")
                if let start = p.productionStart {
                    #expect(start >= vehicle.generation.productionStart && start <= (p.productionEnd ?? 9999), "\(p.id)")
                }
                if let layout = e.layout { #expect(layout.hasSuffix(String(e.cylinders ?? 0)), "\(p.id)") }
            }
        }
        // Figures known from elsewhere, so a parser change that shifts columns cannot slip through.
        func kW(_ car: String, _ badge: String) -> [Int] {
            catalog.variants(of: car).filter { $0.badge == badge }.map(\.powertrain.powerKW)
        }
        #expect(kW("bmw-3er-e46", "M3") == [252])
        #expect(kW("volkswagen-golf-v", "3.2 R32") == [184])
        #expect(kW("audi-a4-b5", "RS4") == [280])
        #expect(kW("ferrari-f40-f120", "F40") == [352])
        #expect(kW("mercedes-c-klasse-w204", "C 63 AMG") == [336])
        #expect(kW("porsche-carrera-gt-980", "Carrera GT") == [450])
    }
}

private let catalogFolder = URL(filePath: #filePath).deletingLastPathComponent().deletingLastPathComponent()
    .deletingLastPathComponent().deletingLastPathComponent().deletingLastPathComponent().appending(path: "App/Resources/Catalog")

private func shipped() throws -> Catalog {
    try Catalog(data: Data(contentsOf: catalogFolder.appending(path: "catalog.json")))
}

@Suite struct TopicTests {
    /// Every car in the pool must yield a fair question, whatever the dice say.
    @Test func engineQuestionsHaveOneRightAnswer() throws {
        let catalog = try shipped()
        let builder = RoundBuilder(catalog: catalog)
        let pool = builder.pool(for: .engines, progress: PlayerProgress(), day: today)
        #expect(pool.count > 90)
        var kinds: Set<String> = []
        for (n, vehicle) in pool.enumerated() {
            for seed in 0..<12 {
                var rng = SeededGenerator(seed: UInt64(n * 100 + seed))
                guard let q = EngineQuestions(catalog: catalog).question(0, about: vehicle, using: &rng) else {
                    Issue.record("no question about \(vehicle.id)")
                    continue
                }
                #expect(q.options.count == 4 && Set(q.options.map(\.title)).count == 4, "\(vehicle.id) \(q.options)")
                #expect(q.options.contains { $0.id == q.answerID }, "\(vehicle.id)")
                let variants = catalog.variants(of: vehicle.id)
                switch q.kind {
                case .strongest:
                    kinds.insert("strongest")
                    #expect(q.options.first { $0.id == q.answerID }!.variant!.powertrain.powerPS == q.options.map(\.variant!.powertrain.powerPS).max(), "\(vehicle.id)")
                    for option in q.options {
                        #expect(Set(variants.filter { $0.badge == option.title }.map(\.powertrain.powerPS)) == [option.variant!.powertrain.powerPS], "\(vehicle.id)")
                    }
                case .engine(let topic, let variant):
                    kinds.insert("\(topic)")
                    let same = variants.filter { $0.badge == variant.badge }
                    let wrong = Set(q.options.map(\.id)).subtracting([q.answerID])
                    switch topic {
                    case .power:
                        #expect(same.allSatisfy { String($0.powertrain.powerPS) == q.answerID })
                        #expect(vehicle.id != "mclaren-720s", "the name gives the answer away")
                    case .displacement: #expect(same.allSatisfy { String($0.engine.displacementCC!) == q.answerID })
                    case .layout: #expect(same.allSatisfy { $0.engine.layout == q.answerID })
                    case .code: #expect(same.allSatisfy { wrong.isDisjoint(with: $0.engine.codes) })
                    }
                default: Issue.record("unexpected kind")
                }
            }
        }
        #expect(kinds == ["strongest", "power", "displacement", "code", "layout"])
    }

    @Test func faceliftQuestionsMatchThePhoto() throws {
        let catalog = try shipped()
        var answers: [String: Int] = [:]
        for seed in 0..<40 {
            var rng = SeededGenerator(seed: UInt64(seed))
            let round = RoundBuilder(catalog: catalog).build(.facelift, progress: PlayerProgress(), day: today, using: &rng)
            #expect(round.count == RoundBuilder.length)
            for q in round {
                #expect(q.photo.facelift == (q.answerID == Question.afterFacelift))
                answers[q.answerID, default: 0] += 1
            }
        }
        #expect(answers.count == 2 && answers.values.allSatisfy { $0 > 80 }, "\(answers)")
    }

    @Test func detailQuestionsShowOneCarsPart() throws {
        let catalog = try shipped()
        var views: Set<Photo.View> = [], cars: Set<String> = []
        for (step, difficulty) in Difficulty.allCases.enumerated() {
            var p = PlayerProgress()
            p.difficulty = difficulty
            for seed in 0..<40 {
                var rng = SeededGenerator(seed: UInt64(step * 100 + seed))
                let round = RoundBuilder(catalog: catalog).build(.details, progress: p, day: today, using: &rng)
                #expect(round.count == RoundBuilder.length)
                for q in round {
                    let car = try #require(q.vehicle)
                    #expect(q.kind == .detail && q.answerID == car.id && car.generation.details?.contains(q.photo) == true)
                    #expect(q.options.count == 4 && Set(q.options.map(\.id)).count == 4 && q.options.contains { $0.id == car.id })
                    // The answer is followed by the picture the close-up was cut from.
                    #expect(q.wholePhoto.map { [.front, .rear].contains($0.view) } == true)
                    #expect(q.masteryKey == "details/\(car.id)" && !q.kind.isRecognition)
                    views.insert(q.photo.view)
                    cars.insert(car.id)
                }
            }
        }
        #expect(views == [.headlight, .grille, .taillight] && cars.count > 110)
    }

    @Test func dataSheetsFitOnlyOneCar() throws {
        let catalog = try shipped()
        var cars: Set<String> = []
        for (step, difficulty) in Difficulty.allCases.enumerated() {
            var p = PlayerProgress()
            p.difficulty = difficulty
            for seed in 0..<25 {
                var rng = SeededGenerator(seed: UInt64(step * 100 + seed))
                let round = RoundBuilder(catalog: catalog).build(.specs, progress: p, day: today, using: &rng)
                #expect(round.count == RoundBuilder.length)
                for q in round {
                    guard case .specs(let shown) = q.kind else { Issue.record("wrong kind"); continue }
                    #expect(q.vehicle?.id == q.answerID && shown.powertrain.generationID == q.answerID)
                    #expect(q.options.count == 4 && Set(q.options.map(\.id)).count == 4)
                    #expect(q.masteryKey == "specs/\(q.answerID)")
                    let sheet = (shown.powertrain.powerPS, shown.engine.displacementCC, shown.engine.layout)
                    for option in q.options where option.id != q.answerID {
                        let same = catalog.variants(of: option.id).contains { ($0.powertrain.powerPS, $0.engine.displacementCC, $0.engine.layout) == sheet }
                        #expect(!same, "\(option.id) fits the data of \(q.answerID) as well")
                    }
                    cars.insert(q.answerID)
                }
            }
        }
        #expect(cars.count > 80, "\(cars.count)")
    }

    @Test func soundQuestions() throws {
        let catalog = try shipped()
        let recorded = catalog.vehicles.filter { $0.generation.sound != nil }
        #expect(recorded.count >= RoundBuilder.length, "\(recorded.count)")
        for difficulty in Difficulty.allCases {
            var p = PlayerProgress()
            p.difficulty = difficulty
            for seed in 0..<20 {
                var rng = SeededGenerator(seed: UInt64(seed))
                let round = RoundBuilder(catalog: catalog).build(.sounds, progress: p, day: today, using: &rng)
                #expect(round.count == RoundBuilder.length)
                for q in round {
                    let layouts = q.options.compactMap { catalog.vehicle($0.id)?.generation.sound?.layout }
                    #expect(q.vehicle?.id == q.answerID && layouts.count == 4)
                    // Four different engines, so that there is something to hear.
                    if difficulty != .expert { #expect(Set(layouts).count == 4) }
                }
            }
        }
        // Nobody is surprised by a sound in a mixed round.
        var rng = SeededGenerator(seed: 1)
        for batch in 0..<6 {
            for q in RoundBuilder(catalog: catalog).endless(batch: batch, progress: PlayerProgress(), day: today, using: &rng) {
                if case .sound = q.kind { Issue.record("sound in an endless round") }
            }
        }
    }

    @Test func specialCarsNeedTheirGoal() throws {
        let catalog = try shipped()
        #expect(catalog.specialCars.count == SpecialGoal.all.count, "every goal belongs to a car of the catalogue")
        #expect(Set(catalog.specialCars.map(\.vehicle.id)) == Set(catalog.vehicles.filter { $0.generation.rarity == .mythic }.map(\.id)))
        for (car, goal) in catalog.specialCars {
            let (value, target) = goal.progress(in: PlayerProgress(), catalog: catalog)
            #expect(value == 0 && target > 0, "\(car.id)")
        }

        // Recognising alone is not enough, however often.
        var p = PlayerProgress()
        for _ in 0..<12 { _ = play(&p, catalog, .manufacturer("mclaren")) }
        #expect(p.mastery["mclaren-f1"]!.correct > 6 && p.unlocked["mclaren-f1"] == nil && p.unlocked["mclaren-720s"] != nil)

        // And the goal alone is not either.
        var q = PlayerProgress()
        for lesson in catalog.lessons where lesson.category == .motorsport { _ = play(&q, catalog, .lesson(lesson.id)) }
        #expect(q.collectSpecialCars(catalog: catalog, at: Date()).isEmpty)
        _ = play(&q, catalog, .manufacturer("mclaren"))
        #expect(q.collectSpecialCars(catalog: catalog, at: Date()) == ["mclaren-f1"])
        #expect(q.unlocked["mclaren-f1"] != nil && q.collectSpecialCars(catalog: catalog, at: Date()).isEmpty)
    }

    @Test func topicsKeepTheirOwnRecord() throws {
        let catalog = try shipped()
        var p = PlayerProgress()
        for _ in 0..<6 {
            let r = play(&p, catalog, .engines)
            #expect(r.total == RoundBuilder.length && r.unlocked.isEmpty)
        }
        #expect(p.unlocked.isEmpty, "knowing an engine is not recognising the car")
        #expect(p.score(of: .engines).answered == 48 && p.score(of: .mixed).answered == 0 && p.score(of: .facelift).answered == 0)
        #expect(p.days[today]?.topicRounds == ["engines": 6])
        #expect(RoundBuilder(catalog: catalog).dueVehicles(p, on: today + 90).isEmpty)
        for focus in Focus.topics { #expect(Focus(storageKey: focus.storageKey) == focus) }
        let challenge = DailyChallenge(id: "topic", kind: .topicRound(.engines), goal: 1, xp: 1, credits: 1)
        #expect(challenge.progress(in: p.days[today]!) == 1)
    }

    @Test func difficultyChangesTheQuestions() throws {
        let catalog = try shipped()
        func round(_ difficulty: Difficulty, _ focus: Focus, known: Bool) -> [Question] {
            var p = PlayerProgress()
            p.difficulty = difficulty
            if known { for car in catalog.vehicles { p.mastery[car.id] = Mastery(due: today); p.mastery[car.id]!.record(correct: true, on: today + -1) } }
            return (0..<10).flatMap { seed in
                var rng = SeededGenerator(seed: UInt64(seed))
                return RoundBuilder(catalog: catalog).build(focus, progress: p, day: today, using: &rng)
            }
        }
        #expect(round(.advanced, .mixed, known: false).allSatisfy { $0.kind == .manufacturer })
        #expect(round(.expert, .mixed, known: false).allSatisfy { $0.kind == .generation && $0.options.allSatisfy { $0.subtitle == nil } && $0.xp == 18 })
        #expect(round(.expert, .mixed, known: true).contains { !$0.kind.isRecognition })
        #expect(round(.advanced, .mixed, known: true).allSatisfy { $0.kind == .generation })
        for q in round(.beginner, .mixed, known: true) {
            for option in q.options where option.id != q.answerID {
                #expect(catalog.vehicle(option.id)!.manufacturer.id != q.vehicle!.manufacturer.id)
            }
        }
        for q in round(.beginner, .manufacturer("bmw"), known: true) {
            for option in q.options where option.id != q.answerID {
                let other = catalog.vehicle(option.id)!
                #expect(other.manufacturer.id == "bmw" && other.model.id != q.vehicle!.model.id)
            }
        }
    }

    @Test func lessons() throws {
        let catalog = try shipped()
        #expect(catalog.lessons.count == 32)
        for lesson in catalog.lessons {
            #expect(!lesson.sections.isEmpty && !lesson.sources.isEmpty && lesson.questions.count >= 4, "\(lesson.id)")
            #expect(FileManager.default.fileExists(atPath: catalogFolder.appending(path: "photos/\(lesson.photo.file)").path), "\(lesson.id)")
            for item in lesson.questions {
                #expect(Set([item.answer] + item.wrong).count == 4, "\(lesson.id): \(item.prompt)")
                #expect(!item.explanation.isEmpty)
            }
        }
        var p = PlayerProgress()
        let first = catalog.lessons[0]
        let r = play(&p, catalog, .lesson(first.id))
        #expect(r.total == first.questions.count && r.unlocked.isEmpty)
        #expect(first.isComplete(for: p) && !catalog.lessons[1].isComplete(for: p))
        #expect(p.score(of: .technology).correct == first.questions.count && p.score(of: .lesson(first.id)).correct == first.questions.count)
        #expect(p.score(of: .mixed).answered == 0)
        #expect(p.collectAchievements(catalog: catalog, at: Date()).map(\.id).contains("lessons-1"))
        #expect(LearningPlanner(catalog: catalog).next(for: p, on: today) == .technology)
        #expect(Focus(storageKey: Focus.lesson(first.id).storageKey) == .lesson(first.id))
        // The next mixed round brings new questions, not the ones just answered.
        var rng = SeededGenerator(seed: 1)
        let mixed = RoundBuilder(catalog: catalog).build(.technology, progress: p, day: today, using: &rng)
        #expect(mixed.count == RoundBuilder.length)
        #expect(mixed.allSatisfy { p.mastery[$0.masteryKey] == nil })
    }

    @Test func comparisonsHaveOneWinner() throws {
        let catalog = try shipped()
        let pool = RoundBuilder(catalog: catalog).pool(for: .compare, progress: PlayerProgress(), day: today)
        #expect(pool.count > 110)
        var metrics: Set<Question.Metric> = []
        for (n, vehicle) in pool.enumerated() {
            for (k, difficulty) in Difficulty.allCases.enumerated() {
                for seed in 0..<2 {
                    var rng = SeededGenerator(seed: UInt64(n * 100 + k * 10 + seed))
                    guard let q = CompareQuestions(catalog: catalog).question(0, about: vehicle, difficulty: difficulty, using: &rng),
                          case .compare(let metric) = q.kind else {
                        Issue.record("no comparison for \(vehicle.id), \(difficulty)")
                        continue
                    }
                    metrics.insert(metric)
                    #expect(q.options.count == 2 && q.options.allSatisfy { $0.photo != nil })
                    let right = q.options.first { $0.id == q.answerID }!.variant!, wrong = q.options.first { $0.id != q.answerID }!.variant!
                    #expect(right.powertrain.generationID != wrong.powertrain.generationID)
                    let a = metric.value(of: right)!, b = metric.value(of: wrong)!
                    #expect(metric == .sprint ? a < b : a > b, "\(right.id) \(a) against \(wrong.id) \(b)")
                    #expect(max(a, b) / min(a, b) >= 1.02)
                    for v in [right, wrong] {
                        let same = catalog.variants(of: v.powertrain.generationID).filter { $0.badge == v.badge }
                        #expect(same.allSatisfy { metric.value(of: $0) == metric.value(of: v) }, "\(v.id) is ambiguous")
                    }
                }
            }
        }
        #expect(metrics.count == Question.Metric.allCases.count)
    }

    @Test func achievementsPayOnce() throws {
        let catalog = try shipped()
        #expect(Set(Achievement.all.map(\.id)).count == Achievement.all.count)
        var p = PlayerProgress()
        #expect(p.collectAchievements(catalog: catalog, at: Date()).isEmpty)
        for _ in 0..<3 { _ = play(&p, catalog, .engines) }
        let before = p.credits
        let first = p.collectAchievements(catalog: catalog, at: Date())
        #expect(Set(first.map(\.id)) == ["perfect-1", "engines-20"], "24 engine answers are not 24 recognised cars")
        #expect(p.credits == before + first.reduce(0) { $0 + $1.credits })
        #expect(p.collectAchievements(catalog: catalog, at: Date()).isEmpty)
        // Everything is reachable with the cars there are.
        for car in catalog.vehicles {
            p.mastery[car.id] = Mastery(due: today)
            p.mastery[car.id]!.record(correct: true, on: today)
            p.unlocked[car.id] = Date()
        }
        for item in Achievement.all where [.recognisedCars, .garage, .legends, .completeBrands].contains(item.kind) {
            #expect(item.value(in: p, catalog: catalog) >= item.goal, "\(item.id)")
        }
    }

    @Test func titles() {
        #expect(Level(xp: 0).title == 0 && Level(xp: 0).nextTitleLevel == 3)
        #expect(Level(xp: 250).title == 1)
        #expect(Level(xp: 10_000_000).nextTitleLevel == nil)
    }

    /// Days saved by the first version of the app have no topic counter.
    @Test func readsOldDays() throws {
        let old = #"{"xp":5,"answered":1,"correct":1,"rounds":0,"perfectRounds":0,"manufacturerRounds":{},"claimedChallenges":[]}"#
        let stats = try JSONDecoder().decode(DayStats.self, from: Data(old.utf8))
        #expect(stats.xp == 5 && stats.topicRounds == nil)
    }
}

@Suite struct WorkshopTests {
    @Test func upgradesNeedMoneyLevelAndOrder() throws {
        var p = PlayerProgress()
        #expect(p.obstacles(to: .exhaust) == [.credits(missing: 150)])
        p.credits = 1000
        #expect(p.obstacles(to: .dyno).contains(.area(.engine, level: 3)))
        #expect(!p.upgrade(.dyno) && p.credits == 1000)
        #expect(p.upgrade(.exhaust) && p.credits == 850 && p.workshop.level(of: .exhaust) == 1)
        #expect(p.obstacles(to: .exhaust) == [.playerLevel(2)])
        #expect(!p.upgrade(.exhaust) && p.credits == 850)

        // With enough of everything the whole workshop can be finished, and not beyond.
        p.xp = 1_000_000
        p.credits = 1_000_000
        // Some areas wait for others, hence more rounds than levels.
        for _ in 0..<2 * Workshop.maxLevel { for area in Workshop.Area.allCases { p.upgrade(area) } }
        #expect(Workshop.Area.allCases.allSatisfy { p.workshop.level(of: $0) == Workshop.maxLevel })
        let left = p.credits
        #expect(Workshop.Area.allCases.allSatisfy { p.workshop.price(of: $0) == nil && !p.upgrade($0) } && p.credits == left)
        #expect(Achievement.all.filter { $0.kind == .workshopLevels }.allSatisfy { p.workshop.totalLevel >= $0.goal })
    }

    @Test func everyJobHasFittingQuestions() throws {
        let catalog = try shipped()
        var p = PlayerProgress()
        for area in Workshop.Area.allCases { p.workshop.levels[area] = 5 }
        var rng = SeededGenerator(seed: 7)
        var areas: Set<Workshop.Area> = []
        for key in Workshop.Area.allCases.map(\.rawValue) + ["hall"] {
            let photo = try #require(catalog.workshopPhotos[key], "\(key)")
            #expect(FileManager.default.fileExists(atPath: catalogFolder.appending(path: "photos/\(photo.file)").path), "\(key)")
        }
        for n in 0..<200 {
            p.workshop.jobs = []
            p.refillJobs(catalog: catalog, using: &rng)
            #expect(p.workshop.jobs.count == Workshop.openJobs && Set(p.workshop.jobs.map(\.area)).count == Workshop.openJobs)
            let job = p.workshop.jobs[n % 3]
            areas.insert(job.area)
            let round = RoundBuilder(catalog: catalog).build(.job(job), progress: p, day: today, using: &rng)
            #expect(round.count == Workshop.questionsPerJob, "\(job)")
            #expect(round.map(\.id) == Array(0..<round.count))
            #expect(round.allSatisfy { q in q.options.contains { $0.id == q.answerID } })
            let prompts = round.map { q in "\(q.kind)\(q.photo.file)" + q.options.map(\.title).sorted().joined() }
            #expect(Set(prompts).count == prompts.count, "\(job) asks the same twice")
        }
        #expect(areas.count == Workshop.Area.allCases.count)
    }

    @Test func jobsPayOnceAndByResult() throws {
        let catalog = try shipped()
        var p = PlayerProgress(), rng = SeededGenerator(seed: 5)
        p.refillJobs(catalog: catalog, using: &rng)
        let job = p.workshop.jobs[0]
        #expect(job.area == .engine && job.level == 1)
        let r = play(&p, catalog, .job(job))
        #expect(p.days[today]!.jobs == 1)
        #expect(r.jobPay == 60 && p.workshop.finishedJobs == 1 && p.workshop.earned == 60)
        #expect(p.credits == r.credits)
        #expect(p.lastFocus == nil)
        #expect(!p.workshop.jobs.contains(job))
        let again = play(&p, catalog, .job(job))
        #expect(again.jobPay == 0 && p.workshop.finishedJobs == 1)
        p.refillJobs(catalog: catalog, using: &rng)
        #expect(p.workshop.jobs.count == Workshop.openJobs && Set(p.workshop.jobs.map(\.id)).count == Workshop.openJobs)

        #expect(p.workshop.pay(for: job, correct: 3, of: 4) == 45)
        #expect(p.workshop.pay(for: job, correct: 2, of: 4) == 30)
        #expect(p.workshop.pay(for: job, correct: 1, of: 4) == 0)
        p.workshop.levels[.engine] = 3
        #expect(p.workshop.pay(for: job) == 72)
        #expect(try JSONDecoder().decode(Workshop.self, from: JSONEncoder().encode(p.workshop)) == p.workshop)
    }
}

@Suite struct EndlessAndWeekTests {
    @Test func endlessGetsHarderAndKeepsTheRecord() throws {
        let catalog = try shipped()
        let builder = RoundBuilder(catalog: catalog)
        var p = PlayerProgress(), rng = SeededGenerator(seed: 11)
        var asked: [Question] = []
        for batch in 0..<5 {
            let questions = builder.endless(batch: batch, progress: p, day: today, using: &rng)
            #expect(questions.count == RoundBuilder.length)
            #expect(questions.allSatisfy { $0.difficulty == Difficulty.allCases[min(batch, 2)] })
            var result = RoundResult()
            for q in questions { _ = p.answer(q, optionID: q.answerID, on: today, at: Date(), result: &result) }
            asked += questions
        }
        #expect(asked.map(\.id) == Array(0..<asked.count))
        #expect(Set(asked.map(\.masteryKey)).count == asked.count)
        #expect(asked.contains { if case .lesson = $0.kind { true } else { false } } && asked.contains { $0.kind.isRecognition })

        var first = RoundResult()
        first.correct = 9; first.total = 12
        p.finishRound(.endless, on: today, result: &first)
        #expect(first.isNewRecord && first.endlessRecord == 9 && p.bestEndless == 9)
        // Stopping after two right answers is neither a record nor a perfect round.
        var second = RoundResult()
        second.correct = 2; second.total = 2
        p.finishRound(.endless, on: today, result: &second)
        #expect(!second.isNewRecord && second.endlessRecord == 9 && p.days[today]!.perfectRounds == 0)
        #expect(Focus(storageKey: "endless") == .endless)
    }

    @Test func weeklyMissions() throws {
        let monday = today.startOfWeek
        var kinds: Set<WeeklyMission.Kind> = []
        for week in 0..<30 {
            let missions = WeeklyMission.forWeek(of: monday + 7 * week)
            #expect(missions == WeeklyMission.forWeek(of: monday + 7 * week + 6))
            #expect(missions.count == 3 && Set(missions.map(\.id)).count == 3 && missions[0].kind == .correctAnswers)
            kinds.formUnion(missions.map(\.kind))
        }
        #expect(kinds.count == WeeklyMission.Kind.allCases.count)

        var p = PlayerProgress()
        let mission = WeeklyMission.forWeek(of: monday)[0]
        // Last week does not count, all days of this one do.
        p.days[monday + -1] = { var s = DayStats(); s.correct = 500; return s }()
        #expect(p.value(of: mission, on: monday) == 0 && !p.claim(mission, on: monday))
        for i in 0..<4 { p.days[monday + i] = { var s = DayStats(); s.correct = 25; s.answered = 30; return s }() }
        #expect(p.value(of: mission, on: monday + 6) == mission.goal)
        #expect(p.claim(mission, on: monday + 6) && p.xp == mission.xp && p.credits == mission.credits)
        #expect(!p.claim(mission, on: monday + 6) && p.isClaimed(mission, on: monday + 2) && !p.isClaimed(mission, on: monday + 7))
        #expect(p.days[monday + 6]!.xp == mission.xp)
    }
}
