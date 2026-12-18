# Component & API Reference

Auto-generated from `pydataui/__init__.py` exports (v2.26.1) — this table cannot drift from the code. Import anything below with `from pydataui import <Name>` unless noted. Procedural `pdu.*` functions are listed under *Procedural DX* in the Quick Reference.

**407 public exports.**

## `.ai`

| Name | Import path |
|---|---|
| `StreamChat` | `pydataui.ai.StreamChat` |
| `ai_citation` | `pydataui.ai.ai_citation` |
| `ai_component` | `pydataui.ai.ai_component` |
| `ai_token` | `pydataui.ai.ai_token` |
| `ai_tool_call` | `pydataui.ai.ai_tool_call` |

## `.app`

| Name | Import path |
|---|---|
| `App` | `pydataui.app.App` |

## `.auth`

| Name | Import path |
|---|---|
| `APIKey` | `pydataui.auth.APIKey` |
| `AuthManager` | `pydataui.auth.AuthManager` |
| `GitHubOAuth` | `pydataui.auth.GitHubOAuth` |
| `GoogleOAuth` | `pydataui.auth.GoogleOAuth` |
| `LoginState` | `pydataui.auth.LoginState` |
| `OAuthProvider` | `pydataui.auth.OAuthProvider` |
| `OIDCProvider` | `pydataui.auth.OIDCProvider` |
| `Role` | `pydataui.auth.Role` |
| `User` | `pydataui.auth.User` |
| `current_user` | `pydataui.auth.current_user` |
| `require_api_key` | `pydataui.auth.require_api_key` |
| `require_auth` | `pydataui.auth.require_auth` |
| `require_role` | `pydataui.auth.require_role` |

## `.channels`

| Name | Import path |
|---|---|
| `ChannelHub` | `pydataui.channels.ChannelHub` |

## `.client_runtime`

| Name | Import path |
|---|---|
| `ClientState` | `pydataui.client_runtime.ClientState` |
| `client_computed` | `pydataui.client_runtime.client_computed` |
| `client_when` | `pydataui.client_runtime.client_when` |

## `.compiler.native`

| Name | Import path |
|---|---|
| `NativeRenderer` | `pydataui.compiler.native.NativeRenderer` |
| `NativeWidgetNode` | `pydataui.compiler.native.NativeWidgetNode` |
| `compile_native` | `pydataui.compiler.native.compile_native` |

## `.components`

| Name | Import path |
|---|---|
| `components` | `pydataui.components` |

## `.components.advanced`

| Name | Import path |
|---|---|
| `Chat` | `pydataui.components.advanced.Chat` |
| `CodeEditor` | `pydataui.components.advanced.CodeEditor` |
| `Markdown` | `pydataui.components.advanced.Markdown` |
| `PromptChips` | `pydataui.components.advanced.PromptChips` |
| `ThinkingBlock` | `pydataui.components.advanced.ThinkingBlock` |

## `.components.base`

| Name | Import path |
|---|---|
| `Component` | `pydataui.components.base.Component` |
| `Html` | `pydataui.components.base.Html` |
| `RawHtml` | `pydataui.components.base.RawHtml` |

## `.components.charts`

| Name | Import path |
|---|---|
| `BarChart` | `pydataui.components.charts.BarChart` |
| `DoughnutChart` | `pydataui.components.charts.DoughnutChart` |
| `LineChart` | `pydataui.components.charts.LineChart` |
| `PieChart` | `pydataui.components.charts.PieChart` |
| `Sparkline` | `pydataui.components.charts.Sparkline` |

## `.components.data_display`

| Name | Import path |
|---|---|
| `Avatar` | `pydataui.components.data_display.Avatar` |
| `Badge` | `pydataui.components.data_display.Badge` |
| `DataTable` | `pydataui.components.data_display.DataTable` |
| `DescriptionList` | `pydataui.components.data_display.DescriptionList` |
| `KeyValue` | `pydataui.components.data_display.KeyValue` |
| `List` | `pydataui.components.data_display.List` |
| `ListItem` | `pydataui.components.data_display.ListItem` |
| `SortableList` | `pydataui.components.data_display.SortableList` |
| `Stat` | `pydataui.components.data_display.Stat` |
| `Table` | `pydataui.components.data_display.Table` |
| `Tag` | `pydataui.components.data_display.Tag` |
| `Tooltip` | `pydataui.components.data_display.Tooltip` |
| `sniff_tabular_data` | `pydataui.components.data_display.sniff_tabular_data` |

