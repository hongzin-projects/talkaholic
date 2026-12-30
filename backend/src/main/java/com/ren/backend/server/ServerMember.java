package com.ren.backend.server;

import com.ren.backend.user.User;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;
import org.hibernate.annotations.UuidGenerator;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(
        name = "server_members",
        uniqueConstraints = {
                @UniqueConstraint(name = "uq_server_members_server_user", columnNames = {"server_id", "user_id"})
        }
)
public class ServerMember {

    @Id
    @UuidGenerator(style = UuidGenerator.Style.TIME)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(
            name = "server_id",
            nullable = false,
            foreignKey = @ForeignKey(name = "fk_server_members_server")
    )
    @OnDelete(action = OnDeleteAction.CASCADE)
    private Server server;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(
            name = "user_id",
            nullable = false,
            foreignKey = @ForeignKey(name = "fk_server_members_user")
    )
    @OnDelete(action = OnDeleteAction.CASCADE)
    private User user;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private ServerRole role = ServerRole.MEMBER;

    @Column(length = 32)
    private String nickname;

    @CreationTimestamp
    @Column(name = "joined_at", nullable = false, updatable = false)
    private Instant joinedAt;

    public enum ServerRole {
        OWNER,
        MODERATOR,
        MEMBER
    }
}
