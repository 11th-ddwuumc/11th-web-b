# UMCine 백엔드 · 10주차

## 프로필과 빌드

| 환경 | 데이터베이스 | 스키마 관리 |
| --- | --- | --- |
| `local` | H2 인메모리 | 시작·종료 시 생성·삭제 |
| `test` | 테스트 전용 H2 | 테스트 컨텍스트가 생성·삭제 |
| `prod` | MySQL | 별도로 적용한 스키마를 Hibernate가 검증 |

Java 21로 프로젝트 루트에서 실행합니다. 기본 프로필은 `local`입니다.

```sh
./gradlew bootRun
./gradlew test bootJar
```

실행 가능 JAR은 `build/libs/umcine-0.0.1-SNAPSHOT.jar`로 생성됩니다.

## 운영 환경

1. 사용할 MySQL 데이터베이스를 생성한 뒤 스키마 소유자 계정으로 `deploy/mysql-schema.sql`을 적용합니다. 이 스크립트는 영화 평점 서비스의 회원·평점·즐겨찾기 테이블을 준비합니다. 기존 도서·대여 실습 경로를 사용하는 환경은 해당 실습의 테이블을 별도로 준비합니다.
2. 배포 환경에 `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `JWT_SECRET`을 주입합니다. 값의 목록은 `.env.example`에 있습니다. 이 파일은 변수 목록을 공유하기 위한 것이며 Spring이 자동으로 읽는 환경 파일은 아닙니다. `DB_URL`은 `jdbc:mysql://<host>:3306/<database>` 형식을 사용합니다. RDS에 연결할 때는 CA를 신뢰하도록 구성하고 인증서와 호스트가 일치하는지 검증하는 JDBC TLS 설정을 적용합니다.
3. 브라우저에서 API를 호출할 주소를 `FRONTEND_ORIGIN`에 넣습니다. 예를 들어 `https://frontend.example.com`처럼 스킴과 호스트, 필요한 경우 포트까지 적습니다. 여러 주소가 필요하면 쉼표로 구분합니다.
4. 환경변수가 설정된 상태에서 아래 명령으로 시작합니다.

```sh
java -jar build/libs/umcine-0.0.1-SNAPSHOT.jar --spring.profiles.active=prod
```

운영 앱 계정에는 서비스에 필요한 DML 권한을 부여합니다. Hibernate는 기존 테이블을 검증하고, Spring SQL 초기화는 비활성화합니다.

## 배포 후 확인

- Swagger UI는 `/swagger-ui/index.html`, OpenAPI JSON은 `/v3/api-docs`에서 확인합니다.
- 회원가입, 로그인, `GET /members/me`, 평점 또는 즐겨찾기 등록·조회까지 확인합니다.
- EC2에서 실행할 경우 서비스 관리자로 JAR을 관리하고, 접속 세션 종료 후 외부에서 다시 요청합니다. RDS는 비공개로 두고 MySQL 인바운드 소스를 앱 서버의 보안 그룹으로 지정합니다.