## `.components.data_science`

| Name | Import path |
|---|---|
| `ConfusionMatrix` | `pydataui.components.data_science.ConfusionMatrix` |
| `DataFrameTable` | `pydataui.components.data_science.DataFrameTable` |
| `DataTimeline` | `pydataui.components.data_science.DataTimeline` |
| `FeatureImportance` | `pydataui.components.data_science.FeatureImportance` |
| `FileDownload` | `pydataui.components.data_science.FileDownload` |
| `JSONViewer` | `pydataui.components.data_science.JSONViewer` |
| `MetricCard` | `pydataui.components.data_science.MetricCard` |
| `ModelMetrics` | `pydataui.components.data_science.ModelMetrics` |
| `PipelineStatus` | `pydataui.components.data_science.PipelineStatus` |
| `PlotlyChart` | `pydataui.components.data_science.PlotlyChart` |
| `SQLEditor` | `pydataui.components.data_science.SQLEditor` |
| `SchemaViewer` | `pydataui.components.data_science.SchemaViewer` |
| `VirtualTable` | `pydataui.components.data_science.VirtualTable` |

## `.components.feedback`

| Name | Import path |
|---|---|
| `Alert` | `pydataui.components.feedback.Alert` |
| `Empty` | `pydataui.components.feedback.Empty` |
| `Loader` | `pydataui.components.feedback.Loader` |
| `Progress` | `pydataui.components.feedback.Progress` |
| `Skeleton` | `pydataui.components.feedback.Skeleton` |
| `Spinner` | `pydataui.components.feedback.Spinner` |
| `Toast` | `pydataui.components.feedback.Toast` |

## `.components.forms`

| Name | Import path |
|---|---|
| `Button` | `pydataui.components.forms.Button` |
| `Checkbox` | `pydataui.components.forms.Checkbox` |
| `Combobox` | `pydataui.components.forms.Combobox` |
| `DatePicker` | `pydataui.components.forms.DatePicker` |
| `FileUpload` | `pydataui.components.forms.FileUpload` |
| `Form` | `pydataui.components.forms.Form` |
| `Input` | `pydataui.components.forms.Input` |
| `Radio` | `pydataui.components.forms.Radio` |
| `RadioGroup` | `pydataui.components.forms.RadioGroup` |
| `Select` | `pydataui.components.forms.Select` |
| `Slider` | `pydataui.components.forms.Slider` |
| `Switch` | `pydataui.components.forms.Switch` |
| `TextArea` | `pydataui.components.forms.TextArea` |

## `.components.layout`

| Name | Import path |
|---|---|
| `BentoCard` | `pydataui.components.layout.BentoCard` |
| `BentoGrid` | `pydataui.components.layout.BentoGrid` |
| `Box` | `pydataui.components.layout.Box` |
| `Card` | `pydataui.components.layout.Card` |
| `Center` | `pydataui.components.layout.Center` |
| `Col` | `pydataui.components.layout.Col` |
| `Container` | `pydataui.components.layout.Container` |
| `Divider` | `pydataui.components.layout.Divider` |
| `Flex` | `pydataui.components.layout.Flex` |
| `Grid` | `pydataui.components.layout.Grid` |
| `HStack` | `pydataui.components.layout.HStack` |
| `Row` | `pydataui.components.layout.Row` |
| `Spacer` | `pydataui.components.layout.Spacer` |
| `Stack` | `pydataui.components.layout.Stack` |
| `VStack` | `pydataui.components.layout.VStack` |

## `.components.media`

