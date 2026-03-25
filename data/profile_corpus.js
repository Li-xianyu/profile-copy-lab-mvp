window.PROFILE_CORPUS = {
    "meta": {
        "name": "self_profile_corpus",
        "version": "1.3.0",
        "locale": "zh-CN",
        "updated_at": "2026-03-25",
        "notes": "Refined generator surface logic and expanded general-purpose opening/closing snippets"
    },
    "taxonomy_sets": {
        "passive": {
            "personality": [
                {
                    "key": "slow_warm",
                    "label": "慢热",
                    "aliases": [
                        "慢热",
                        "刚认识会慢热",
                        "熟了会活泼"
                    ],
                    "weight": 0.88,
                    "intensity": "medium",
                    "conflicts": [
                        "very_outgoing"
                    ],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "我属于慢热型，熟悉后会更放松。"
                    ]
                },
                {
                    "key": "clingy",
                    "label": "粘人",
                    "aliases": [
                        "粘人",
                        "熟了会很粘",
                        "比较黏人"
                    ],
                    "weight": 0.85,
                    "intensity": "medium",
                    "conflicts": [
                        "high_boundary_distance"
                    ],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "熟悉之后会比较黏人，也愿意投入陪伴。"
                    ]
                },
                {
                    "key": "playful",
                    "label": "爱皮",
                    "aliases": [
                        "皮",
                        "偶尔调皮",
                        "有点皮"
                    ],
                    "weight": 0.76,
                    "intensity": "low",
                    "conflicts": [],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "偶尔会有点小调皮，但分寸感在线。"
                    ]
                },
                {
                    "key": "sensitive",
                    "label": "敏感",
                    "aliases": [
                        "敏感",
                        "有点敏感",
                        "容易多想"
                    ],
                    "weight": 0.7,
                    "intensity": "medium",
                    "conflicts": [
                        "very_stable_emotion"
                    ],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "我会比较敏感，重视沟通和回应。"
                    ]
                },
                {
                    "key": "obedient",
                    "label": "比较乖",
                    "aliases": [
                        "乖",
                        "听话",
                        "比较乖"
                    ],
                    "weight": 0.72,
                    "intensity": "medium",
                    "conflicts": [],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "我性格偏乖，愿意认真配合和沟通。"
                    ]
                },
                {
                    "key": "cheerful",
                    "label": "活泼",
                    "aliases": [
                        "活泼",
                        "开朗",
                        "爱笑"
                    ],
                    "weight": 0.84,
                    "intensity": "high",
                    "conflicts": [
                        "reserved"
                    ],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "平时比较开朗，互动起来会很积极。"
                    ]
                }
            ],
            "habits": [
                {
                    "key": "stay_up_late",
                    "label": "熬夜",
                    "aliases": [
                        "熬夜",
                        "晚睡",
                        "作息不规律"
                    ],
                    "weight": 0.56,
                    "intensity": "medium",
                    "conflicts": [
                        "regular_schedule"
                    ],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "作息有时会偏晚，正在努力调整。"
                    ]
                },
                {
                    "key": "procrastination",
                    "label": "拖延",
                    "aliases": [
                        "拖延",
                        "做事慢",
                        "三分钟热度"
                    ],
                    "weight": 0.52,
                    "intensity": "medium",
                    "conflicts": [
                        "high_execution"
                    ],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "偶尔会拖延，希望在相互监督中改进。"
                    ]
                },
                {
                    "key": "quick_reply",
                    "label": "消息回得快",
                    "aliases": [
                        "回消息快",
                        "一般消息都会回"
                    ],
                    "weight": 0.86,
                    "intensity": "high",
                    "conflicts": [],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "我通常会及时回复消息，不会长期失联。"
                    ]
                }
            ],
            "hobbies": [
                {
                    "key": "gaming",
                    "label": "喜欢打游戏",
                    "aliases": [
                        "打游戏",
                        "玩王者",
                        "玩游戏"
                    ],
                    "weight": 0.71,
                    "intensity": "medium",
                    "conflicts": [],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "平时会玩游戏，放松和社交都很方便。"
                    ]
                },
                {
                    "key": "singing",
                    "label": "喜欢唱歌",
                    "aliases": [
                        "唱歌",
                        "喜欢唱歌",
                        "偶尔唱歌"
                    ],
                    "weight": 0.68,
                    "intensity": "low",
                    "conflicts": [],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "喜欢唱歌，情绪好的时候会哼几句。"
                    ]
                },
                {
                    "key": "sports",
                    "label": "喜欢运动",
                    "aliases": [
                        "运动",
                        "打篮球",
                        "羽毛球",
                        "跑步"
                    ],
                    "weight": 0.77,
                    "intensity": "medium",
                    "conflicts": [],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "平时会做些运动，状态和节奏都更稳定。"
                    ]
                },
                {
                    "key": "music_instrument",
                    "label": "乐器",
                    "aliases": [
                        "钢琴",
                        "吉他",
                        "小提琴",
                        "吹笛子"
                    ],
                    "weight": 0.66,
                    "intensity": "low",
                    "conflicts": [],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "会一点乐器，偶尔会拿来放松自己。"
                    ]
                }
            ],
            "interaction_style": [
                {
                    "key": "affectionate",
                    "label": "会撒娇",
                    "aliases": [
                        "撒娇",
                        "求关注",
                        "偶尔撒娇"
                    ],
                    "weight": 0.64,
                    "intensity": "low",
                    "conflicts": [],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "互动里会有点撒娇，也会认真表达需求。"
                    ]
                },
                {
                    "key": "shares_lots",
                    "label": "爱分享",
                    "aliases": [
                        "分享欲强",
                        "喜欢分享",
                        "乐于分享"
                    ],
                    "weight": 0.82,
                    "intensity": "high",
                    "conflicts": [],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "分享欲比较强，日常会主动交流很多小事。"
                    ]
                },
                {
                    "key": "needs_accompaniment",
                    "label": "需要陪伴",
                    "aliases": [
                        "喜欢有人陪",
                        "喜欢陪伴",
                        "容易寂寞"
                    ],
                    "weight": 0.79,
                    "intensity": "medium",
                    "conflicts": [],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "我比较看重陪伴感，希望互动稳定持续。"
                    ]
                }
            ],
            "state": [
                {
                    "key": "insecure",
                    "label": "缺乏安全感",
                    "aliases": [
                        "没安全感",
                        "有点脆弱",
                        "容易多想"
                    ],
                    "weight": 0.74,
                    "intensity": "medium",
                    "conflicts": [
                        "high_independence"
                    ],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "偶尔会缺乏安全感，更需要稳定回应。"
                    ]
                },
                {
                    "key": "reserved",
                    "label": "内向",
                    "aliases": [
                        "不太主动",
                        "慢热",
                        "内向"
                    ],
                    "weight": 0.7,
                    "intensity": "medium",
                    "conflicts": [
                        "cheerful"
                    ],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "我偏内向，但熟悉后沟通会更自然。"
                    ]
                },
                {
                    "key": "emotional",
                    "label": "情绪化",
                    "aliases": [
                        "容易动情",
                        "有情绪波动",
                        "容易被影响"
                    ],
                    "weight": 0.58,
                    "intensity": "medium",
                    "conflicts": [
                        "very_stable_emotion"
                    ],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "有时情绪波动会明显，愿意一起磨合。"
                    ]
                }
            ]
        },
        "active": {
            "personality": [
                {
                    "key": "decisive",
                    "label": "果断",
                    "aliases": [
                        "果断",
                        "不拖泥带水",
                        "做事利落"
                    ],
                    "weight": 0.9,
                    "intensity": "high",
                    "conflicts": [
                        "indecisive"
                    ],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "我做事比较果断，沟通目标会说得很清楚。"
                    ]
                },
                {
                    "key": "patient_lead",
                    "label": "耐心引导",
                    "aliases": [
                        "耐心",
                        "会引导",
                        "会讲道理"
                    ],
                    "weight": 0.88,
                    "intensity": "medium",
                    "conflicts": [],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "我更偏向耐心引导，不会情绪化压人。"
                    ]
                },
                {
                    "key": "disciplined",
                    "label": "有原则",
                    "aliases": [
                        "有原则",
                        "讲规矩",
                        "有边界"
                    ],
                    "weight": 0.87,
                    "intensity": "high",
                    "conflicts": [],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "相处上我比较有原则，规则会提前说明。"
                    ]
                },
                {
                    "key": "stable_emotion",
                    "label": "情绪稳定",
                    "aliases": [
                        "稳定",
                        "不冷暴力",
                        "情绪稳"
                    ],
                    "weight": 0.9,
                    "intensity": "high",
                    "conflicts": [
                        "emotional"
                    ],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "我情绪比较稳定，不会突然冷处理。"
                    ]
                },
                {
                    "key": "protective",
                    "label": "有担当",
                    "aliases": [
                        "负责",
                        "有担当",
                        "能扛事"
                    ],
                    "weight": 0.86,
                    "intensity": "medium",
                    "conflicts": [],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "我比较看重责任感，承诺的事会做到。"
                    ]
                },
                {
                    "key": "warm_humor",
                    "label": "不高冷",
                    "aliases": [
                        "不高冷",
                        "好沟通",
                        "带点幽默"
                    ],
                    "weight": 0.79,
                    "intensity": "medium",
                    "conflicts": [
                        "reserved"
                    ],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "我不走高冷路线，沟通会直接也有温度。"
                    ]
                }
            ],
            "habits": [
                {
                    "key": "reply_stable",
                    "label": "稳定回复",
                    "aliases": [
                        "回复稳定",
                        "不会玩失踪",
                        "消息有回应"
                    ],
                    "weight": 0.87,
                    "intensity": "high",
                    "conflicts": [],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "消息回复比较稳定，不会无故断联。"
                    ]
                },
                {
                    "key": "plan_driven",
                    "label": "计划性强",
                    "aliases": [
                        "有计划",
                        "做事有节奏",
                        "安排明确"
                    ],
                    "weight": 0.84,
                    "intensity": "medium",
                    "conflicts": [],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "我习惯提前规划，相处节奏会比较清晰。"
                    ]
                },
                {
                    "key": "self_disciplined",
                    "label": "自律",
                    "aliases": [
                        "自律",
                        "规律作息",
                        "执行力强"
                    ],
                    "weight": 0.82,
                    "intensity": "medium",
                    "conflicts": [
                        "stay_up_late"
                    ],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "平时比较自律，执行力和持续性都在线。"
                    ]
                }
            ],
            "hobbies": [
                {
                    "key": "active_gaming",
                    "label": "游戏",
                    "aliases": [
                        "打游戏",
                        "联机",
                        "游戏放松"
                    ],
                    "weight": 0.69,
                    "intensity": "low",
                    "conflicts": [],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "空闲会打打游戏，放松一下脑子。"
                    ]
                },
                {
                    "key": "active_sports",
                    "label": "健身运动",
                    "aliases": [
                        "健身",
                        "运动",
                        "跑步"
                    ],
                    "weight": 0.8,
                    "intensity": "medium",
                    "conflicts": [],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "平时有运动习惯，状态会更稳。"
                    ]
                },
                {
                    "key": "active_reading",
                    "label": "阅读学习",
                    "aliases": [
                        "阅读",
                        "学习",
                        "看书"
                    ],
                    "weight": 0.73,
                    "intensity": "medium",
                    "conflicts": [],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "也会保持阅读和学习，思路更清晰。"
                    ]
                },
                {
                    "key": "active_music",
                    "label": "音乐",
                    "aliases": [
                        "音乐",
                        "唱歌",
                        "听歌"
                    ],
                    "weight": 0.67,
                    "intensity": "low",
                    "conflicts": [],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "喜欢音乐，算是日常减压方式之一。"
                    ]
                }
            ],
            "interaction_style": [
                {
                    "key": "boundary_first",
                    "label": "边界清晰",
                    "aliases": [
                        "边界清晰",
                        "先说规则",
                        "不越线"
                    ],
                    "weight": 0.89,
                    "intensity": "high",
                    "conflicts": [],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "我会先把边界和规则说清楚，再深入相处。"
                    ]
                },
                {
                    "key": "gentle_firm",
                    "label": "该严严该暖暖",
                    "aliases": [
                        "该严则严",
                        "该暖则暖",
                        "有分寸"
                    ],
                    "weight": 0.86,
                    "intensity": "medium",
                    "conflicts": [],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "相处里我会控制力度，严和暖都讲分寸。"
                    ]
                },
                {
                    "key": "active_followup",
                    "label": "主动跟进",
                    "aliases": [
                        "主动沟通",
                        "会复盘",
                        "会跟进"
                    ],
                    "weight": 0.83,
                    "intensity": "medium",
                    "conflicts": [],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "我会主动跟进相处状态，避免信息断层。"
                    ]
                }
            ],
            "state": [
                {
                    "key": "long_term_mindset",
                    "label": "长期导向",
                    "aliases": [
                        "长期",
                        "稳定关系",
                        "认真相处"
                    ],
                    "weight": 0.9,
                    "intensity": "high",
                    "conflicts": [
                        "short_term_only"
                    ],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "我更偏长期和稳定，不做三分钟热度。"
                    ]
                },
                {
                    "key": "growth_oriented",
                    "label": "重视成长",
                    "aliases": [
                        "共同成长",
                        "相互提升",
                        "愿意磨合"
                    ],
                    "weight": 0.82,
                    "intensity": "medium",
                    "conflicts": [],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "我比较看重共同成长，愿意投入时间磨合。"
                    ]
                },
                {
                    "key": "busy_but_reliable",
                    "label": "忙但可靠",
                    "aliases": [
                        "会忙",
                        "但会交代",
                        "时间可协调"
                    ],
                    "weight": 0.78,
                    "intensity": "medium",
                    "conflicts": [],
                    "can_display": true,
                    "risk_level": "safe",
                    "example_phrases": [
                        "偶尔会忙，但我会提前说清楚并保持回应。"
                    ]
                }
            ]
        }
    },
    "taxonomy": {
        "personality": [
            {
                "key": "slow_warm",
                "label": "慢热",
                "aliases": [
                    "慢热",
                    "刚认识会慢热",
                    "熟了会活泼"
                ],
                "weight": 0.88,
                "intensity": "medium",
                "conflicts": [
                    "very_outgoing"
                ],
                "can_display": true,
                "risk_level": "safe",
                "example_phrases": [
                    "我属于慢热型，熟悉后会更放松。"
                ]
            }
        ]
    },
    "snippet_pool": [
        {
            "id": "open_short_1",
            "slot": "opening",
            "text": "先把我的情况和相处方式说清楚。",
            "style": "neutral",
            "length": "short",
            "trait_tags": [],
            "role_scope": "all",
            "quality_score": 0.95,
            "enabled": true
        },
        {
            "id": "open_short_2",
            "slot": "opening",
            "text": "这段简介会尽量把我本人讲明白。",
            "style": "neutral",
            "length": "short",
            "trait_tags": [],
            "role_scope": "all",
            "quality_score": 0.93,
            "enabled": true
        },
        {
            "id": "open_short_3",
            "slot": "opening",
            "text": "先做个完整一点的自我介绍，方便彼此判断是否合适。",
            "style": "direct",
            "length": "short",
            "trait_tags": [],
            "role_scope": "all",
            "quality_score": 0.94,
            "enabled": true
        },
        {
            "id": "open_medium_1",
            "slot": "opening",
            "text": "这段简介会尽量把我的状态、性格和相处方式讲清楚，方便彼此更直接地判断是否合适。",
            "style": "neutral",
            "length": "medium",
            "trait_tags": [],
            "role_scope": "all",
            "quality_score": 0.95,
            "enabled": true
        },
        {
            "id": "open_medium_2",
            "slot": "opening",
            "text": "我更倾向于把自己说明白一些，包括性格、习惯和相处偏好，这样认识起来会更轻松。",
            "style": "warm",
            "length": "medium",
            "trait_tags": [],
            "role_scope": "all",
            "quality_score": 0.94,
            "enabled": true
        },
        {
            "id": "open_medium_3",
            "slot": "opening",
            "text": "比起只放几个标签，我更希望把自己的状态和相处预期讲具体一点，减少彼此误判。",
            "style": "direct",
            "length": "medium",
            "trait_tags": [],
            "role_scope": "all",
            "quality_score": 0.93,
            "enabled": true
        },
        {
            "id": "open_long_1",
            "slot": "opening",
            "text": "我不太喜欢只靠几个标签让人猜，所以会把自己的性格、习惯、相处节奏和期待都尽量说明白；这样彼此在一开始就能更准确地判断，后续相处也会省掉很多不必要的试探。",
            "style": "direct",
            "length": "long",
            "trait_tags": [],
            "role_scope": "all",
            "quality_score": 0.95,
            "enabled": true
        },
        {
            "id": "open_long_2",
            "slot": "opening",
            "text": "这段介绍会写得稍微完整一点，因为我更看重清楚和真实；无论是我本人的状态，还是相处里的节奏、边界和偏好，我都希望能在一开始就尽量表达准确。",
            "style": "neutral",
            "length": "long",
            "trait_tags": [],
            "role_scope": "all",
            "quality_score": 0.94,
            "enabled": true
        },
        {
            "id": "open_long_3",
            "slot": "opening",
            "text": "比起把介绍写得很热闹，我更希望把信息讲清楚：我是什么样的人，习惯怎样的相处方式，对关系的期待大概在哪个范围里；这样彼此都会轻松很多。",
            "style": "direct",
            "length": "long",
            "trait_tags": [],
            "role_scope": "all",
            "quality_score": 0.94,
            "enabled": true
        },
        {
            "id": "passive_personality_slow_warm_short",
            "slot": "personality",
            "text": "我有点慢热，熟了会自然很多。",
            "style": "warm",
            "length": "short",
            "trait_tags": [
                "slow_warm"
            ],
            "role_scope": "passive",
            "quality_score": 0.9,
            "enabled": true
        },
        {
            "id": "passive_personality_slow_warm_medium",
            "slot": "personality",
            "text": "我属于慢热型，刚认识的时候会收一点，熟悉之后会更放松也更真诚。",
            "style": "warm",
            "length": "medium",
            "trait_tags": [
                "slow_warm"
            ],
            "role_scope": "passive",
            "quality_score": 0.91,
            "enabled": true
        },
        {
            "id": "passive_personality_slow_warm_long",
            "slot": "personality",
            "text": "我属于比较慢热的类型，刚认识时不会一下子特别外放，通常要在相处里慢慢建立信任；但只要熟悉下来，我会变得很真诚，也愿意把情绪和想法更稳定地交给对方。",
            "style": "warm",
            "length": "long",
            "trait_tags": [
                "slow_warm"
            ],
            "role_scope": "passive",
            "quality_score": 0.92,
            "enabled": true
        },
        {
            "id": "passive_personality_clingy_short",
            "slot": "personality",
            "text": "熟起来之后我会比较粘人。",
            "style": "warm",
            "length": "short",
            "trait_tags": [
                "clingy"
            ],
            "role_scope": "passive",
            "quality_score": 0.88,
            "enabled": true
        },
        {
            "id": "passive_personality_clingy_medium",
            "slot": "personality",
            "text": "我熟悉之后会比较黏人，也会很主动地投入陪伴和回应。",
            "style": "warm",
            "length": "medium",
            "trait_tags": [
                "clingy"
            ],
            "role_scope": "passive",
            "quality_score": 0.89,
            "enabled": true
        },
        {
            "id": "passive_personality_clingy_long",
            "slot": "personality",
            "text": "我不是一开始就特别贴近人的类型，但只要确认关系和感觉合适，我会变得比较黏，也很愿意花时间陪伴、分享日常和给情绪上的回应，对我来说亲近感是很重要的一部分。",
            "style": "warm",
            "length": "long",
            "trait_tags": [
                "clingy"
            ],
            "role_scope": "passive",
            "quality_score": 0.9,
            "enabled": true
        },
        {
            "id": "passive_personality_playful_short",
            "slot": "personality",
            "text": "我偶尔会有点皮。",
            "style": "neutral",
            "length": "short",
            "trait_tags": [
                "playful"
            ],
            "role_scope": "passive",
            "quality_score": 0.86,
            "enabled": true
        },
        {
            "id": "passive_personality_playful_medium",
            "slot": "personality",
            "text": "我偶尔会有点小调皮，互动里会带一点轻松和玩笑感。",
            "style": "neutral",
            "length": "medium",
            "trait_tags": [
                "playful"
            ],
            "role_scope": "passive",
            "quality_score": 0.87,
            "enabled": true
        },
        {
            "id": "passive_personality_playful_long",
            "slot": "personality",
            "text": "我身上会有一点爱皮的成分，熟悉之后说话不会太板正，偶尔会闹一闹、逗一逗人，让相处别那么紧绷；不过分寸感还是在线的，不会拿玩笑去消耗人。",
            "style": "neutral",
            "length": "long",
            "trait_tags": [
                "playful"
            ],
            "role_scope": "passive",
            "quality_score": 0.88,
            "enabled": true
        },
        {
            "id": "passive_personality_sensitive_short",
            "slot": "personality",
            "text": "我会有一点敏感。",
            "style": "warm",
            "length": "short",
            "trait_tags": [
                "sensitive"
            ],
            "role_scope": "passive",
            "quality_score": 0.86,
            "enabled": true
        },
        {
            "id": "passive_personality_sensitive_medium",
            "slot": "personality",
            "text": "我会比较敏感一些，所以会更在意沟通里的语气、回应和稳定感。",
            "style": "warm",
            "length": "medium",
            "trait_tags": [
                "sensitive"
            ],
            "role_scope": "passive",
            "quality_score": 0.88,
            "enabled": true
        },
        {
            "id": "passive_personality_sensitive_long",
            "slot": "personality",
            "text": "我其实是偏敏感的类型，很多细节都会感受到，所以比起忽冷忽热的相处，我更适合清楚、稳定、有回应的沟通；只要彼此表达是坦诚的，我会很愿意去理解和配合。",
            "style": "warm",
            "length": "long",
            "trait_tags": [
                "sensitive"
            ],
            "role_scope": "passive",
            "quality_score": 0.89,
            "enabled": true
        },
        {
            "id": "passive_personality_obedient_short",
            "slot": "personality",
            "text": "我整体算是比较乖的。",
            "style": "warm",
            "length": "short",
            "trait_tags": [
                "obedient"
            ],
            "role_scope": "passive",
            "quality_score": 0.87,
            "enabled": true
        },
        {
            "id": "passive_personality_obedient_medium",
            "slot": "personality",
            "text": "我性格偏乖，愿意认真听、认真配合，也比较愿意沟通。",
            "style": "warm",
            "length": "medium",
            "trait_tags": [
                "obedient"
            ],
            "role_scope": "passive",
            "quality_score": 0.88,
            "enabled": true
        },
        {
            "id": "passive_personality_obedient_long",
            "slot": "personality",
            "text": "我整体是比较乖、也比较愿意配合的类型，不太喜欢无意义地顶着来；只要沟通方式是尊重和清楚的，我通常都会认真听进去，也愿意把事情往更顺的方向配合好。",
            "style": "warm",
            "length": "long",
            "trait_tags": [
                "obedient"
            ],
            "role_scope": "passive",
            "quality_score": 0.89,
            "enabled": true
        },
        {
            "id": "passive_personality_cheerful_short",
            "slot": "personality",
            "text": "我平时还算挺活泼的。",
            "style": "neutral",
            "length": "short",
            "trait_tags": [
                "cheerful"
            ],
            "role_scope": "passive",
            "quality_score": 0.88,
            "enabled": true
        },
        {
            "id": "passive_personality_cheerful_medium",
            "slot": "personality",
            "text": "我平时比较开朗，熟起来之后聊天和互动都会挺主动。",
            "style": "neutral",
            "length": "medium",
            "trait_tags": [
                "cheerful"
            ],
            "role_scope": "passive",
            "quality_score": 0.89,
            "enabled": true
        },
        {
            "id": "passive_personality_cheerful_long",
            "slot": "personality",
            "text": "我本身是偏活泼开朗的那种，状态好的时候会比较爱笑，也愿意主动接话、制造轻松气氛；如果彼此节奏对上了，我会让相处变得很有参与感，不会一直把气氛丢给对方撑着。",
            "style": "neutral",
            "length": "long",
            "trait_tags": [
                "cheerful"
            ],
            "role_scope": "passive",
            "quality_score": 0.9,
            "enabled": true
        },
        {
            "id": "passive_habit_stay_up_late_short",
            "slot": "habit",
            "text": "我有时候会晚睡。",
            "style": "neutral",
            "length": "short",
            "trait_tags": [
                "stay_up_late"
            ],
            "role_scope": "passive",
            "quality_score": 0.84,
            "enabled": true
        },
        {
            "id": "passive_habit_stay_up_late_medium",
            "slot": "habit",
            "text": "我的作息偶尔会偏晚一点，不过也在慢慢调整。",
            "style": "neutral",
            "length": "medium",
            "trait_tags": [
                "stay_up_late"
            ],
            "role_scope": "passive",
            "quality_score": 0.85,
            "enabled": true
        },
        {
            "id": "passive_habit_stay_up_late_long",
            "slot": "habit",
            "text": "我的作息不算特别完美，偶尔会有点熬夜，尤其忙或者情绪上头的时候容易拖到很晚；但我对这个习惯是有自觉的，也一直在尽量把节奏往更稳定的方向调。",
            "style": "neutral",
            "length": "long",
            "trait_tags": [
                "stay_up_late"
            ],
            "role_scope": "passive",
            "quality_score": 0.86,
            "enabled": true
        },
        {
            "id": "passive_habit_procrastination_short",
            "slot": "habit",
            "text": "我偶尔会有点拖延。",
            "style": "neutral",
            "length": "short",
            "trait_tags": [
                "procrastination"
            ],
            "role_scope": "passive",
            "quality_score": 0.84,
            "enabled": true
        },
        {
            "id": "passive_habit_procrastination_medium",
            "slot": "habit",
            "text": "我有时会拖延一点，所以也希望自己能在稳定节奏里变得更利落。",
            "style": "neutral",
            "length": "medium",
            "trait_tags": [
                "procrastination"
            ],
            "role_scope": "passive",
            "quality_score": 0.85,
            "enabled": true
        },
        {
            "id": "passive_habit_procrastination_long",
            "slot": "habit",
            "text": "我不是那种永远雷厉风行的人，偶尔会有点拖延，尤其在没人推一把的时候容易把事情往后放；但我也愿意承认这个问题，如果相处里节奏稳定、目标清楚，我反而会更容易进入状态。",
            "style": "neutral",
            "length": "long",
            "trait_tags": [
                "procrastination"
            ],
            "role_scope": "passive",
            "quality_score": 0.86,
            "enabled": true
        },
        {
            "id": "passive_habit_quick_reply_short",
            "slot": "habit",
            "text": "我一般回消息会比较快。",
            "style": "direct",
            "length": "short",
            "trait_tags": [
                "quick_reply"
            ],
            "role_scope": "passive",
            "quality_score": 0.9,
            "enabled": true
        },
        {
            "id": "passive_habit_quick_reply_medium",
            "slot": "habit",
            "text": "我平时消息回得算比较及时，不太会让人一直等着。",
            "style": "direct",
            "length": "medium",
            "trait_tags": [
                "quick_reply"
            ],
            "role_scope": "passive",
            "quality_score": 0.91,
            "enabled": true
        },
        {
            "id": "passive_habit_quick_reply_long",
            "slot": "habit",
            "text": "我平时会比较注意消息回应，只要不是在忙到脱不开身，基本都会尽快回，不喜欢让关系卡在失联和猜测里；对我来说，有来有回本身就是一种重视。",
            "style": "direct",
            "length": "long",
            "trait_tags": [
                "quick_reply"
            ],
            "role_scope": "passive",
            "quality_score": 0.92,
            "enabled": true
        },
        {
            "id": "passive_hobby_gaming_short",
            "slot": "hobby",
            "text": "我平时会玩点游戏。",
            "style": "neutral",
            "length": "short",
            "trait_tags": [
                "gaming"
            ],
            "role_scope": "passive",
            "quality_score": 0.85,
            "enabled": true
        },
        {
            "id": "passive_hobby_gaming_medium",
            "slot": "hobby",
            "text": "我平时会打打游戏，算是比较常见的放松方式。",
            "style": "neutral",
            "length": "medium",
            "trait_tags": [
                "gaming"
            ],
            "role_scope": "passive",
            "quality_score": 0.86,
            "enabled": true
        },
        {
            "id": "passive_hobby_gaming_long",
            "slot": "hobby",
            "text": "我平时会玩一些游戏，对我来说这不只是打发时间，更多是放松状态、找回轻松感的一种方式；如果刚好兴趣能对上，也会是很自然的共同话题和相处入口。",
            "style": "neutral",
            "length": "long",
            "trait_tags": [
                "gaming"
            ],
            "role_scope": "passive",
            "quality_score": 0.87,
            "enabled": true
        },
        {
            "id": "passive_hobby_singing_short",
            "slot": "hobby",
            "text": "我还挺喜欢唱歌的。",
            "style": "warm",
            "length": "short",
            "trait_tags": [
                "singing"
            ],
            "role_scope": "passive",
            "quality_score": 0.85,
            "enabled": true
        },
        {
            "id": "passive_hobby_singing_medium",
            "slot": "hobby",
            "text": "我平时挺喜欢唱歌，心情好的时候会自己哼几句。",
            "style": "warm",
            "length": "medium",
            "trait_tags": [
                "singing"
            ],
            "role_scope": "passive",
            "quality_score": 0.86,
            "enabled": true
        },
        {
            "id": "passive_hobby_singing_long",
            "slot": "hobby",
            "text": "我平时会用唱歌来放松自己，状态好或者心情有点起伏的时候都喜欢哼一哼；它对我来说更像是一种很私人、也很自然的情绪出口，不是表演型爱好，但会让我整个人柔和下来。",
            "style": "warm",
            "length": "long",
            "trait_tags": [
                "singing"
            ],
            "role_scope": "passive",
            "quality_score": 0.87,
            "enabled": true
        },
        {
            "id": "passive_hobby_sports_short",
            "slot": "hobby",
            "text": "我平时也会做点运动。",
            "style": "neutral",
            "length": "short",
            "trait_tags": [
                "sports"
            ],
            "role_scope": "passive",
            "quality_score": 0.87,
            "enabled": true
        },
        {
            "id": "passive_hobby_sports_medium",
            "slot": "hobby",
            "text": "我平时会做些运动，让自己的状态和节奏更稳定一点。",
            "style": "neutral",
            "length": "medium",
            "trait_tags": [
                "sports"
            ],
            "role_scope": "passive",
            "quality_score": 0.88,
            "enabled": true
        },
        {
            "id": "passive_hobby_sports_long",
            "slot": "hobby",
            "text": "我平时会保持一点运动习惯，不一定追求多专业，但会让自己维持基本的体能和节奏；运动对我来说很有用，能把情绪和状态都往更稳定的方向拉回来。",
            "style": "neutral",
            "length": "long",
            "trait_tags": [
                "sports"
            ],
            "role_scope": "passive",
            "quality_score": 0.89,
            "enabled": true
        },
        {
            "id": "passive_hobby_music_instrument_short",
            "slot": "hobby",
            "text": "我会一点乐器。",
            "style": "warm",
            "length": "short",
            "trait_tags": [
                "music_instrument"
            ],
            "role_scope": "passive",
            "quality_score": 0.84,
            "enabled": true
        },
        {
            "id": "passive_hobby_music_instrument_medium",
            "slot": "hobby",
            "text": "我会一点乐器，偶尔会拿来放松或者自己待一会儿。",
            "style": "warm",
            "length": "medium",
            "trait_tags": [
                "music_instrument"
            ],
            "role_scope": "passive",
            "quality_score": 0.85,
            "enabled": true
        },
        {
            "id": "passive_hobby_music_instrument_long",
            "slot": "hobby",
            "text": "我会一点乐器，虽然不算特别专业，但偶尔弹一弹、练一练的时候会很安静也很舒服；对我来说这更像是让自己沉下来的一种方式，也能看出我身上有一点耐心和细腻。",
            "style": "warm",
            "length": "long",
            "trait_tags": [
                "music_instrument"
            ],
            "role_scope": "passive",
            "quality_score": 0.86,
            "enabled": true
        },
        {
            "id": "passive_interaction_affectionate_short",
            "slot": "interaction",
            "text": "我相处里会有点撒娇。",
            "style": "warm",
            "length": "short",
            "trait_tags": [
                "affectionate"
            ],
            "role_scope": "passive",
            "quality_score": 0.86,
            "enabled": true
        },
        {
            "id": "passive_interaction_affectionate_medium",
            "slot": "interaction",
            "text": "我在互动里会有一点撒娇，也会愿意直接表达自己的需求。",
            "style": "warm",
            "length": "medium",
            "trait_tags": [
                "affectionate"
            ],
            "role_scope": "passive",
            "quality_score": 0.87,
            "enabled": true
        },
        {
            "id": "passive_interaction_affectionate_long",
            "slot": "interaction",
            "text": "我在相处里会带一点撒娇感，不是无理取闹那种，而是会希望被关注、被接住，也会愿意把自己的需求说出来；如果关系是稳定的，我会很自然地把柔软那一面交出来。",
            "style": "warm",
            "length": "long",
            "trait_tags": [
                "affectionate"
            ],
            "role_scope": "passive",
            "quality_score": 0.88,
            "enabled": true
        },
        {
            "id": "passive_interaction_shares_lots_short",
            "slot": "interaction",
            "text": "我平时分享欲会比较强。",
            "style": "warm",
            "length": "short",
            "trait_tags": [
                "shares_lots"
            ],
            "role_scope": "passive",
            "quality_score": 0.88,
            "enabled": true
        },
        {
            "id": "passive_interaction_shares_lots_medium",
            "slot": "interaction",
            "text": "我分享欲比较强，日常里看到什么想到什么都会想和对方讲。",
            "style": "warm",
            "length": "medium",
            "trait_tags": [
                "shares_lots"
            ],
            "role_scope": "passive",
            "quality_score": 0.89,
            "enabled": true
        },
        {
            "id": "passive_interaction_shares_lots_long",
            "slot": "interaction",
            "text": "我属于分享欲比较明显的人，日常里的小事、情绪变化、好笑的瞬间或者一点点想法，都会想第一时间和对方讲；对我来说这不是查岗，而是一种把生活主动打开给对方看的亲近方式。",
            "style": "warm",
            "length": "long",
            "trait_tags": [
                "shares_lots"
            ],
            "role_scope": "passive",
            "quality_score": 0.9,
            "enabled": true
        },
        {
            "id": "passive_interaction_needs_accompaniment_short",
            "slot": "interaction",
            "text": "我会比较在意陪伴感。",
            "style": "warm",
            "length": "short",
            "trait_tags": [
                "needs_accompaniment"
            ],
            "role_scope": "passive",
            "quality_score": 0.87,
            "enabled": true
        },
        {
            "id": "passive_interaction_needs_accompaniment_medium",
            "slot": "interaction",
            "text": "我会比较需要陪伴，也更喜欢稳定、有持续感的互动。",
            "style": "warm",
            "length": "medium",
            "trait_tags": [
                "needs_accompaniment"
            ],
            "role_scope": "passive",
            "quality_score": 0.88,
            "enabled": true
        },
        {
            "id": "passive_interaction_needs_accompaniment_long",
            "slot": "interaction",
            "text": "我其实挺看重陪伴感的，不一定要求时时刻刻都在线，但会希望关系里是有持续回应和存在感的；比起很刺激但忽近忽远的相处，我更适合那种稳定、能让人安心靠近的节奏。",
            "style": "warm",
            "length": "long",
            "trait_tags": [
                "needs_accompaniment"
            ],
            "role_scope": "passive",
            "quality_score": 0.89,
            "enabled": true
        },
        {
            "id": "passive_state_insecure_short",
            "slot": "state",
            "text": "我偶尔会有点没安全感。",
            "style": "warm",
            "length": "short",
            "trait_tags": [
                "insecure"
            ],
            "role_scope": "passive",
            "quality_score": 0.86,
            "enabled": true
        },
        {
            "id": "passive_state_insecure_medium",
            "slot": "state",
            "text": "我有时候会缺一点安全感，所以会更需要稳定的回应和明确的态度。",
            "style": "warm",
            "length": "medium",
            "trait_tags": [
                "insecure"
            ],
            "role_scope": "passive",
            "quality_score": 0.87,
            "enabled": true
        },
        {
            "id": "passive_state_insecure_long",
            "slot": "state",
            "text": "我不是特别能适应忽冷忽热的人，偶尔会有点缺安全感，所以在关系里会更看重稳定回应、明确表达和可被感受到的在意；只要这些基础在，我反而会很安心，也更愿意把自己交出来。",
            "style": "warm",
            "length": "long",
            "trait_tags": [
                "insecure"
            ],
            "role_scope": "passive",
            "quality_score": 0.88,
            "enabled": true
        },
        {
            "id": "passive_state_reserved_short",
            "slot": "state",
            "text": "我会偏内向一点。",
            "style": "neutral",
            "length": "short",
            "trait_tags": [
                "reserved"
            ],
            "role_scope": "passive",
            "quality_score": 0.86,
            "enabled": true
        },
        {
            "id": "passive_state_reserved_medium",
            "slot": "state",
            "text": "我本身偏内向，不太会一开始就特别主动，但熟悉后会自然很多。",
            "style": "neutral",
            "length": "medium",
            "trait_tags": [
                "reserved"
            ],
            "role_scope": "passive",
            "quality_score": 0.87,
            "enabled": true
        },
        {
            "id": "passive_state_reserved_long",
            "slot": "state",
            "text": "我整体是偏内向的状态，不太擅长在一开始就特别外放地推进关系，很多时候需要一点观察和适应；但这不代表我冷淡，只是我更习惯在安全感慢慢建立之后，再把真实和热情那一面放出来。",
            "style": "neutral",
            "length": "long",
            "trait_tags": [
                "reserved"
            ],
            "role_scope": "passive",
            "quality_score": 0.88,
            "enabled": true
        },
        {
            "id": "passive_state_emotional_short",
            "slot": "state",
            "text": "我有时情绪会比较明显。",
            "style": "warm",
            "length": "short",
            "trait_tags": [
                "emotional"
            ],
            "role_scope": "passive",
            "quality_score": 0.84,
            "enabled": true
        },
        {
            "id": "passive_state_emotional_medium",
            "slot": "state",
            "text": "我偶尔会有情绪波动，很多感受会比较容易写在脸上。",
            "style": "warm",
            "length": "medium",
            "trait_tags": [
                "emotional"
            ],
            "role_scope": "passive",
            "quality_score": 0.85,
            "enabled": true
        },
        {
            "id": "passive_state_emotional_long",
            "slot": "state",
            "text": "我不是完全钝感的人，情绪有时候会来得比较快，也比较容易被关系里的细节影响；但我并不是想把压力丢给对方，而是希望在能沟通、能被理解的前提下，一起把相处磨合得更稳。",
            "style": "warm",
            "length": "long",
            "trait_tags": [
                "emotional"
            ],
            "role_scope": "passive",
            "quality_score": 0.86,
            "enabled": true
        },
        {
            "id": "active_personality_decisive_short",
            "slot": "personality",
            "text": "我做事会比较果断。",
            "style": "direct",
            "length": "short",
            "trait_tags": [
                "decisive"
            ],
            "role_scope": "active",
            "quality_score": 0.9,
            "enabled": true
        },
        {
            "id": "active_personality_decisive_medium",
            "slot": "personality",
            "text": "我做事比较果断，沟通目标和边界通常都会先说清楚。",
            "style": "direct",
            "length": "medium",
            "trait_tags": [
                "decisive"
            ],
            "role_scope": "active",
            "quality_score": 0.91,
            "enabled": true
        },
        {
            "id": "active_personality_decisive_long",
            "slot": "personality",
            "text": "我做事算比较果断，不喜欢把关系推进建立在反复试探上；无论是目标、态度还是边界，我都更倾向于尽早讲明白，这样彼此会省下很多不必要的消耗，也更容易建立信任。",
            "style": "direct",
            "length": "long",
            "trait_tags": [
                "decisive"
            ],
            "role_scope": "active",
            "quality_score": 0.92,
            "enabled": true
        },
        {
            "id": "active_personality_patient_lead_short",
            "slot": "personality",
            "text": "我会比较耐心地引导。",
            "style": "warm",
            "length": "short",
            "trait_tags": [
                "patient_lead"
            ],
            "role_scope": "active",
            "quality_score": 0.88,
            "enabled": true
        },
        {
            "id": "active_personality_patient_lead_medium",
            "slot": "personality",
            "text": "我更偏向耐心引导，愿意讲清楚，不走情绪化压人的路线。",
            "style": "warm",
            "length": "medium",
            "trait_tags": [
                "patient_lead"
            ],
            "role_scope": "active",
            "quality_score": 0.89,
            "enabled": true
        },
        {
            "id": "active_personality_patient_lead_long",
            "slot": "personality",
            "text": "我在相处里更偏向耐心引导的方式，不喜欢靠情绪、控制欲或者压迫感去推进关系；如果有什么需要磨合的地方，我会更愿意把逻辑讲清楚、把节奏带稳，而不是让人一直猜我在想什么。",
            "style": "warm",
            "length": "long",
            "trait_tags": [
                "patient_lead"
            ],
            "role_scope": "active",
            "quality_score": 0.9,
            "enabled": true
        },
        {
            "id": "active_personality_disciplined_short",
            "slot": "personality",
            "text": "我相处上会比较有原则。",
            "style": "direct",
            "length": "short",
            "trait_tags": [
                "disciplined"
            ],
            "role_scope": "active",
            "quality_score": 0.89,
            "enabled": true
        },
        {
            "id": "active_personality_disciplined_medium",
            "slot": "personality",
            "text": "我在相处里比较有原则，很多规则和底线会提前说明。",
            "style": "direct",
            "length": "medium",
            "trait_tags": [
                "disciplined"
            ],
            "role_scope": "active",
            "quality_score": 0.9,
            "enabled": true
        },
        {
            "id": "active_personality_disciplined_long",
            "slot": "personality",
            "text": "我相处时会比较讲原则，不是为了端着，而是觉得清楚的规则和边界会让关系更稳定；能提前讲明白的事情我不会故意模糊，也不会一边默认一边又在心里扣分。",
            "style": "direct",
            "length": "long",
            "trait_tags": [
                "disciplined"
            ],
            "role_scope": "active",
            "quality_score": 0.91,
            "enabled": true
        },
        {
            "id": "active_personality_stable_emotion_short",
            "slot": "personality",
            "text": "我情绪整体是比较稳定的。",
            "style": "direct",
            "length": "short",
            "trait_tags": [
                "stable_emotion"
            ],
            "role_scope": "active",
            "quality_score": 0.9,
            "enabled": true
        },
        {
            "id": "active_personality_stable_emotion_medium",
            "slot": "personality",
            "text": "我情绪比较稳定，不会冷暴力，遇到问题会直接沟通。",
            "style": "direct",
            "length": "medium",
            "trait_tags": [
                "stable_emotion"
            ],
            "role_scope": "active",
            "quality_score": 0.91,
            "enabled": true
        },
        {
            "id": "active_personality_stable_emotion_long",
            "slot": "personality",
            "text": "我整体情绪算比较稳定，不会把关系推进建立在忽冷忽热或者突然冷处理上；如果有问题，我更倾向于直接讲、及时处理，不会用沉默、失联或者情绪拉扯去消耗彼此。",
            "style": "direct",
            "length": "long",
            "trait_tags": [
                "stable_emotion"
            ],
            "role_scope": "active",
            "quality_score": 0.92,
            "enabled": true
        },
        {
            "id": "active_personality_protective_short",
            "slot": "personality",
            "text": "我做事会比较有担当。",
            "style": "direct",
            "length": "short",
            "trait_tags": [
                "protective"
            ],
            "role_scope": "active",
            "quality_score": 0.88,
            "enabled": true
        },
        {
            "id": "active_personality_protective_medium",
            "slot": "personality",
            "text": "我比较看重责任感，答应下来的事一般都会尽量做到。",
            "style": "direct",
            "length": "medium",
            "trait_tags": [
                "protective"
            ],
            "role_scope": "active",
            "quality_score": 0.89,
            "enabled": true
        },
        {
            "id": "active_personality_protective_long",
            "slot": "personality",
            "text": "我会比较在意担当这件事，不太喜欢只把话说得漂亮却没有后续；如果是我答应过的事、承诺过的态度，通常都会认真去扛起来，也会让对方知道自己不是一个人在面对关系。",
            "style": "direct",
            "length": "long",
            "trait_tags": [
                "protective"
            ],
            "role_scope": "active",
            "quality_score": 0.9,
            "enabled": true
        },
        {
            "id": "active_personality_warm_humor_short",
            "slot": "personality",
            "text": "我不算高冷，沟通还挺顺的。",
            "style": "warm",
            "length": "short",
            "trait_tags": [
                "warm_humor"
            ],
            "role_scope": "active",
            "quality_score": 0.87,
            "enabled": true
        },
        {
            "id": "active_personality_warm_humor_medium",
            "slot": "personality",
            "text": "我不走高冷路线，沟通会比较直接，也会带一点轻松感。",
            "style": "warm",
            "length": "medium",
            "trait_tags": [
                "warm_humor"
            ],
            "role_scope": "active",
            "quality_score": 0.88,
            "enabled": true
        },
        {
            "id": "active_personality_warm_humor_long",
            "slot": "personality",
            "text": "我不是那种端着或者刻意高冷的风格，沟通里会比较直接，也会带一点幽默和温度；我希望关系有清晰度，但不希望它变得僵硬，所以会尽量让人感到能靠近、也能说话。",
            "style": "warm",
            "length": "long",
            "trait_tags": [
                "warm_humor"
            ],
            "role_scope": "active",
            "quality_score": 0.89,
            "enabled": true
        },
        {
            "id": "active_habit_reply_stable_short",
            "slot": "habit",
            "text": "我回消息一般会比较稳定。",
            "style": "direct",
            "length": "short",
            "trait_tags": [
                "reply_stable"
            ],
            "role_scope": "active",
            "quality_score": 0.89,
            "enabled": true
        },
        {
            "id": "active_habit_reply_stable_medium",
            "slot": "habit",
            "text": "我平时消息回复会比较稳定，不会无故失联或者装消失。",
            "style": "direct",
            "length": "medium",
            "trait_tags": [
                "reply_stable"
            ],
            "role_scope": "active",
            "quality_score": 0.9,
            "enabled": true
        },
        {
            "id": "active_habit_reply_stable_long",
            "slot": "habit",
            "text": "我在日常沟通上会比较稳定，只要不是客观上忙不过来，基本都会给到回应，不会让关系长期卡在失联状态；即使忙，我也会尽量交代一下，不喜欢让人一直猜。",
            "style": "direct",
            "length": "long",
            "trait_tags": [
                "reply_stable"
            ],
            "role_scope": "active",
            "quality_score": 0.91,
            "enabled": true
        },
        {
            "id": "active_habit_plan_driven_short",
            "slot": "habit",
            "text": "我做事会比较有计划。",
            "style": "neutral",
            "length": "short",
            "trait_tags": [
                "plan_driven"
            ],
            "role_scope": "active",
            "quality_score": 0.87,
            "enabled": true
        },
        {
            "id": "active_habit_plan_driven_medium",
            "slot": "habit",
            "text": "我习惯提前规划，很多事情会把节奏和安排先理清楚。",
            "style": "neutral",
            "length": "medium",
            "trait_tags": [
                "plan_driven"
            ],
            "role_scope": "active",
            "quality_score": 0.88,
            "enabled": true
        },
        {
            "id": "active_habit_plan_driven_long",
            "slot": "habit",
            "text": "我做事会比较讲计划和节奏，很多事情在开始前就会先想好大概怎么推进、哪里需要协调；这不是控制欲，而是我更习惯用清楚的安排去减少反复和失误。",
            "style": "neutral",
            "length": "long",
            "trait_tags": [
                "plan_driven"
            ],
            "role_scope": "active",
            "quality_score": 0.89,
            "enabled": true
        },
        {
            "id": "active_habit_self_disciplined_short",
            "slot": "habit",
            "text": "我平时会比较自律。",
            "style": "direct",
            "length": "short",
            "trait_tags": [
                "self_disciplined"
            ],
            "role_scope": "active",
            "quality_score": 0.87,
            "enabled": true
        },
        {
            "id": "active_habit_self_disciplined_medium",
            "slot": "habit",
            "text": "我平时比较自律，很多事会要求自己按节奏持续做下去。",
            "style": "direct",
            "length": "medium",
            "trait_tags": [
                "self_disciplined"
            ],
            "role_scope": "active",
            "quality_score": 0.88,
            "enabled": true
        },
        {
            "id": "active_habit_self_disciplined_long",
            "slot": "habit",
            "text": "我日常会比较自律，不管是作息、安排还是执行上的事情，通常都会尽量按自己设定的节奏走；这会让我在关系里也更稳定，不会总是今天很上头、明天又完全没状态。",
            "style": "direct",
            "length": "long",
            "trait_tags": [
                "self_disciplined"
            ],
            "role_scope": "active",
            "quality_score": 0.89,
            "enabled": true
        },
        {
            "id": "active_hobby_active_gaming_short",
            "slot": "hobby",
            "text": "我空闲时也会打打游戏。",
            "style": "neutral",
            "length": "short",
            "trait_tags": [
                "active_gaming"
            ],
            "role_scope": "active",
            "quality_score": 0.84,
            "enabled": true
        },
        {
            "id": "active_hobby_active_gaming_medium",
            "slot": "hobby",
            "text": "我空闲的时候会玩点游戏，当作切换状态和放松脑子的方式。",
            "style": "neutral",
            "length": "medium",
            "trait_tags": [
                "active_gaming"
            ],
            "role_scope": "active",
            "quality_score": 0.85,
            "enabled": true
        },
        {
            "id": "active_hobby_active_gaming_long",
            "slot": "hobby",
            "text": "我空闲时也会打打游戏，对我来说这更像是一种效率之外的放松方式，能把脑子从高强度状态里切出来；如果兴趣重合，也会是很自然的共同活动和聊天入口。",
            "style": "neutral",
            "length": "long",
            "trait_tags": [
                "active_gaming"
            ],
            "role_scope": "active",
            "quality_score": 0.86,
            "enabled": true
        },
        {
            "id": "active_hobby_active_sports_short",
            "slot": "hobby",
            "text": "我平时会保持运动习惯。",
            "style": "neutral",
            "length": "short",
            "trait_tags": [
                "active_sports"
            ],
            "role_scope": "active",
            "quality_score": 0.88,
            "enabled": true
        },
        {
            "id": "active_hobby_active_sports_medium",
            "slot": "hobby",
            "text": "我平时有健身或运动习惯，这会让我整体状态和执行力更稳。",
            "style": "neutral",
            "length": "medium",
            "trait_tags": [
                "active_sports"
            ],
            "role_scope": "active",
            "quality_score": 0.89,
            "enabled": true
        },
        {
            "id": "active_hobby_active_sports_long",
            "slot": "hobby",
            "text": "我平时会保持一些运动或健身习惯，不一定为了极限强度，更多是为了让自己的状态、体能和精力都维持在线；对我来说，这种持续性的投入也会影响我处理关系时的稳定度。",
            "style": "neutral",
            "length": "long",
            "trait_tags": [
                "active_sports"
            ],
            "role_scope": "active",
            "quality_score": 0.9,
            "enabled": true
        },
        {
            "id": "active_hobby_active_reading_short",
            "slot": "hobby",
            "text": "我平时也会保持阅读和学习。",
            "style": "neutral",
            "length": "short",
            "trait_tags": [
                "active_reading"
            ],
            "role_scope": "active",
            "quality_score": 0.86,
            "enabled": true
        },
        {
            "id": "active_hobby_active_reading_medium",
            "slot": "hobby",
            "text": "我会保持阅读和学习的习惯，让自己一直有新的输入和思考。",
            "style": "neutral",
            "length": "medium",
            "trait_tags": [
                "active_reading"
            ],
            "role_scope": "active",
            "quality_score": 0.87,
            "enabled": true
        },
        {
            "id": "active_hobby_active_reading_long",
            "slot": "hobby",
            "text": "我平时会保持一点阅读和学习，不一定只是为了功利目标，更多是习惯让自己持续有输入、有更新；这会让我在很多事情上更愿意思考，也更愿意把相处放在长期视角里看。",
            "style": "neutral",
            "length": "long",
            "trait_tags": [
                "active_reading"
            ],
            "role_scope": "active",
            "quality_score": 0.88,
            "enabled": true
        },
        {
            "id": "active_hobby_active_music_short",
            "slot": "hobby",
            "text": "我平时也挺喜欢音乐。",
            "style": "warm",
            "length": "short",
            "trait_tags": [
                "active_music"
            ],
            "role_scope": "active",
            "quality_score": 0.84,
            "enabled": true
        },
        {
            "id": "active_hobby_active_music_medium",
            "slot": "hobby",
            "text": "我平时会听音乐，也会把它当成很稳定的减压方式。",
            "style": "warm",
            "length": "medium",
            "trait_tags": [
                "active_music"
            ],
            "role_scope": "active",
            "quality_score": 0.85,
            "enabled": true
        },
        {
            "id": "active_hobby_active_music_long",
            "slot": "hobby",
            "text": "我日常会比较依赖音乐来调节状态，忙的时候、开车的时候、独处的时候都离不开一点声音；它对我来说不只是背景，而是能把节奏和情绪重新校准回来的一种方式。",
            "style": "warm",
            "length": "long",
            "trait_tags": [
                "active_music"
            ],
            "role_scope": "active",
            "quality_score": 0.86,
            "enabled": true
        },
        {
            "id": "active_interaction_boundary_first_short",
            "slot": "interaction",
            "text": "我会先把边界讲清楚。",
            "style": "direct",
            "length": "short",
            "trait_tags": [
                "boundary_first"
            ],
            "role_scope": "active",
            "quality_score": 0.9,
            "enabled": true
        },
        {
            "id": "active_interaction_boundary_first_medium",
            "slot": "interaction",
            "text": "我习惯先把规则和边界说清楚，再决定怎么往下推进相处。",
            "style": "direct",
            "length": "medium",
            "trait_tags": [
                "boundary_first"
            ],
            "role_scope": "active",
            "quality_score": 0.91,
            "enabled": true
        },
        {
            "id": "active_interaction_boundary_first_long",
            "slot": "interaction",
            "text": "我在相处开始阶段会先把边界、规则和彼此的基本预期讲明白，再决定关系怎么往下推进；我不觉得这是扫兴，反而是为了让后面的靠近更稳，不用靠误会和补救去维持。",
            "style": "direct",
            "length": "long",
            "trait_tags": [
                "boundary_first"
            ],
            "role_scope": "active",
            "quality_score": 0.92,
            "enabled": true
        },
        {
            "id": "active_interaction_gentle_firm_short",
            "slot": "interaction",
            "text": "我会分得清什么时候该严、什么时候该温和。",
            "style": "warm",
            "length": "short",
            "trait_tags": [
                "gentle_firm"
            ],
            "role_scope": "active",
            "quality_score": 0.88,
            "enabled": true
        },
        {
            "id": "active_interaction_gentle_firm_medium",
            "slot": "interaction",
            "text": "我在相处里会比较看分寸，该严的时候会严，该温和的时候也会给足温和。",
            "style": "warm",
            "length": "medium",
            "trait_tags": [
                "gentle_firm"
            ],
            "role_scope": "active",
            "quality_score": 0.89,
            "enabled": true
        },
        {
            "id": "active_interaction_gentle_firm_long",
            "slot": "interaction",
            "text": "我不喜欢一直用同一种强度去相处，很多时候更看重分寸和场景：该坚定的时候会坚定，该安抚的时候也会给到温和和耐心；我希望这种力度的切换是让关系更稳，而不是让人无所适从。",
            "style": "warm",
            "length": "long",
            "trait_tags": [
                "gentle_firm"
            ],
            "role_scope": "active",
            "quality_score": 0.9,
            "enabled": true
        },
        {
            "id": "active_interaction_active_followup_short",
            "slot": "interaction",
            "text": "我会主动跟进相处状态。",
            "style": "direct",
            "length": "short",
            "trait_tags": [
                "active_followup"
            ],
            "role_scope": "active",
            "quality_score": 0.87,
            "enabled": true
        },
        {
            "id": "active_interaction_active_followup_medium",
            "slot": "interaction",
            "text": "我会主动沟通和跟进，不太喜欢把问题放着不说。",
            "style": "direct",
            "length": "medium",
            "trait_tags": [
                "active_followup"
            ],
            "role_scope": "active",
            "quality_score": 0.88,
            "enabled": true
        },
        {
            "id": "active_interaction_active_followup_long",
            "slot": "interaction",
            "text": "我在关系里会主动跟进彼此的状态，不太喜欢看见问题之后装作没事发生；如果哪里需要调整、复盘或者重新对齐，我会愿意先开口，把信息差和误会尽量消化在前面。",
            "style": "direct",
            "length": "long",
            "trait_tags": [
                "active_followup"
            ],
            "role_scope": "active",
            "quality_score": 0.89,
            "enabled": true
        },
        {
            "id": "active_state_long_term_mindset_short",
            "slot": "state",
            "text": "我会更偏向长期稳定的相处。",
            "style": "direct",
            "length": "short",
            "trait_tags": [
                "long_term_mindset"
            ],
            "role_scope": "active",
            "quality_score": 0.9,
            "enabled": true
        },
        {
            "id": "active_state_long_term_mindset_medium",
            "slot": "state",
            "text": "我更看重长期和稳定，不太喜欢只凭一时上头推进关系。",
            "style": "direct",
            "length": "medium",
            "trait_tags": [
                "long_term_mindset"
            ],
            "role_scope": "active",
            "quality_score": 0.91,
            "enabled": true
        },
        {
            "id": "active_state_long_term_mindset_long",
            "slot": "state",
            "text": "我对关系的期待会更偏向长期和稳定，不太会因为一时新鲜感就把节奏拉得很满；如果真的决定投入，我更希望它是能持续推进、能慢慢建立深度，而不是很快开始又很快消耗掉。",
            "style": "direct",
            "length": "long",
            "trait_tags": [
                "long_term_mindset"
            ],
            "role_scope": "active",
            "quality_score": 0.92,
            "enabled": true
        },
        {
            "id": "active_state_growth_oriented_short",
            "slot": "state",
            "text": "我会比较重视两个人一起成长。",
            "style": "warm",
            "length": "short",
            "trait_tags": [
                "growth_oriented"
            ],
            "role_scope": "active",
            "quality_score": 0.87,
            "enabled": true
        },
        {
            "id": "active_state_growth_oriented_medium",
            "slot": "state",
            "text": "我比较看重共同成长，希望关系不是原地打转，而是能一起变好。",
            "style": "warm",
            "length": "medium",
            "trait_tags": [
                "growth_oriented"
            ],
            "role_scope": "active",
            "quality_score": 0.88,
            "enabled": true
        },
        {
            "id": "active_state_growth_oriented_long",
            "slot": "state",
            "text": "我会比较看重两个人在关系里有没有一起成长，不只是情绪上合不合拍，也包括认知、习惯和处理问题的方式能不能一起往更成熟的方向走；我愿意投入时间磨合，但希望这种投入是有沉淀的。",
            "style": "warm",
            "length": "long",
            "trait_tags": [
                "growth_oriented"
            ],
            "role_scope": "active",
            "quality_score": 0.89,
            "enabled": true
        },
        {
            "id": "active_state_busy_but_reliable_short",
            "slot": "state",
            "text": "我有时候会忙，但人是可靠的。",
            "style": "direct",
            "length": "short",
            "trait_tags": [
                "busy_but_reliable"
            ],
            "role_scope": "active",
            "quality_score": 0.87,
            "enabled": true
        },
        {
            "id": "active_state_busy_but_reliable_medium",
            "slot": "state",
            "text": "我偶尔会忙一点，但会提前说，也不会因为忙就把人晾着。",
            "style": "direct",
            "length": "medium",
            "trait_tags": [
                "busy_but_reliable"
            ],
            "role_scope": "active",
            "quality_score": 0.88,
            "enabled": true
        },
        {
            "id": "active_state_busy_but_reliable_long",
            "slot": "state",
            "text": "我现实里有时候会比较忙，节奏也不一定每天都很松，但这不代表我会在关系里失踪；如果忙，我会尽量提前说明、及时交代，也会把答应过的回应和安排放在心上，让人知道我是可靠的。",
            "style": "direct",
            "length": "long",
            "trait_tags": [
                "busy_but_reliable"
            ],
            "role_scope": "active",
            "quality_score": 0.89,
            "enabled": true
        },
        {
            "id": "close_short_1",
            "slot": "closing",
            "text": "如果看下来觉得合适，可以继续认识。",
            "style": "neutral",
            "length": "short",
            "trait_tags": [],
            "role_scope": "all",
            "quality_score": 0.95,
            "enabled": true
        },
        {
            "id": "close_short_2",
            "slot": "closing",
            "text": "如果这些内容和你的期待接近，可以继续聊。",
            "style": "neutral",
            "length": "short",
            "trait_tags": [],
            "role_scope": "all",
            "quality_score": 0.93,
            "enabled": true
        },
        {
            "id": "close_short_3",
            "slot": "closing",
            "text": "如果你也认可这种相处方向，我们可以继续了解。",
            "style": "warm",
            "length": "short",
            "trait_tags": [],
            "role_scope": "all",
            "quality_score": 0.94,
            "enabled": true
        },
        {
            "id": "close_medium_1",
            "slot": "closing",
            "text": "如果你看完之后觉得彼此方向接近，可以继续聊聊，看看是否合适。",
            "style": "neutral",
            "length": "medium",
            "trait_tags": [],
            "role_scope": "all",
            "quality_score": 0.95,
            "enabled": true
        },
        {
            "id": "close_medium_2",
            "slot": "closing",
            "text": "如果这些内容和你的预期大致一致，我们可以在不着急的前提下继续认识。",
            "style": "neutral",
            "length": "medium",
            "trait_tags": [],
            "role_scope": "all",
            "quality_score": 0.94,
            "enabled": true
        },
        {
            "id": "close_medium_3",
            "slot": "closing",
            "text": "如果你也更认可这种沟通和相处方式，我们可以往下聊，慢慢判断是否合拍。",
            "style": "warm",
            "length": "medium",
            "trait_tags": [],
            "role_scope": "all",
            "quality_score": 0.94,
            "enabled": true
        },
        {
            "id": "close_long_1",
            "slot": "closing",
            "text": "如果你看完之后觉得彼此在节奏、沟通方式和相处预期上比较接近，我们可以继续聊下去，再慢慢判断是不是适合认真认识的人。",
            "style": "neutral",
            "length": "long",
            "trait_tags": [],
            "role_scope": "all",
            "quality_score": 0.95,
            "enabled": true
        },
        {
            "id": "close_long_2",
            "slot": "closing",
            "text": "如果这些内容刚好也在你的接受范围内，我们可以继续交流，不用刻意拉进度，先看看彼此在沟通和相处上能不能自然对上。",
            "style": "neutral",
            "length": "long",
            "trait_tags": [],
            "role_scope": "all",
            "quality_score": 0.94,
            "enabled": true
        },
        {
            "id": "close_long_3",
            "slot": "closing",
            "text": "如果你也更倾向于清楚、稳定、尊重边界的相处方式，我们可以继续往下聊；不用急着下判断，但至少可以在更真实的信息基础上慢慢了解彼此。",
            "style": "direct",
            "length": "long",
            "trait_tags": [],
            "role_scope": "all",
            "quality_score": 0.94,
            "enabled": true
        }
    ],
    "compose_rules": {
        "slot_order": [
            "opening",
            "personality",
            "habit",
            "hobby",
            "interaction",
            "state",
            "closing"
        ],
        "max_tags_per_category": 2,
        "length_target": {
            "short": [
                60,
                110
            ],
            "medium": [
                110,
                240
            ],
            "long": [
                180,
                420
            ]
        },
        "dedupe_enabled": true,
        "conflict_check": true,
        "default_style": "warm"
    },
    "safety_rules": {
        "block_keywords": [
            "约"
        ],
        "replace_keywords": {
            "无故消失": "突然失联",
            "粘人": "重视陪伴"
        },
        "min_age": 18,
        "max_age": 60
    }
}
;
