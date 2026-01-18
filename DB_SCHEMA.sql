-- ====================================
-- AI 聊天应用数据库建表脚本
-- 数据库: llm
-- 字符集: utf8mb4
-- 排序规则: utf8mb4_unicode_ci
-- ====================================

-- 创建数据库（如果不存在）
CREATE DATABASE IF NOT EXISTS llm
DEFAULT CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE llm;

-- ====================================
-- 1. 用户表 (users)
-- ====================================
DROP TABLE IF EXISTS users;

CREATE TABLE users (
                       id VARCHAR(36) PRIMARY KEY COMMENT '用户ID，使用UUID',
                       username VARCHAR(20) UNIQUE NOT NULL COMMENT '用户名，唯一',
                       password VARCHAR(255) NOT NULL COMMENT '密码，BCrypt加密存储',
                       email VARCHAR(100) UNIQUE NOT NULL COMMENT '邮箱，唯一',
                       created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
                       updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
                       INDEX idx_username (username) COMMENT '用户名索引',
                       INDEX idx_email (email) COMMENT '邮箱索引'
) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_unicode_ci
COMMENT='用户表';

-- ====================================
-- 2. 会话表 (conversations)
-- ====================================
DROP TABLE IF EXISTS conversations;

CREATE TABLE conversations (
                               id VARCHAR(36) PRIMARY KEY COMMENT '会话ID，使用UUID',
                               user_id VARCHAR(36) NOT NULL COMMENT '用户ID，外键关联users表',
                               title VARCHAR(200) NOT NULL COMMENT '会话标题',
                               created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
                               updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
                               CONSTRAINT fk_conversations_user_id
                                   FOREIGN KEY (user_id)
                                       REFERENCES users(id)
                                       ON DELETE CASCADE
                                       ON UPDATE CASCADE,
                               INDEX idx_user_id (user_id) COMMENT '用户ID索引',
                               INDEX idx_created_at (created_at) COMMENT '创建时间索引',
                               INDEX idx_updated_at (updated_at) COMMENT '更新时间索引'
) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_unicode_ci
COMMENT='会话表';

-- ====================================
-- 3. 消息表 (messages)
-- ====================================
DROP TABLE IF EXISTS messages;

CREATE TABLE messages (
                          id VARCHAR(36) PRIMARY KEY COMMENT '消息ID，使用UUID',
                          conversation_id VARCHAR(36) NOT NULL COMMENT '会话ID，外键关联conversations表',
                          role ENUM('USER', 'ASSISTANT') NOT NULL COMMENT '消息角色：USER-用户，ASSISTANT-AI助手',
                          content TEXT NOT NULL COMMENT '消息内容',
                          timestamp TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '消息时间戳',
                          CONSTRAINT fk_messages_conversation_id
                              FOREIGN KEY (conversation_id)
                                  REFERENCES conversations(id)
                                  ON DELETE CASCADE
                                  ON UPDATE CASCADE,
                          INDEX idx_conversation_id (conversation_id) COMMENT '会话ID索引',
                          INDEX idx_timestamp (timestamp) COMMENT '时间戳索引',
                          INDEX idx_role (role) COMMENT '角色索引'
) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_unicode_ci
COMMENT='消息表';

-- ====================================
-- 测试数据插入（可选）
-- ====================================

-- 插入测试用户
-- 注意：密码为 'Password123!' 的 BCrypt 加密结果
-- 实际使用时应通过后端服务生成加密密码
INSERT INTO users (id, username, password, email) VALUES
                                                      ('550e8400-e29b-41d4-a716-446655440001', 'zhangsan', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', 'zhangsan@example.com'),
                                                      ('550e8400-e29b-41d4-a716-446655440002', 'lisi', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', 'lisi@example.com');

-- 插入测试会话
INSERT INTO conversations (id, user_id, title) VALUES
                                                   ('660e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', '关于 Spring Boot 的讨论'),
                                                   ('660e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440001', 'React 最佳实践');

-- 插入测试消息
INSERT INTO messages (id, conversation_id, role, content) VALUES
                                                              ('770e8400-e29b-41d4-a716-446655440001', '660e8400-e29b-41d4-a716-446655440001', 'USER', '什么是 Spring Boot？'),
                                                              ('770e8400-e29b-41d4-a716-446655440002', '660e8400-e29b-41d4-a716-446655440001', 'ASSISTANT', 'Spring Boot 是一个基于 Spring 框架的开源 Java 框架，它简化了 Spring 应用的初始搭建以及开发过程。'),
                                                              ('770e8400-e29b-41d4-a716-446655440003', '660e8400-e29b-41d4-a716-446655440002', 'USER', 'React Hooks 有哪些常用的？'),
                                                              ('770e8400-e29b-41d4-a716-446655440004', '660e8400-e29b-41d4-a716-446655440002', 'ASSISTANT', '常用的 React Hooks 包括：useState、useEffect、useContext、useReducer、useCallback、useMemo 等。');

-- ====================================
-- 查询验证
-- ====================================

-- 查看所有表
SHOW TABLES;

-- 查看用户表结构
DESC users;

-- 查看会话表结构
DESC conversations;

-- 查看消息表结构
DESC messages;

-- 验证数据
SELECT COUNT(*) AS user_count FROM users;
SELECT COUNT(*) AS conversation_count FROM conversations;
SELECT COUNT(*) AS message_count FROM messages;

-- 查询某用户的所有会话及消息数量
SELECT
    u.username,
    c.title,
    COUNT(m.id) AS message_count,
    c.created_at,
    c.updated_at
FROM users u
         LEFT JOIN conversations c ON u.id = c.user_id
         LEFT JOIN messages m ON c.id = m.conversation_id
GROUP BY u.username, c.id, c.title, c.created_at, c.updated_at
ORDER BY c.updated_at DESC;