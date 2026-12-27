import type { Catalog } from '../registry';

/** Simplified Chinese – templates. */
export default {
  'Geladen: {forms} Formulare, {workflows} Workflows, {articles} Hilfe-Artikel, {routines} Routinen': '已加载：{forms} 个表单、{workflows} 个工作流、{articles} 篇帮助文章、{routines} 个例行任务',
  'Nicht alles ging: {list}': '部分未成功：{list}',
  'Vorlagen von {brand}': '{brand} 提供的模板',
  'Fertige Startpakete für eine ganze Firma – mit einem Klick in einen Sub-Account geladen. Workflows kommen als Entwurf, Hilfe-Artikel als Entwurf.': '面向整个公司的现成入门包，一键加载到子账户。工作流和帮助文章会以草稿形式加载。',
  'hier geladen': '已加载',
  '{pipelines} Pipelines · {forms} Formulare · {workflows} Workflows · {templates} E-Mail-Vorlagen · {articles} Hilfe-Artikel · {dashboards} Dashboard · {routines} Routinen': '{pipelines} 个销售管道 · {forms} 个表单 · {workflows} 个工作流 · {templates} 个邮件模板 · {articles} 篇帮助文章 · {dashboards} 个仪表板 · {routines} 个例行任务',
  'In Sub-Account laden': '加载到子账户',
  '„{name}“ laden': '加载“{name}”',
  'Abbrechen': '取消',
  'Lädt …': '正在加载…',
  'Laden': '加载',
  'Fügt alles als Kopie hinzu. Bestehendes bleibt unverändert; ein leerer Sub-Account bekommt statt der Standard-Pipeline die drei Pipelines der Vorlage.': '所有内容都会以副本形式添加，现有内容保持不变；空的子账户将获得模板中的三条销售管道，而不是默认销售管道。',
  'Ziel-Sub-Account': '目标子账户',
  'Workflows gleich aktivieren (sonst als Entwurf – empfohlen, bis E-Mail-Versand und Texte geprüft sind)': '立即启用工作流（否则保存为草稿，建议在邮件发送和文本检查完毕前保持草稿）',
  'Diese Vorlage ist hier schon geladen – ein zweites Mal legt alles doppelt an.': '此模板已加载到这里，再次加载会产生重复内容。',
  'Pipelines': '销售管道',
  'Formulare': '表单',
  'Workflows': '工作流',
} satisfies Catalog;