| Name | Import path |
|---|---|
| `Audio` | `pydataui.components.media.Audio` |
| `Icon` | `pydataui.components.media.Icon` |
| `Image` | `pydataui.components.media.Image` |
| `Video` | `pydataui.components.media.Video` |

## `.components.navigation`

| Name | Import path |
|---|---|
| `Accordion` | `pydataui.components.navigation.Accordion` |
| `AccordionItem` | `pydataui.components.navigation.AccordionItem` |
| `Breadcrumb` | `pydataui.components.navigation.Breadcrumb` |
| `Menu` | `pydataui.components.navigation.Menu` |
| `NavLink` | `pydataui.components.navigation.NavLink` |
| `Navbar` | `pydataui.components.navigation.Navbar` |
| `Pagination` | `pydataui.components.navigation.Pagination` |
| `Tab` | `pydataui.components.navigation.Tab` |
| `Tabs` | `pydataui.components.navigation.Tabs` |
| `ThemePicker` | `pydataui.components.navigation.ThemePicker` |

## `.components.overlay`

| Name | Import path |
|---|---|
| `Drawer` | `pydataui.components.overlay.Drawer` |
| `Dropdown` | `pydataui.components.overlay.Dropdown` |
| `Modal` | `pydataui.components.overlay.Modal` |
| `Popover` | `pydataui.components.overlay.Popover` |

## `.components.shadcn`

| Name | Import path |
|---|---|
| `ShadAccordion` | `pydataui.components.shadcn.ShadAccordion` |
| `ShadAlert` | `pydataui.components.shadcn.ShadAlert` |
| `ShadAvatar` | `pydataui.components.shadcn.ShadAvatar` |
| `ShadBadge` | `pydataui.components.shadcn.ShadBadge` |
| `ShadButton` | `pydataui.components.shadcn.ShadButton` |
| `ShadCard` | `pydataui.components.shadcn.ShadCard` |
| `ShadDialog` | `pydataui.components.shadcn.ShadDialog` |
| `ShadHoverCard` | `pydataui.components.shadcn.ShadHoverCard` |
| `ShadLabel` | `pydataui.components.shadcn.ShadLabel` |
| `ShadProgress` | `pydataui.components.shadcn.ShadProgress` |
| `ShadScrollArea` | `pydataui.components.shadcn.ShadScrollArea` |
| `ShadSelect` | `pydataui.components.shadcn.ShadSelect` |
| `ShadSeparator` | `pydataui.components.shadcn.ShadSeparator` |
| `ShadSheet` | `pydataui.components.shadcn.ShadSheet` |
| `ShadSkeleton` | `pydataui.components.shadcn.ShadSkeleton` |
| `ShadSwitch` | `pydataui.components.shadcn.ShadSwitch` |
| `ShadTable` | `pydataui.components.shadcn.ShadTable` |
| `ShadTabs` | `pydataui.components.shadcn.ShadTabs` |
| `ShadTextarea` | `pydataui.components.shadcn.ShadTextarea` |
| `ShadToast` | `pydataui.components.shadcn.ShadToast` |

## `.components.typography`

| Name | Import path |
|---|---|
| `Blockquote` | `pydataui.components.typography.Blockquote` |
| `Code` | `pydataui.components.typography.Code` |
| `Heading` | `pydataui.components.typography.Heading` |
| `Label` | `pydataui.components.typography.Label` |
| `Link` | `pydataui.components.typography.Link` |
| `Paragraph` | `pydataui.components.typography.Paragraph` |
| `Text` | `pydataui.components.typography.Text` |

## `.config`

| Name | Import path |
|---|---|
| `AppConfig` | `pydataui.config.AppConfig` |

## `.cron`

| Name | Import path |
|---|---|
| `CronJob` | `pydataui.cron.CronJob` |
| `CronScheduler` | `pydataui.cron.CronScheduler` |

## `.db`

| Name | Import path |
|---|---|
| `Model` | `pydataui.db.Model` |
| `TableRepository` | `pydataui.db.TableRepository` |
| `migrate_models` | `pydataui.db.migrate_models` |

## `.dx`

