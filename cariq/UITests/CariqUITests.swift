import XCTest

/// Walks through the app the way a user does and keeps a screenshot of every screen.
@MainActor
final class CariqUITests: XCTestCase {
    private var app: XCUIApplication!

    override func setUp() async throws {
        continueAfterFailure = false
        app = XCUIApplication()
        app.launchArguments = ["-inMemoryStore"]
        app.launch()
    }

    private func shot(_ name: String) {
        // Give photos a moment to decode; the pictures are the point of the screenshot.
        Thread.sleep(forTimeInterval: 1)
        let attachment = XCTAttachment(screenshot: app.screenshot())
        attachment.name = name
        attachment.lifetime = .keepAlways
        add(attachment)
    }

    private func tab(_ name: String) { app.tabBars.buttons[name].tap() }

    func testDailyRewardPaysOnce() {
        let claim = app.buttons["claimDailyReward"]
        XCTAssertTrue(claim.waitForExistence(timeout: 20))
        XCTAssertTrue(app.descendants(matching: .any)["0 Credits"].exists)
        claim.tap()
        XCTAssertTrue(app.staticTexts["Abgeholt"].waitForExistence(timeout: 5))
        XCTAssertFalse(claim.exists)
        XCTAssertTrue(app.descendants(matching: .any)["50 Credits"].exists)
    }

    func testRoundRewardsAndGarage() {
        XCTAssertTrue(app.buttons["continueLearning"].waitForExistence(timeout: 20))
        shot("01-home")
        app.swipeUp()
        shot("02-home-middle")
        app.swipeUp()
        shot("03-home-bottom")
        app.swipeDown()
        app.swipeDown()

        app.buttons["continueLearning"].tap()
        XCTAssertTrue(app.buttons["option-right"].waitForExistence(timeout: 5))
        shot("04-question")
        for i in 0..<8 {
            let wrong = i == 1
            let button = wrong ? app.buttons["option-wrong"].firstMatch : app.buttons["option-right"]
            XCTAssertTrue(button.waitForExistence(timeout: 5))
            button.tap()
            XCTAssertTrue(app.buttons["next"].waitForExistence(timeout: 5))
            if i == 0 { shot("05-right") }
            if wrong { shot("06-wrong") }
            app.buttons["next"].tap()
        }
        XCTAssertTrue(app.staticTexts["7 von 8 richtig"].waitForExistence(timeout: 5))
        shot("07-summary")
        app.buttons["finishRound"].tap()
        XCTAssertTrue(app.buttons["continueLearning"].waitForExistence(timeout: 5))
        shot("08-home-after-round")

        // A brand round repeats its cars, so something unlocks and shows up in the garage.
        tab("Lernen")
        app.descendants(matching: .any)["brand-mazda"].firstMatch.scrollIntoView(in: app)
        app.descendants(matching: .any)["brand-mazda"].firstMatch.tap()
        app.buttons["Mazda üben"].tap()
        for _ in 0..<8 {
            XCTAssertTrue(app.buttons["option-right"].waitForExistence(timeout: 5))
            app.buttons["option-right"].tap()
            XCTAssertTrue(app.buttons["next"].waitForExistence(timeout: 5))
            app.buttons["next"].tap()
        }
        XCTAssertTrue(app.staticTexts["8 von 8 richtig"].waitForExistence(timeout: 5))
        shot("09-summary-unlock")
        app.buttons["finishRound"].tap()
        tab("Garage")
        XCTAssertTrue(app.buttons["vehicle-mazda-mx-5-na"].waitForExistence(timeout: 5))
        shot("10-garage")
        tab("Profil")
        shot("11-profile")
    }

    /// Plays one round; `shots` names the pictures of a question, a right and a wrong answer.
    private func playRound(wrongAt wrongIndex: Int, shots: String) {
        for i in 0..<8 {
            let button = i == wrongIndex ? app.buttons["option-wrong"].firstMatch : app.buttons["option-right"]
            XCTAssertTrue(button.waitForExistence(timeout: 5))
            if i < 4 { shot("\(shots)-\(i)") }
            button.tap()
            XCTAssertTrue(app.buttons["next"].waitForExistence(timeout: 5))
            if i < 4 { shot("\(shots)-\(i)-answered") }
            app.buttons["next"].tap()
        }
        XCTAssertTrue(app.staticTexts["7 von 8 richtig"].waitForExistence(timeout: 5))
        app.buttons["finishRound"].tap()
    }

