# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project state

`notes2` is a freshly generated Spring Initializr skeleton: a single `@SpringBootApplication` class (`com.oraclejava.notes2.Notes2Application`) and one `contextLoads` test. No controllers, domain model, persistence, or templates exist yet, so the architecture still has to be built.

## Stack

- Spring Boot 4.2.0 with `spring-boot-starter-webmvc` (servlet-based Spring MVC, embedded Tomcat). Tests use `spring-boot-starter-webmvc-test` with JUnit 5.
- Java 17 via Gradle toolchain. Gradle 9.9.3 through the wrapper.
- Base package `com.oraclejava.notes2`. New components must live in this package or a subpackage so component scanning finds them.
- Config lives in `src/main/resources/application.properties`.

Spring Boot 4 split the old monolithic starters into per-technology modules (for example `-webmvc` and `-webmvc-test`). When you add features such as JPA, Thymeleaf, or validation, use the matching Boot 4 starter plus its `-test` counterpart. Boot 1.x–3.x artifact names may not exist anymore. The `io.spring.dependency-management` plugin manages versions through the Boot BOM, so declare Spring starters in `build.gradle` without a version.

## Commands

On Windows, use `gradlew.bat` (or `./gradlew` from Git Bash).

```
./gradlew bootRun                     # run the app (default http://localhost:8080)
./gradlew build                       # compile, test, package jar into build/libs
./gradlew test                        # run all tests
./gradlew test --tests "com.oraclejava.notes2.Notes2ApplicationTests"            # single class
./gradlew test --tests "com.oraclejava.notes2.Notes2ApplicationTests.contextLoads" # single method
./gradlew clean
```

No linter or formatter is configured.

## Notes

- `build/` holds Gradle output. `bin/` holds output from the VS Code Java extension (Eclipse JDT). Both are generated, so don't edit them.
- Source files use tab indentation, following Initializr's default style.
- `.gitattributes` forces LF line endings for `gradlew` and CRLF for `*.bat`. Keep those endings when editing the wrapper scripts on Windows, or `./gradlew` breaks under Unix shells.
- The directory is not yet a git repository.
- 의존성 주입 방식은 @Autowired를 사용