| Name | Import path |
|---|---|
| `ClientRef` | `pydataui.dx.ClientRef` |
| `abort_not_found` | `pydataui.dx.abort_not_found` |
| `accordion` | `pydataui.dx.accordion` |
| `admin` | `pydataui.dx.admin` |
| `ai_stream` | `pydataui.dx.ai_stream` |
| `area_chart` | `pydataui.dx.area_chart` |
| `audio` | `pydataui.dx.audio` |
| `background` | `pydataui.dx.background` |
| `badge` | `pydataui.dx.badge` |
| `bar_chart` | `pydataui.dx.bar_chart` |
| `bento_card` | `pydataui.dx.bento_card` |
| `bento_grid` | `pydataui.dx.bento_grid` |
| `box` | `pydataui.dx.box` |
| `breadcrumb` | `pydataui.dx.breadcrumb` |
| `broadcast` | `pydataui.dx.broadcast` |
| `button` | `pydataui.dx.button` |
| `cache_data` | `pydataui.dx.cache_data` |
| `cache_resource` | `pydataui.dx.cache_resource` |
| `cancel_task` | `pydataui.dx.cancel_task` |
| `canvas` | `pydataui.dx.canvas` |
| `caption` | `pydataui.dx.caption` |
| `card` | `pydataui.dx.card` |
| `channel` | `pydataui.dx.channel` |
| `chat` | `pydataui.dx.chat` |
| `chat_input` | `pydataui.dx.chat_input` |
| `chat_message` | `pydataui.dx.chat_message` |
| `checkbox` | `pydataui.dx.checkbox` |
| `client_dataset` | `pydataui.dx.client_dataset` |
| `client_each` | `pydataui.dx.client_each` |
| `client_list` | `pydataui.dx.client_list` |
| `client_ref` | `pydataui.dx.client_ref` |
| `client_state` | `pydataui.dx.client_state` |
| `client_toggle` | `pydataui.dx.client_toggle` |
| `code` | `pydataui.dx.code` |
| `code_editor` | `pydataui.dx.code_editor` |
| `col` | `pydataui.dx.col` |
| `column` | `pydataui.dx.column` |
| `columns` | `pydataui.dx.columns` |
| `combobox` | `pydataui.dx.combobox` |
| `command_palette` | `pydataui.dx.command_palette` |
| `container` | `pydataui.dx.container` |
| `cookies` | `pydataui.dx.cookies` |
| `create_user` | `pydataui.dx.create_user` |
| `cron` | `pydataui.dx.cron` |
| `data_editor` | `pydataui.dx.data_editor` |
| `dataframe` | `pydataui.dx.dataframe` |
| `date_input` | `pydataui.dx.date_input` |
| `date_range_picker` | `pydataui.dx.date_range_picker` |
| `dialog` | `pydataui.dx.dialog` |
| `disable_draft_mode` | `pydataui.dx.disable_draft_mode` |
| `divider` | `pydataui.dx.divider` |
| `download_button` | `pydataui.dx.download_button` |
| `dx` | `pydataui.dx` |
| `empty` | `pydataui.dx.empty` |
| `empty_state` | `pydataui.dx.empty_state` |
| `enable_draft_mode` | `pydataui.dx.enable_draft_mode` |
| `enable_oauth` | `pydataui.dx.enable_oauth` |
| `error` | `pydataui.dx.error` |
| `error_page` | `pydataui.dx.error_page` |
| `expander` | `pydataui.dx.expander` |
| `file_uploader` | `pydataui.dx.file_uploader` |
| `flex` | `pydataui.dx.flex` |
| `font` | `pydataui.dx.font` |
| `footer` | `pydataui.dx.footer` |
| `form` | `pydataui.dx.form` |
| `form_submit_button` | `pydataui.dx.form_submit_button` |
| `fragment` | `pydataui.dx.fragment` |
| `get_app` | `pydataui.dx.get_app` |
| `get_default_app` | `pydataui.dx.get_default_app` |
| `get_fastapi` | `pydataui.dx.get_fastapi` |
| `get_form_errors` | `pydataui.dx.get_form_errors` |
| `get_locale` | `pydataui.dx.get_locale` |
| `get_task` | `pydataui.dx.get_task` |
| `get_value` | `pydataui.dx.get_value` |
| `grid` | `pydataui.dx.grid` |
| `header` | `pydataui.dx.header` |
| `headers` | `pydataui.dx.headers` |
| `hero` | `pydataui.dx.hero` |
| `image` | `pydataui.dx.image` |
| `infinite_scroll` | `pydataui.dx.infinite_scroll` |
| `info` | `pydataui.dx.info` |
| `input` | `pydataui.dx.input` |
| `is_authenticated` | `pydataui.dx.is_authenticated` |
| `is_draft_mode` | `pydataui.dx.is_draft_mode` |
| `issue_magic_link` | `pydataui.dx.issue_magic_link` |
| `json` | `pydataui.dx.json` |
| `line_chart` | `pydataui.dx.line_chart` |
| `link` | `pydataui.dx.link` |
| `link_button` | `pydataui.dx.link_button` |
| `live_channel` | `pydataui.dx.live_channel` |
| `loader` | `pydataui.dx.loader` |
| `login` | `pydataui.dx.login` |
| `login_page` | `pydataui.dx.login_page` |
| `logout` | `pydataui.dx.logout` |
| `markdown` | `pydataui.dx.markdown` |
| `marquee` | `pydataui.dx.marquee` |
| `metric` | `pydataui.dx.metric` |
| `migrate` | `pydataui.dx.migrate` |
| `model_viewer` | `pydataui.dx.model_viewer` |
| `mount_static` | `pydataui.dx.mount_static` |
| `multiselect` | `pydataui.dx.multiselect` |
| `navbar` | `pydataui.dx.navbar` |
| `navigation` | `pydataui.dx.navigation` |
| `not_found` | `pydataui.dx.not_found` |
| `number_input` | `pydataui.dx.number_input` |
| `offline_banner` | `pydataui.dx.offline_banner` |
| `og_image_url` | `pydataui.dx.og_image_url` |
| `outlet` | `pydataui.dx.outlet` |
| `outlet_link` | `pydataui.dx.outlet_link` |
| `overlay` | `pydataui.dx.overlay` |
| `page` | `pydataui.dx.page` |
| `page_link` | `pydataui.dx.page_link` |
| `password_input` | `pydataui.dx.password_input` |
| `pathname` | `pydataui.dx.pathname` |
| `pinned` | `pydataui.dx.pinned` |
| `plotly_chart` | `pydataui.dx.plotly_chart` |
| `popover` | `pydataui.dx.popover` |
| `pricing_card` | `pydataui.dx.pricing_card` |
| `progress` | `pydataui.dx.progress` |
| `prompt_chips` | `pydataui.dx.prompt_chips` |
| `protect` | `pydataui.dx.protect` |
| `pyplot` | `pydataui.dx.pyplot` |
| `query_state` | `pydataui.dx.query_state` |
| `radio` | `pydataui.dx.radio` |
| `read_csv` | `pydataui.dx.read_csv` |
| `redirect` | `pydataui.dx.redirect` |
| `repeater` | `pydataui.dx.repeater` |
| `request_cache` | `pydataui.dx.request_cache` |
| `rerun` | `pydataui.dx.rerun` |
| `reset` | `pydataui.dx.reset` |
| `revalidate_path` | `pydataui.dx.revalidate_path` |
| `revalidate_tag` | `pydataui.dx.revalidate_tag` |
| `robots` | `pydataui.dx.robots` |
| `route_middleware` | `pydataui.dx.route_middleware` |
| `row` | `pydataui.dx.row` |
| `run` | `pydataui.dx.run` |
| `scatter_chart` | `pydataui.dx.scatter_chart` |
| `scroll_container` | `pydataui.dx.scroll_container` |
| `scrollable` | `pydataui.dx.scrollable` |
| `search_input` | `pydataui.dx.search_input` |
| `selectbox` | `pydataui.dx.selectbox` |
| `session_state` | `pydataui.dx.session_state` |
| `set_page_config` | `pydataui.dx.set_page_config` |
| `sidebar` | `pydataui.dx.sidebar` |
| `sitemap` | `pydataui.dx.sitemap` |
| `skeleton` | `pydataui.dx.skeleton` |
| `slider` | `pydataui.dx.slider` |
| `sortable_list` | `pydataui.dx.sortable_list` |
| `spacer` | `pydataui.dx.spacer` |
| `sparkline` | `pydataui.dx.sparkline` |
| `spinner` | `pydataui.dx.spinner` |
| `stat_card` | `pydataui.dx.stat_card` |
| `static_page` | `pydataui.dx.static_page` |
| `status` | `pydataui.dx.status` |
| `stop` | `pydataui.dx.stop` |
| `stream_chat` | `pydataui.dx.stream_chat` |
| `subheader` | `pydataui.dx.subheader` |
| `success` | `pydataui.dx.success` |
| `suspense` | `pydataui.dx.suspense` |
| `switch` | `pydataui.dx.switch` |
| `switch_page` | `pydataui.dx.switch_page` |
| `t` | `pydataui.dx.t` |
| `table` | `pydataui.dx.table` |
| `tabs` | `pydataui.dx.tabs` |
| `task_progress` | `pydataui.dx.task_progress` |
| `task_status` | `pydataui.dx.task_status` |
| `text` | `pydataui.dx.text` |
| `text_area` | `pydataui.dx.text_area` |
| `text_input` | `pydataui.dx.text_input` |
| `textarea` | `pydataui.dx.textarea` |
| `theme_picker` | `pydataui.dx.theme_picker` |
| `theme_toggle` | `pydataui.dx.theme_toggle` |
| `thinking` | `pydataui.dx.thinking` |
| `time_input` | `pydataui.dx.time_input` |
| `title` | `pydataui.dx.title` |
| `toast` | `pydataui.dx.toast` |
| `toggle` | `pydataui.dx.toggle` |
| `tooltip` | `pydataui.dx.tooltip` |
| `value` | `pydataui.dx.value` |
| `video` | `pydataui.dx.video` |
| `virtual_table` | `pydataui.dx.virtual_table` |
| `warning` | `pydataui.dx.warning` |
| `wizard` | `pydataui.dx.wizard` |
| `write` | `pydataui.dx.write` |
| `write_stream` | `pydataui.dx.write_stream` |

