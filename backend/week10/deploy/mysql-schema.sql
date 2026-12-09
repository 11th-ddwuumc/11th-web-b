-- Run manually against the selected UMCine database using a schema owner.
CREATE TABLE IF NOT EXISTS members (
    id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(100) NOT NULL,
    nickname VARCHAR(30) NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at DATETIME(6) NOT NULL,
    CONSTRAINT uk_member_email UNIQUE (email),
    CONSTRAINT uk_member_nickname UNIQUE (nickname)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS ratings (
    id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    member_id BIGINT NOT NULL,
    movie_id BIGINT NOT NULL,
    score INT NOT NULL,
    comment VARCHAR(500),
    created_at DATETIME(6) NOT NULL,
    CONSTRAINT fk_rating_member FOREIGN KEY (member_id) REFERENCES members (id),
    CONSTRAINT uk_rating_member_movie UNIQUE (member_id, movie_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS favorites (
    id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    member_id BIGINT NOT NULL,
    movie_id BIGINT NOT NULL,
    created_at DATETIME(6) NOT NULL,
    CONSTRAINT fk_favorite_member FOREIGN KEY (member_id) REFERENCES members (id),
    CONSTRAINT uk_favorite_member_movie UNIQUE (member_id, movie_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
