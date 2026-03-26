// 词汇数据库
const vocabularyDatabase = {
    "超市": {
        "核心角色与设施": [
            { word: "shōu yín yuán", chinese: "收银员" },
            { word: "huò jià", chinese: "货架" },
            { word: "gòu wù chē", chinese: "购物车" },
            { word: "cān gù", chinese: "顾客" },
            { word: "jīng lǐ", chinese: "经理" }
        ],
        "常见物品/工具": [
            { word: "píng guǒ", chinese: "苹果" },
            { word: "niú nǎi", chinese: "牛奶" },
            { word: "miàn bāo", chinese: "面包" },
            { word: "jī dàn", chinese: "鸡蛋" },
            { word: "shuǐ guǒ", chinese: "水果" },
            { word: "yǔ zhī", chinese: "纸巾" },
            { word: "shēng xiāo tiáo", chinese: "条形码" },
            { word: "jià qián", chinese: "价钱" }
        ],
        "环境与装饰": [
            { word: "chū kǒu", chinese: "出口" },
            { word: "dēng", chinese: "灯" },
            { word: "qiáng", chinese: "墙" },
            { word: "dì bǎn", chinese: "地板" },
            { word: "biāo zhì pái", chinese: "指示牌" }
        ]
    },
    "医院": {
        "核心角色与设施": [
            { word: "yī shēng", chinese: "医生" },
            { word: "hù shì", chinese: "护士" },
            { word: "bìng rén", chinese: "病人" },
            { word: "yī chuáng", chinese: "病床" },
            { word: "yào fáng", chinese: "药房" }
        ],
        "常见物品/工具": [
            { word: "yào piào", chinese: "药片" },
            { word: "zhēn tǒu", chinese: "针头" },
            { word: "wěn jì", chinese: "体温计" },
            { word: "yào shuǐ", chinese: "药水" },
            { word: "bēi zi", chinese: "杯子" },
            { word: "chá jù", chinese: "茶具" },
            { word: "yíng guāng", chinese: "荧光" },
            { word: "jiǎn yàn", chinese: "检验" }
        ],
        "环境与装饰": [
            { word: "mén zhěn", chinese: "门诊" },
            { word: "jí zhěn shì", chinese: "急诊室" },
            { word: "děng dài qū", chinese: "等待区" },
            { word: "qiáng biāo", chinese: "墙标" },
            { word: "lù dēng", chinese: "路灯" }
        ]
    },
    "公园": {
        "核心角色与设施": [
            { word: "yóu kè", chinese: "游客" },
            { word: "gōng yuán gōng", chinese: "公园管理员" },
            { word: "huā yuán", chinese: "花园" },
            { word: "shuǐ chí", chinese: "水池" },
            { word: "yóu lè chǎng", chinese: "游乐场" }
        ],
        "常见物品/工具": [
            { word: "huā duǒ", chinese: "花朵" },
            { word: "shù yè", chinese: "树叶" },
            { word: "niǎo er", chinese: "鸟儿" },
            { word: "chuí liǔ", chinese: "垂柳" },
            { word: "chén diàn", chinese: "垫子" },
            { word: "huā píng", chinese: "花瓶" },
            { word: "shuǐ tǒng", chinese: "水桶" },
            { word: "sǎo zhou", chinese: "扫帚" }
        ],
        "环境与装饰": [
            { word: "lù jìng", chinese: "路径" },
            { word: "chēng pàng", chinese: "长椅" },
            { word: "dēng lóng", chinese: "灯笼" },
            { word: "dà mén", chinese: "大门" },
            { word: "wéi qiáng", chinese: "围墙" }
        ]
    },
    "学校": {
        "核心角色与设施": [
            { word: "lǎo shī", chinese: "老师" },
            { word: "xué shēng", chinese: "学生" },
            { word: "jiào shì", chinese: "教室" },
            { word: "cāo chǎng", chinese: "操场" },
            { word: "shū fáng", chinese: "书房" }
        ],
        "常见物品/工具": [
            { word: "shū běn", chinese: "书本" },
            { word: "qiān bǐ", chinese: "铅笔" },
            { word: "hēi bǎn", chinese: "黑板" },
            { word: "chén zi", chinese: "尺子" },
            { word: "wén jù hé", chinese: "文具盒" },
            { word: "yùn suàn jī", chinese: "运算器" },
            { word: "dīng zì jī", chinese: "订书机" },
            { word: "jiǎo jiǎn", chinese: "胶卷" }
        ],
        "环境与装饰": [
            { word: "qiáng biǎo", chinese: "墙表" },
            { word: "chāo shù", chinese: "窗帘" },
            { word: "mén pái", chinese: "门牌" },
            { word: "bān zhǎng", chinese: "班长" },
            { word: "zhōng xīn", chinese: "中心" }
        ]
    },
    "动物园": {
        "核心角色与设施": [
            { word: "dòng wù yuán", chinese: "动物园" },
            { word: "guǎn lǐ yuán", chinese: "管理员" },
            { word: "guǎn kè", chinese: "观客" },
            { word: "lǎo hǔ", chinese: "老虎" },
            { word: "shī zi", chinese: "狮子" }
        ],
        "常见物品/工具": [
            { word: "xiǎo niǎo", chinese: "小鸟" },
            { word: "hóu zi", chinese: "猴子" },
            { word: "dà xiàng", chinese: "大象" },
            { word: "hái zì", chinese: "孩子" },
            { word: "xiǎo māo", chinese: "小猫" },
            { word: "jīn yǔ", chinese: "金鱼" },
            { word: "shí wù", chinese: "食物" },
            { word: "shuǐ lóng tóu", chinese: "水龙头" }
        ],
        "环境与装饰": [
            { word: "wài shēng", chinese: "围栏" },
            { word: "qiáng biāo", chinese: "墙标" },
            { word: "tái zi", chinese: "台子" },
            { word: "shù yīn", chinese: "树荫" },
            { word: "chē lù", chinese: "车路" }
        ]
    },
    "餐厅": {
        "核心角色与设施": [
            { word: "chú shī", chinese: "厨师" },
            { word: "fú wù yuán", chinese: "服务员" },
            { word: "cān kè", chinese: "餐客" },
            { word: "cān zhuō", chinese: "餐桌" },
            { word: "chú fáng", chinese: "厨房" }
        ],
        "常见物品/工具": [
            { word: "cài dān", chinese: "菜单" },
            { word: "wǎn pán", chinese: "碗盘" },
            { word: "dāo chā", chinese: "刀叉" },
            { word: "bēi zi", chinese: "杯子" },
            { word: "chá juàn", chinese: "茶卷" },
            { word: "diàn dēng", chinese: "电灯" },
            { word: "huā pén", chinese: "花盆" },
            { word: "yù zì", chinese: "椅子" }
        ],
        "环境与装饰": [
            { word: "chū kǒu", chinese: "出口" },
            { word: "chuàng hu", chinese: "窗户" },
            { word: "qiáng biāo", chinese: "墙标" },
            { word: "dēng guā", chinese: "灯挂" },
            { word: "mén bǎn", chinese: "门板" }
        ]
    },
    "图书馆": {
        "核心角色与设施": [
            { word: "tú shū guǎn", chinese: "图书馆" },
            { word: "tú shū yuán", chinese: "图书员" },
            { word: "dú zhě", chinese: "读者" },
            { word: "shū jià", chinese: "书架" },
            { word: "bàn gōng shì", chinese: "办公室" }
        ],
        "常见物品/工具": [
            { word: "shū běn", chinese: "书本" },
            { word: "bào zhǐ", chinese: "报纸" },
            { word: "zá zhì", chinese: "杂志" },
            { word: "biāo qiān", chinese: "标签" },
            { word: "diàn nǎo", chinese: "电脑" },
            { word: "jī yìn jī", chinese: "打印机" },
            { word: "tú shū zhèng", chinese: "图书证" },
            { word: "dú shū ji", chinese: "读书机" }
        ],
        "环境与装饰": [
            { word: "chuāng liú", chinese: "窗流" },
            { word: "dēng guā", chinese: "灯挂" },
            { word: "mén pái", chinese: "门牌" },
            { word: "qiáng biāo", chinese: "墙标" },
            { word: "dāi yù", chinese: "大鱼" }
        ]
    },
    "消防局": {
        "核心角色与设施": [
            { word: "xiāo fáng yuán", chinese: "消防员" },
            { word: "xiāo fáng chē", chinese: "消防车" },
            { word: "duī cháng", chinese: "队长" },
            { word: "gōng zuò shì", chinese: "工作室" },
            { word: "jī dòng chē", chinese: "机动车" }
        ],
        "常见物品/工具": [
            { word: "miáo lóng dài", chinese: "消防带" },
            { word: "miáo lóng qǐng", chinese: "消防枪" },
            { word: "dù fú", chinese: "制服" },
            { word: "pà zi", chinese: "帽子" },
            { word: "sān jiǎo jià", chinese: "三角架" },
            { word: "miáo guǎn", chinese: "苗管" },
            { word: "bān zhù", chinese: "支柱" },
            { word: "dāng àn", chinese: "挡案" }
        ],
        "环境与装饰": [
            { word: "sī jīng", chinese: "警笛" },
            { word: "dēng lóng", chinese: "灯笼" },
            { word: "mén shuā", chinese: "门刷" },
            { word: "pái zi", chinese: "牌子" },
            { word: "dà mén", chinese: "大门" }
        ]
    }
};