## `.exceptions`

| Name | Import path |
|---|---|
| `APIError` | `pydataui.exceptions.APIError` |
| `AuthenticationThrottledError` | `pydataui.exceptions.AuthenticationThrottledError` |
| `ComponentError` | `pydataui.exceptions.ComponentError` |
| `ConcurrencyError` | `pydataui.exceptions.ConcurrencyError` |
| `ConfigError` | `pydataui.exceptions.ConfigError` |
| `EventError` | `pydataui.exceptions.EventError` |
| `PyDataUIError` | `pydataui.exceptions.PyDataUIError` |
| `RenderError` | `pydataui.exceptions.RenderError` |
| `SessionError` | `pydataui.exceptions.SessionError` |
| `StateError` | `pydataui.exceptions.StateError` |

## `.html`

| Name | Import path |
|---|---|
| `html` | `pydataui.html` |

## `.islands`

| Name | Import path |
|---|---|
| `CanvasBoard` | `pydataui.islands.CanvasBoard` |
| `IslandComponent` | `pydataui.islands.IslandComponent` |
| `build_islands` | `pydataui.islands.build_islands` |
| `island` | `pydataui.islands.island` |
| `register_inline_island` | `pydataui.islands.register_inline_island` |

## `.mount`

| Name | Import path |
|---|---|
| `mount` | `pydataui.mount.mount` |

