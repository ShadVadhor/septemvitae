CREATE TABLE `sample_requests` (
	`id` int AUTO_INCREMENT NOT NULL,
	`fullName` varchar(160) NOT NULL,
	`organization` varchar(200),
	`email` varchar(320) NOT NULL,
	`phone` varchar(60),
	`country` varchar(120) NOT NULL,
	`crop` varchar(200) NOT NULL,
	`farmArea` varchar(120),
	`variant` enum('BM7','BM8','BM6','Not sure') NOT NULL DEFAULT 'BM7',
	`message` text,
	`status` enum('new','contacted','shipped','closed') NOT NULL DEFAULT 'new',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `sample_requests_id` PRIMARY KEY(`id`)
);