// 页面加载时检查API密钥
document.addEventListener('DOMContentLoaded', function() {
    const apiKey = localStorage.getItem('kieApiKey');
    if (apiKey) {
        document.getElementById('apiKey').value = apiKey;
        updateApiStatus(true);
        document.getElementById('generatorForm').style.display = 'block';
    }
});

// 保存API密钥
function saveApiKey() {
    const apiKey = document.getElementById('apiKey').value.trim();

    if (!apiKey) {
        showError('请输入API密钥');
        return;
    }

    // 验证API密钥格式（简单验证）
    if (apiKey.length < 10) {
        showError('API密钥格式不正确');
        return;
    }

    localStorage.setItem('kieApiKey', apiKey);
    updateApiStatus(true);
    document.getElementById('generatorForm').style.display = 'block';

    // 显示成功提示
    const apiStatus = document.getElementById('apiStatus');
    apiStatus.innerHTML = '<span class="status-indicator">✅</span><span>API密钥已保存</span>';
    apiStatus.classList.add('valid');
}

// 更新API状态
function updateApiStatus(isValid) {
    const apiStatus = document.getElementById('apiStatus');
    if (isValid) {
        apiStatus.innerHTML = '<span class="status-indicator">✅</span><span>API密钥已设置</span>';
        apiStatus.classList.add('valid');
    }
}