    func testTopicsAndDifficulty() {
        XCTAssertTrue(app.buttons["continueLearning"].waitForExistence(timeout: 20))
        tab("Lernen")
        let engines = app.buttons["topic-engines"], facelift = app.buttons["topic-facelift"]
        XCTAssertTrue(engines.waitForExistence(timeout: 5))
        engines.tap()
        playRound(wrongAt: 1, shots: "20-engine")
        XCTAssertTrue(facelift.waitForExistence(timeout: 5))
        facelift.tap()
        playRound(wrongAt: 1, shots: "21-facelift")

        app.buttons["topic-compare"].tap()
        playRound(wrongAt: 1, shots: "26-compare")

        XCTAssertTrue(app.buttons["topic-details"].waitForExistence(timeout: 5))
        app.buttons["topic-details"].tap()
        playRound(wrongAt: 1, shots: "28-details")

        XCTAssertTrue(app.buttons["topic-specs"].waitForExistence(timeout: 5))
        app.buttons["topic-specs"].tap()
        playRound(wrongAt: 1, shots: "29-specs")

        XCTAssertTrue(app.buttons["Profi"].waitForExistence(timeout: 5))
        app.buttons["Profi"].tap()
        shot("22-learn-expert")
        tab("Start")
        shot("25-home-topic")
        tab("Garage")
        XCTAssertEqual(app.buttons.matching(NSPredicate(format: "identifier BEGINSWITH 'vehicle-'")).count, 0,
                       "engine and facelift answers must not unlock cars")
        tab("Profil")
        XCTAssertTrue(app.staticTexts["Trefferquote nach Thema"].waitForExistence(timeout: 5))
        shot("23-profile-topics")
        let all = app.descendants(matching: .any)["allAchievements"].firstMatch
        all.scrollIntoView(in: app)
        all.tap()
        XCTAssertTrue(app.staticTexts["Offen"].waitForExistence(timeout: 5))
        shot("27-achievements")
        tab("Lernen")
        let mazda = app.descendants(matching: .any)["brand-mazda"].firstMatch
        mazda.scrollIntoView(in: app)
        mazda.tap()
        app.buttons["Mazda üben"].tap()
        XCTAssertTrue(app.staticTexts["Welches Auto ist das?"].waitForExistence(timeout: 5))
        shot("24-expert-question")
        app.buttons["option-right"].tap()
        XCTAssertTrue(app.staticTexts["Richtig, +18 XP"].waitForExistence(timeout: 5))
    }

    func testSounds() {
        XCTAssertTrue(app.buttons["continueLearning"].waitForExistence(timeout: 20))
        tab("Lernen")
        let topic = app.buttons["topic-sounds"]
        XCTAssertTrue(topic.waitForExistence(timeout: 5))
        topic.scrollIntoView(in: app)
        topic.tap()
        let play = app.buttons["playSound"]
        XCTAssertTrue(play.waitForExistence(timeout: 5))
        shot("30-sound")
        play.tap()
        XCTAssertTrue(app.buttons["Motorsound anhalten"].waitForExistence(timeout: 5), "the recording does not play")
        app.buttons["option-right"].tap()
        XCTAssertTrue(app.staticTexts["Richtig, +15 XP"].waitForExistence(timeout: 5))
        shot("31-sound-answer")
        // The longest recording takes ten seconds.
        XCTAssertTrue(app.buttons["Motorsound abspielen"].waitForExistence(timeout: 15), "the button does not notice the end")
    }

    func testSoundOfACar() {
        XCTAssertTrue(app.buttons["continueLearning"].waitForExistence(timeout: 20))
        tab("Lernen")
        let brand = app.descendants(matching: .any)["brand-volkswagen"].firstMatch
        brand.scrollIntoView(in: app)
        brand.tap()
        let car = app.buttons["vehicle-volkswagen-kafer-typ-1"]
        XCTAssertTrue(app.buttons["Volkswagen üben"].waitForExistence(timeout: 5))
        car.scrollIntoView(in: app)
        car.tap()
        // Not in a round: there a recording of four seconds may be over before the test gets to stop it.
        let play = app.buttons["Motorsound abspielen"]
        XCTAssertTrue(play.waitForExistence(timeout: 5))
        play.scrollIntoView(in: app)
        shot("32-sound-car")
        play.tap()
        let stop = app.buttons["Motorsound anhalten"]
        XCTAssertTrue(stop.waitForExistence(timeout: 5), "the recording does not play")
        stop.tap()
        XCTAssertTrue(play.waitForExistence(timeout: 2), "the recording does not stop")
    }

    func testWorkshop() {
        XCTAssertTrue(app.buttons["continueLearning"].waitForExistence(timeout: 20))
        tab("Werkstatt")
        let job = app.buttons["job-0"].firstMatch
        XCTAssertTrue(job.waitForExistence(timeout: 5))
        shot("40-workshop")
        // Three jobs in a row pay enough for the first building.
        for n in 0..<3 {
            job.tap()
            for i in 0..<4 {
                XCTAssertTrue(app.buttons["option-right"].waitForExistence(timeout: 5))
                if n == 0, i == 0 { shot("41-job-question") }
                app.buttons["option-right"].tap()
                XCTAssertTrue(app.buttons["next"].waitForExistence(timeout: 5))
                app.buttons["next"].tap()
            }
            XCTAssertTrue(app.buttons["finishJob"].waitForExistence(timeout: 5))
            if n == 0 { shot("42-job-summary") }
            app.buttons["finishJob"].tap()
            XCTAssertTrue(job.waitForExistence(timeout: 5))
        }
        app.swipeUp()
        shot("43-workshop-areas")
        app.buttons["area-exhaust"].firstMatch.tap()
        XCTAssertTrue(app.buttons["Bauen für 150 Credits"].waitForExistence(timeout: 5))
        shot("44-area")
        app.buttons["upgrade"].tap()
        XCTAssertTrue(app.buttons["Ausbauen für 400 Credits"].waitForExistence(timeout: 5))
        shot("45-area-built")
    }