## `.redis_backend`

| Name | Import path |
|---|---|
| `RedisAuthStore` | `pydataui.redis_backend.RedisAuthStore` |
| `RedisSessionStore` | `pydataui.redis_backend.RedisSessionStore` |
| `RedisSharedCache` | `pydataui.redis_backend.RedisSharedCache` |

## `.responses`

| Name | Import path |
|---|---|
| `HTMLResponse` | `pydataui.responses.HTMLResponse` |
| `JSONResponse` | `pydataui.responses.JSONResponse` |
| `PlainTextResponse` | `pydataui.responses.PlainTextResponse` |
| `RedirectResponse` | `pydataui.responses.RedirectResponse` |
| `Response` | `pydataui.responses.Response` |
| `StreamingResponse` | `pydataui.responses.StreamingResponse` |

## `.shadcn`

| Name | Import path |
|---|---|
| `DashboardLayout` | `pydataui.shadcn.DashboardLayout` |
| `Header` | `pydataui.shadcn.Header` |
| `NavGroup` | `pydataui.shadcn.NavGroup` |
| `NavItem` | `pydataui.shadcn.NavItem` |
| `ShadForm` | `pydataui.shadcn.ShadForm` |
| `Sidebar` | `pydataui.shadcn.Sidebar` |
| `create_shadcn_component` | `pydataui.shadcn.create_shadcn_component` |
| `from_html` | `pydataui.shadcn.from_html` |
| `from_jsx` | `pydataui.shadcn.from_jsx` |
| `shadcn` | `pydataui.shadcn` |