// 生成提示词
function generatePrompt() {
    const topic = document.getElementById('topic').value;
    const title = document.getElementById('title').value;

    if (!topic || !title) {
        showError('请填写完整的信息');
        return;
    }

    const vocabulary = vocabularyDatabase[topic];
    if (!vocabulary) {
        showError('暂不支持该主题，请选择其他主题');
        return;
    }

    // 构建提示词
    const prompt = buildPrompt(topic, title, vocabulary);

    // 显示提示词预览
    document.getElementById('promptContent').textContent = prompt;
    document.getElementById('promptPreview').style.display = 'block';

    // 滚动到预览区域
    document.getElementById('promptPreview').scrollIntoView({ behavior: 'smooth' });
}

// 构建提示词
function buildPrompt(topic, title, vocabulary) {
    const coreWords = vocabulary["核心角色与设施"].slice(0, 5).map(item =>
        `${item.word} ${item.chinese}`
    ).join(', ');

    const itemWords = vocabulary["常见物品/工具"].slice(0, 8).map(item =>
        `${item.word} ${item.chinese}`
    ).join(', ');

    const environmentWords = vocabulary["环境与装饰"].slice(0, 5).map(item =>
        `${item.word} ${item.chinese}`
    ).join(', ');

    const fullPrompt = `请生成一张儿童识字小报《${topic}》，竖版 A4，学习小报版式，适合 5–9 岁孩子 认字与看图识物。

# 一、小报标题区（顶部）
**顶部居中大标题**：《${title}》
* **风格**：十字小报 / 儿童学习报感
* **文本要求**：大字、醒目、卡通手写体、彩色描边
* **装饰**：周围添加与 ${topic} 相关的贴纸风装饰，颜色鲜艳

# 二、小报主体（中间主画面）
画面中心是一幅 **卡通插画风的「${topic}」场景**：
* **整体气氛**：明亮、温暖、积极
* **构图**：物体边界清晰，方便对应文字，不要过于拥挤。

**场景分区与核心内容**
1.  **核心区域 A（主要对象）**：表现 ${topic} 的核心活动。
2.  **核心区域 B（配套设施）**：展示相关的工具或物品。
3.  **核心区域 C（环境背景）**：体现环境特征（如墙面、指示牌等）。

**主题人物**
* **角色**：1 位可爱卡通人物（职业/身份：与 ${topic} 匹配）。
* **动作**：正在进行与场景相关的自然互动。

# 三、必画物体与识字清单（Generated Content）

**请务必在画面中清晰绘制以下物体，并为其预留贴标签的位置：**

**1. 核心角色与设施：**
${coreWords}

**2. 常见物品/工具：**
${itemWords}

**3. 环境与装饰：**
${environmentWords}

*(注意：画面中的物体数量不限于此，但以上列表必须作为重点描绘对象)*

# 四、识字标注规则
对上述清单中的物体，贴上中文识字标签：
* **格式**：两行制（第一行拼音带声调，第二行简体汉字）。
* **样式**：彩色小贴纸风格，白底黑字或深色字，清晰可读。
* **排版**：标签靠近对应的物体，不遮挡主体。

# 五、画风参数
* **风格**：儿童绘本风 + 识字小报风
* **色彩**：高饱和、明快、温暖 (High Saturation, Warm Tone)
* **质量**：8k resolution, high detail, vector illustration style, clean lines.`;

    return fullPrompt;
}

