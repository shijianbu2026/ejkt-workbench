# 第二课堂工作台

纯静态网站，不需要服务器。本地预览：双击 index.html 即可。

## 换成真实信息

所有文字内容都在 js/data.js 一个文件里：联系人（姓名、职务、班别、电话、邮箱）、部门邮箱、邮箱提示语（mailNote）、通知公告、办事流程、常见问题。改完保存，刷新页面就生效，不需要改 HTML。

常见问题（faq）显示在办事流程页的第四个标签里，直接在 data.js 的 faq 数组里增删即可。

联系人卡片目前是 3 人一行。如果以后增减人数，只要在 data.js 的 contacts 里增删条目即可，排版会自动适应。

## 放长视频

1. 把视频命名为 tutorial.mp4，放进 assets/video 文件夹，页面会直接播放。
2. GitHub 仓库单个文件不能超过 100 MB，超过的话先压缩：
   ffmpeg -i 原视频.mp4 -vf scale=-2:720 -c:v libx264 -crf 28 -c:a aac -b:a 96k tutorial.mp4
3. 仍然太大时，把视频传到视频网站，在 data.js 里把 video.type 改成 embed，并填写 video.embedUrl（视频网站提供的嵌入地址）。章节按钮只对本地视频有效。
4. data.js 里的 video.external 是备用的外部观看链接，记得换成真实地址。

## 换模板

templates 文件夹里现在是四份正式表格：

- t1-apply.docx 活动申请表
- t2-plan.docx 活动策划案
- t3-supplement.docx 第二课堂活动时长补录申请表
- t4-labor.docx 附件1：劳动教育活动时长申请证明材料表

以后表格更新时，用同名的新文件覆盖即可。在线预览用的是同名 PDF，所以需要同时更新 PDF（Word 里选择另存为 PDF 即可）。如果文件大小变化较大，顺手改一下 data.js 里对应的 size 字段。

## 搜索引擎收录

六个页面的 head 里都有 `<meta name='robots' content='noindex,nofollow,noarchive'>`，正规搜索引擎读到后不会收录页面、也不会保留快照。根目录另有 robots.txt。

注意两点：一是恶意爬虫不理会这两项设置，页面本身仍然是公开可访问的；二是 robots.txt 只在域名根目录才会被读取，如果仓库名不是「用户名.github.io」，网址会带一层子目录，这时 robots.txt 实际不生效，真正起作用的是页面里的 meta 标记。

## 以后上线（GitHub Pages）

把整个文件夹上传到 GitHub 仓库，在仓库 Settings 的 Pages 里选择主分支根目录，几分钟后就能通过 GitHub 提供的链接访问。以后要改内容，改完文件重新上传即可，链接不变，一两分钟后自动更新。