    func testEndless() {
        XCTAssertTrue(app.buttons["continueLearning"].waitForExistence(timeout: 20))
        tab("Lernen")
        let row = app.buttons["topic-endless"].firstMatch
        for _ in 0..<4 where !row.isHittable { app.swipeUp() }
        shot("50-learn-quiz")
        row.tap()
        // Nine right answers go past the first batch, then three wrong ones end it.
        for i in 0..<12 {
            let option = app.buttons[i < 9 ? "option-right" : "option-wrong"].firstMatch
            XCTAssertTrue(option.waitForExistence(timeout: 5))
            if i == 10 { shot("51-endless") }
            option.tap()
            XCTAssertTrue(app.buttons["next"].waitForExistence(timeout: 5))
            app.buttons["next"].tap()
        }
        XCTAssertTrue(app.staticTexts["9 richtig"].waitForExistence(timeout: 5))
        shot("52-endless-summary")
        app.buttons["finishRound"].tap()
        tab("Start")
        app.swipeUp()
        shot("53-missions")
    }

    func testLesson() {
        XCTAssertTrue(app.buttons["continueLearning"].waitForExistence(timeout: 20))
        tab("Lernen")
        app.descendants(matching: .any)["allLessons"].firstMatch.tap()
        XCTAssertTrue(app.staticTexts["Aufladung"].waitForExistence(timeout: 5))
        shot("30-lessons")
        app.navigationBars.buttons.firstMatch.tap()
        let tile = app.descendants(matching: .any)["lesson-turbolader"].firstMatch
        XCTAssertTrue(tile.waitForExistence(timeout: 5))
        tile.tap()
        XCTAssertTrue(app.buttons["startLesson"].waitForExistence(timeout: 5))
        shot("31-lesson")
        app.swipeUp()
        shot("32-lesson-text")
        app.buttons["startLesson"].tap()
        for i in 0..<4 {
            XCTAssertTrue(app.buttons["option-right"].waitForExistence(timeout: 5))
            app.buttons["option-right"].tap()
            XCTAssertTrue(app.buttons["next"].waitForExistence(timeout: 5))
            if i == 0 { shot("33-lesson-question") }
            app.buttons["next"].tap()
        }
        XCTAssertTrue(app.staticTexts["4 von 4 richtig"].waitForExistence(timeout: 5))
        shot("34-lesson-summary")
        app.buttons["finishRound"].tap()
        XCTAssertTrue(app.buttons["Noch einmal abfragen"].waitForExistence(timeout: 5))
    }

    func testBrowseAndTabs() {
        XCTAssertTrue(app.buttons["continueLearning"].waitForExistence(timeout: 20))
        tab("Lernen")
        shot("12-learn")
        let audi = app.descendants(matching: .any)["brand-audi"].firstMatch
        audi.scrollIntoView(in: app)
        audi.tap()
        XCTAssertTrue(app.buttons["Audi üben"].waitForExistence(timeout: 5))
        shot("13-brand")
        let car = app.buttons["vehicle-audi-a4-b5"]
        car.scrollIntoView(in: app)
        car.tap()
        let fact = app.descendants(matching: .any).matching(NSPredicate(format: "label CONTAINS 'Bauzeit'")).firstMatch
        XCTAssertTrue(fact.waitForExistence(timeout: 5))
        shot("14-vehicle")
        let engines = app.descendants(matching: .any)["engines"].firstMatch
        engines.scrollIntoView(in: app)
        engines.tap()
        XCTAssertTrue(app.staticTexts["Benziner"].waitForExistence(timeout: 5))
        shot("17-engines")
        tab("Garage")
        shot("15-garage-empty")
        let f40 = app.buttons["special-ferrari-f40-f120"]
        f40.scrollIntoView(in: app)
        shot("18-garage-special")
        f40.tap()
        let goal = app.descendants(matching: .any).matching(NSPredicate(format: "label CONTAINS 'Aufladung'")).firstMatch
        goal.scrollIntoView(in: app)
        shot("19-special-car")
        tab("Werkstatt")
        XCTAssertTrue(app.staticTexts["Aufträge"].waitForExistence(timeout: 5))
        shot("16-workshop")
    }
}

private extension XCUIElement {
    @MainActor func scrollIntoView(in app: XCUIApplication, attempts: Int = 12) {
        for _ in 0..<attempts where !(exists && isHittable) { app.swipeUp(velocity: .slow) }
    }
}