// 生成图片
async function generateImage() {
    const apiKey = localStorage.getItem('kieApiKey');
    const prompt = document.getElementById('promptContent').textContent;

    if (!apiKey) {
        showError('请先设置API密钥');
        return;
    }

    // 显示加载状态
    document.getElementById('loading').style.display = 'block';
    document.getElementById('promptPreview').style.display = 'none';
    document.getElementById('result').style.display = 'none';

    try {
        // 创建任务
        const response = await fetch('https://api.kie.ai/api/v1/jobs/createTask', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: 'nano-banana-pro',
                input: {
                    prompt: prompt,
                    aspect_ratio: '4:3',
                    resolution: '1K',
                    output_format: 'png'
                }
            })
        });

        const data = await response.json();

        if (data.code !== 200) {
            throw new Error(data.msg || '创建任务失败');
        }

        const taskId = data.data.taskId;
        await pollTaskStatus(taskId, apiKey);

    } catch (error) {
        showError(error.message);
    } finally {
        document.getElementById('loading').style.display = 'none';
    }
}

// 轮询任务状态
async function pollTaskStatus(taskId, apiKey) {
    const maxAttempts = 60; // 最多轮询60次
    let attempts = 0;

    const poll = async () => {
        try {
            const response = await fetch(`https://api.kie.ai/api/v1/jobs/recordInfo?taskId=${taskId}`, {
                headers: {
                    'Authorization': `Bearer ${apiKey}`
                }
            });

            const data = await response.json();

            if (data.code !== 200) {
                throw new Error(data.msg || '查询任务状态失败');
            }

            const taskState = data.data.state;

            if (taskState === 'success') {
                const resultData = JSON.parse(data.data.resultJson);
                const imageUrl = resultData.resultUrls[0];

                // 显示结果
                document.getElementById('generatedImage').src = imageUrl;
                document.getElementById('result').style.display = 'block';

                // 滚动到结果区域
                document.getElementById('result').scrollIntoView({ behavior: 'smooth' });

                // 保存图片URL以便下载
                window.currentImageUrl = imageUrl;
            } else if (taskState === 'fail') {
                throw new Error(data.data.failMsg || '图片生成失败');
            } else {
                // 继续等待
                attempts++;
                if (attempts >= maxAttempts) {
                    throw new Error('生成超时，请重试');
                }
                setTimeout(poll, 2000); // 每2秒查询一次
            }

        } catch (error) {
            throw error;
        }
    };

    await poll();
}

// 下载图片
function downloadImage() {
    if (!window.currentImageUrl) {
        showError('没有可下载的图片');
        return;
    }

    const link = document.createElement('a');
    link.href = window.currentImageUrl;
    link.download = `识字小报_${new Date().getTime()}.png`;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// 重置表单
function resetForm() {
    document.getElementById('topic').value = '';
    document.getElementById('title').value = '';
    document.getElementById('promptPreview').style.display = 'none';
    document.getElementById('result').style.display = 'none';
    window.currentImageUrl = '';
}

// 显示错误
function showError(message) {
    const errorDiv = document.getElementById('error');
    const errorMessage = document.getElementById('errorMessage');
    errorMessage.textContent = message;
    errorDiv.style.display = 'block';

    // 滚动到错误信息
    errorDiv.scrollIntoView({ behavior: 'smooth' });
}

// 隐藏错误
function hideError() {
    document.getElementById('error').style.display = 'none';
}