## `.shell`

| Name | Import path |
|---|---|
| `JNIBridge` | `pydataui.shell.JNIBridge` |
| `dispatch_in_process` | `pydataui.shell.dispatch_in_process` |
| `get_preview_html` | `pydataui.shell.get_preview_html` |
| `init_capacitor` | `pydataui.shell.init_capacitor` |
| `init_tauri` | `pydataui.shell.init_tauri` |
| `open_desktop_window` | `pydataui.shell.open_desktop_window` |

## `.state`

| Name | Import path |
|---|---|
| `EventHandler` | `pydataui.state.EventHandler` |
| `NotFoundSignal` | `pydataui.state.NotFoundSignal` |
| `ProceduralState` | `pydataui.state.ProceduralState` |
| `State` | `pydataui.state.State` |
| `StateVar` | `pydataui.state.StateVar` |
| `StateVarRef` | `pydataui.state.StateVarRef` |
| `reactive_state` | `pydataui.state.reactive_state` |
| `state` | `pydataui.state.state` |

## `.storage`

| Name | Import path |
|---|---|
| `BaseAuthStore` | `pydataui.storage.BaseAuthStore` |
| `BaseSessionStore` | `pydataui.storage.BaseSessionStore` |
| `Database` | `pydataui.storage.Database` |
| `MemoryAuthStore` | `pydataui.storage.MemoryAuthStore` |
| `MemorySessionStore` | `pydataui.storage.MemorySessionStore` |
| `PostgresAuthStore` | `pydataui.storage.PostgresAuthStore` |
| `PostgresSessionStore` | `pydataui.storage.PostgresSessionStore` |
| `SQLiteAuthStore` | `pydataui.storage.SQLiteAuthStore` |
| `SQLiteSessionStore` | `pydataui.storage.SQLiteSessionStore` |
| `create_auth_store` | `pydataui.storage.create_auth_store` |
| `create_session_store` | `pydataui.storage.create_session_store` |
| `parse_storage_backend` | `pydataui.storage.parse_storage_backend` |
| `parse_storage_path` | `pydataui.storage.parse_storage_path` |

## `.styling.theme`

| Name | Import path |
|---|---|
| `CURATED_THEMES` | `pydataui.styling.theme.CURATED_THEMES` |
| `list_themes` | `pydataui.styling.theme.list_themes` |

## `.templates`

| Name | Import path |
|---|---|
| `templates` | `pydataui.templates` |

## `.tui`

| Name | Import path |
|---|---|
| `run_tui` | `pydataui.tui.run_tui` |
| `tui` | `pydataui.tui.run_tui` |

## `.tunnel`

| Name | Import path |
|---|---|
| `TunnelManager` | `pydataui.tunnel.TunnelManager` |
| `generate_nginx_config` | `pydataui.tunnel.generate_nginx_config` |
