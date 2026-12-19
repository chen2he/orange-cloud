-- 新版上线通知的 email 登记（/notice）。
--
-- 双重确认：先写 pending 并发确认信，本人点确认后才是 confirmed；正式通知只发给 confirmed。
-- 退订即删除整行；pending 超过 30 天未确认的在下次登记时顺手清掉（见 lib/subscribers/store.ts）。
CREATE TABLE IF NOT EXISTS launch_subscribers (
	email           TEXT PRIMARY KEY,                -- 已 trim + 小写
	token           TEXT NOT NULL UNIQUE,            -- 确认 / 退订链接共用的随机串
	locale          TEXT NOT NULL,                   -- 登记时的站点语言，通知按此语言发
	status          TEXT NOT NULL DEFAULT 'pending', -- pending | confirmed
	created_at      INTEGER NOT NULL,
	confirm_sent_at INTEGER NOT NULL,                -- 最近一次发确认信，冷却用
	confirmed_at    INTEGER
);

CREATE INDEX IF NOT EXISTS idx_launch_subscribers_status ON launch_subscribers (status);
