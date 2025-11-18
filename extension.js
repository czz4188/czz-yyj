/*import {对文件夹进行的引用模板参考
    gelinPack
} 
from './gelin/gelin.js';*/
game.import("extension", function (lib, game, ui, get, ai, _status) {
    return {
        name: "扩展名", 
        content: function (config, pack) {},
        precontent: function () {//可以用来写各种全局变量，一般用用于编写自制势力。
            //可供参考的势力模板:
            //game.addGroup('xx', 'xx','xx',  { color: 'html颜色' })
            /*武将前缀样式，考虑到部分人可能有需求，在此留下一份
            lib.namePrefix.set(
             "前缀",
            {
               color: "#114514",
               nature: "thundermm",
            }
        );
        */
            game.import('character', function (lib, game, ui, get, ai, _status) {
                var 扩展英文名 = {
                    name: 'czzの呓语集',//武将包命名
                    connect: true,//该武将包是否可以联机:是
                    character: {//这里写武将
                        
                    },
                    characterSort: {/*武将分包，如果武将过少可以将此块删除不分，模板如下:
                            "扩展名": {
                                "aaa": ["武将"],
                                       },*/
                                },
                    characterIntro:{//武将的介绍，可写可不写
                    
                    },
                    translate: {//各种英文的翻译，模板如下
                        /*
                        aaa:"分包的名字",
                        bbb:"武将名",
                        bbb_prefix":"武将前缀(需要武将名中写有前缀)",
                        技能翻译什么的就不写了，想必各位都知道怎么写的。
                        */
                    },
                    skill: {//写技能的位置
                    
                    }
                    
                    };
                    
                    for (var i in youshi.character) {//武将图片
                        if (!youshi.character[i][4].length || youshi.character[i][4][youshi.character[i][4].length - 1].slice(0, 3) != 'ext') youshi.character[i][4].push('ext:扩展名/' + i + '.jpg')
                    }
                    
                    return 扩展英文名;
                });
            let charPack = {//添加武将包
                扩展名: {
                    translate: '扩展名'
                },
            };
            for (let packName in charPack) {//首次导入开启将包
                lib.config.all.characters.push(packName);
                if (!lib.config[packName + '_character_pack_open']) {
                    lib.config.characters.add(packName);
                    game.saveConfig('characters', lib.config.characters);
                    game.saveConfig(packName + '_character_pack_open', true);
                };
                lib.translate[packName + '_character_config'] = charPack[packName].translate || '未知武将包';
            };
            game.import('card', function () {
                var 扩展名 = {
                    name: "扩展名",
                    connect: true,
                    card: {//各种DIY卡牌的放置区域，需要注意的是，卡牌调用的技能不要写在这里，而是当做普通技能写在之前的地方。
                    
                    },
                    translate: {//卡牌的翻译，不写的话游戏里无法加载出来，写法与武将翻译相同
                    
                    },
                    //如果卡牌需要洗入牌堆，那么编入下方，格式为["花色","数字","牌名"]
                    list: [],
                };
                return 扩展名
            });
            lib.config.all.cards.push("扩展名");
            if (!lib.config.cards.includes("扩展名")) lib.config.cards.push("扩展名");
            lib.translate['扩展名' + '_card_config'] = '扩展名';
        }, help: {}, config: {//这里写按钮，按钮用于编写一些全局效果或者花活
        
        }, package: {//这里写扩展介绍，在这里编写后在扩展界面可以查看介绍
            intro: "",
            author: "作者名",
            diskURL: "",
            forumURL: "",
            version: "1.0",
        }, files: { "character": [], "card": [], "skill": [], "audio": [] }
    }
})