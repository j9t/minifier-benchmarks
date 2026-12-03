# Minifier Benchmarks

A collection of regularly updated benchmarks for web page minifiers ([context](https://dev.to/j9t/on-the-need-for-neutral-maintained-minifier-metrics-5715)).

<!-- Oh no, GitHub -->
<div align="center">
	<a href="https://j9t.github.io/minifier-benchmarks/"><img src="https://j9t.github.io/minifier-benchmarks/logo.svg" alt="The Minifier Benchmarks Project.”" width="150" height="150"></a><br>
	Visit <a href="https://j9t.github.io/minifier-benchmarks/">the <strong>Minifier Benchmarks Project</strong> website</a> for interactive results.<br><br>
</div>

Two tests are run: One exclusively applying [HTML minification](#1-html-minification-compared) (with the most aggressive settings that do not impact conformance), the other [enabling all minification features](#2-maximum-minification-compared) the respective minifier offers that keep output conformant (this is play—it’s not a fair comparison and may exceed project needs).

* **👩‍💻 Minifier user?** Compare HTML minifiers [by HTML minification effectiveness](#1-html-minification-compared), [by maximum effectiveness](#2-maximum-minification-compared) (all conformant minification and tree-shaking options enabled), and by the respective processing times
* **🧑‍🏭 Minifier author?** [Add and configure your minifier and become a co-owner](https://github.com/j9t/minifier-benchmarks/compare)
* **💁 Innocent bystander?** [Please share observations and suggestions](https://github.com/j9t/minifier-benchmarks/issues)

## 0. Minifier Overview

| | [@swc/html](https://github.com/swc-project/swc) | [HTML Minifier](https://github.com/j9t/html-minifier) | [HTML Minifier Terser](https://github.com/terser/html-minifier-terser) | [html­com­pressor.­com](https://htmlcompressor.com/) | [htmlnano](https://github.com/maltsev/htmlnano) | [minify](https://github.com/tdewolff/minify) | [minify-html](https://github.com/wilsonzlin/minify-html) | [minimize](https://github.com/Swaagie/minimize) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Last npm update** | ![npm @swc/html](https://img.shields.io/npm/last-update/@swc/html) | ![npm HTML Minifier](https://img.shields.io/npm/last-update/html-minifier) | ![npm HTML Minifier Terser](https://img.shields.io/npm/last-update/html-minifier-terser) | n/a | ![npm htmlnano](https://img.shields.io/npm/last-update/htmlnano) | ![npm minify](https://img.shields.io/npm/last-update/@tdewolff/minify) | ![npm minify-html](https://img.shields.io/npm/last-update/@minify-html/node) | ![npm minimize](https://img.shields.io/npm/last-update/minimize) |
| **Socket health status** | [![Socket @swc/html](https://badge.socket.dev/npm/package/@swc/html)](https://socket.dev/npm/package/@swc/html) | [![Socket HTML Minifier](https://badge.socket.dev/npm/package/html-minifier)](https://socket.dev/npm/package/html-minifier) | [![Socket HTML Minifier Terser](https://badge.socket.dev/npm/package/html-minifier-terser)](https://socket.dev/npm/package/html-minifier-terser) | n/a | [![Socket htmlnano](https://badge.socket.dev/npm/package/htmlnano)](https://socket.dev/npm/package/htmlnano) | [![Socket minify](https://badge.socket.dev/npm/package/@tdewolff/minify)](https://socket.dev/npm/package/@tdewolff/minify) | [![Socket minify-html](https://badge.socket.dev/npm/package/@minify-html/node)](https://socket.dev/npm/package/@minify-html/node) | [![Socket minimize](https://badge.socket.dev/npm/package/minimize)](https://socket.dev/npm/package/minimize) |
| **GitHub sponsors** (please support your minifier) | [![Sponsors @swc/html](https://img.shields.io/github/sponsors/swc-project)](https://github.com/sponsors/swc-project) | [![Sponsors HTML Minifier](https://img.shields.io/github/sponsors/j9t)](https://github.com/sponsors/j9t) | [![Sponsors HTML Minifier Terser](https://img.shields.io/github/sponsors/terser)](https://github.com/sponsors/terser) | n/a | [![Sponsors htmlnano](https://img.shields.io/github/sponsors/maltsev)](https://github.com/sponsors/maltsev) | [![Sponsors minify](https://img.shields.io/github/sponsors/tdewolff)](https://github.com/sponsors/tdewolff) | [![Sponsors minify-html](https://img.shields.io/github/sponsors/wilsonzlin)](https://github.com/sponsors/wilsonzlin) | [![Sponsors minimize](https://img.shields.io/github/sponsors/Swaagie)](https://github.com/sponsors/Swaagie) |

<!--
| **Dependencies status** | ![Dependencies @swc/html](https://img.shields.io/depfu/dependencies/github/swc-project/swc) | ![Dependencies HTML Minifier](https://img.shields.io/depfu/dependencies/github/j9t/html-minifier) | ![Dependencies HTML Minifier Terser](https://img.shields.io/depfu/dependencies/github/terser/html-minifier-terser) | n/a | ![Dependencies htmlnano](https://img.shields.io/depfu/dependencies/github/maltsev/htmlnano) | ![Dependencies minify](https://img.shields.io/depfu/dependencies/github/tdewolff/minify) | ![Dependencies minify-html](https://img.shields.io/depfu/dependencies/github/wilsonzlin/minify-html) | ![Dependencies minimize](https://img.shields.io/depfu/dependencies/github/Swaagie/minimize) |
| **Code coverage** | ![Coverage @swc/html](https://img.shields.io/codecov/c/github/swc-project/swc) | ![Coverage HTML Minifier](https://img.shields.io/codecov/c/github/j9t/html-minifier) | ![Coverage HTML Minifier Terser](https://img.shields.io/codecov/c/github/terser/html-minifier-terser) | n/a | ![Coverage htmlnano](https://img.shields.io/codecov/c/github/maltsev/htmlnano) | ![Coverage minify](https://img.shields.io/codecov/c/github/tdewolff/minify) | ![Coverage minify-html](https://img.shields.io/codecov/c/github/wilsonzlin/minify-html) | ![Coverage minimize](https://img.shields.io/codecov/c/github/Swaagie/minimize) |
| **Quality score** | ![Quality @swc/html](https://img.shields.io/npms-io/quality-score/@swc/html) | ![Quality HTML Minifier](https://img.shields.io/npms-io/quality-score/html-minifier) | ![Quality HTML Minifier Terser](https://img.shields.io/npms-io/quality-score/html-minifier-terser) | n/a | ![Quality htmlnano](https://img.shields.io/npms-io/quality-score/htmlnano) | ![Quality minify](https://img.shields.io/npms-io/quality-score/@tdewolff/minify) | ![Quality minify-html](https://img.shields.io/npms-io/quality-score/@minify-html/node) | ![Quality minimize](https://img.shields.io/npms-io/quality-score/minimize) |
| **Unpacked size** | ![Size @swc/html](https://img.shields.io/npm/unpacked-size/@swc/html) | ![Size HTML Minifier](https://img.shields.io/npm/unpacked-size/html-minifier) | ![Size HTML Minifier Terser](https://img.shields.io/npm/unpacked-size/html-minifier-terser) | n/a | ![Size htmlnano](https://img.shields.io/npm/unpacked-size/htmlnano) | ![Size minify](https://img.shields.io/npm/unpacked-size/@tdewolff/minify) | ![Size minify-html](https://img.shields.io/npm/unpacked-size/@minify-html/node) | ![Size minimize](https://img.shields.io/npm/unpacked-size/minimize) |
-->

<!-- Auto-generated benchmarks, don't edit -->
## 1. HTML Minification Compared

| Site | Original Size (KB) | [@swc/html](https://github.com/swc-project/swc) | [HTML Minifier](https://github.com/j9t/html-minifier) | [html­com­pressor.­com](https://htmlcompressor.com/) | [htmlnano](https://github.com/maltsev/htmlnano) | [minify](https://github.com/tdewolff/minify) | [minify-html](https://github.com/wilsonzlin/minify-html) | [minimize](https://github.com/Swaagie/minimize) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Minifier Test](https://hell.meiert.org/core/html/minifier-test.html) | 105 | 86<br>(–18.4%) | ***84<br>(–19.9%)*** | 89<br>(–15.1%) | 86<br>(–18%) | n/a | 86<br>(–18.5%) | 90<br>(–14.6%) |
| [A List Apart](https://alistapart.com/) | 65 | 61<br>(–7.3%) | 60<br>(–7.5%) | 61<br>(–7%) | ***60<br>(–8%)*** | n/a | 60<br>(–7.9%) | 61<br>(–7%) |
| [accessibility.nl](https://www.accessibility.nl/) | 137 | 112<br>(–17.9%) | ***111<br>(–19%)*** | 114<br>(–16.8%) | 112<br>(–17.9%) | n/a | 113<br>(–17.5%) | 114<br>(–16.9%) |
| [African Declaration on Internet Rights](https://africaninternetrights.net/) | 62 | 50<br>(–20.1%) | ***49<br>(–21%)*** | 50<br>(–19%) | 49<br>(–20.7%) | n/a | 50<br>(–19.9%) | 50<br>(–19.6%) |
| [AfricTivistes](https://www.africtivistes.org/) | 476 | 423<br>(–11.1%) | ***411<br>(–13.7%)*** | n/a | 412<br>(–13.4%) | n/a | 427<br>(–10.3%) | 468<br>(–1.6%) |
| [Al-Haq](https://www.alhaq.org/) | 90 | 62<br>(–30.8%) | ***61<br>(–32.7%)*** | 64<br>(–28.8%) | 62<br>(–31.4%) | n/a | 63<br>(–29.7%) | 64<br>(–29%) |
| [Amnesty International](https://www.amnesty.org/en/) | 119 | 116<br>(–2.6%) | 116<br>(–2.9%) | 117<br>(–1.9%) | ***116<br>(–2.9%)*** | n/a | 116<br>(–2.5%) | 117<br>(–1.9%) |
| [Amnesty International Australia](https://www.amnesty.org.au/) | 191 | 165<br>(–13.5%) | 162<br>(–15.1%) | 169<br>(–11.1%) | ***161<br>(–15.3%)*** | n/a | 166<br>(–13.1%) | 168<br>(–11.6%) |
| [Association for Progressive Communications](https://www.apc.org/) | 53 | 46<br>(–13.7%) | ***45<br>(–15.3%)*** | 46<br>(–12.8%) | 46<br>(–14%) | n/a | 46<br>(–13.9%) | 46<br>(–13.4%) |
| [BBC](https://www.bbc.co.uk/) | 685 | 676<br>(–1.4%) | ***674<br>(–1.6%)*** | n/a | 675<br>(–1.5%) | n/a | 677<br>(–1.2%) | 680<br>(–0.7%) |
| [Bits of Freedom](https://www.bitsoffreedom.nl/) | 102 | 86<br>(–15.7%) | ***83<br>(–18.8%)*** | 88<br>(–13.6%) | 85<br>(–16.6%) | n/a | 86<br>(–15.3%) | 87<br>(–14.7%) |
| [BITV 2.0](https://www.gesetze-im-internet.de/bitv_2_0/BJNR184300011.html) | 36 | 33<br>(–8.5%) | ***33<br>(–9%)*** | 35<br>(–2.3%) | 33<br>(–8.6%) | n/a | 33<br>(–8.5%) | 35<br>(–2.4%) |
| [Canaltech](https://canaltech.com.br/) | 275 | 258<br>(–6.1%) | ***208<br>(–24.2%)*** | 272<br>(–1.2%) | 212<br>(–22.7%) | n/a | 261<br>(–5.2%) | 272<br>(–1.2%) |
| [CCC](https://www.ccc.de/) | 71 | 53<br>(–24.8%) | ***53<br>(–24.8%)*** | 56<br>(–21.7%) | 53<br>(–24.8%) | n/a | 54<br>(–24.3%) | 55<br>(–21.9%) |
| [CERN](https://home.cern/) | 357 | 343<br>(–3.9%) | 340<br>(–4.6%) | n/a | ***338<br>(–5.3%)*** | n/a | 343<br>(–3.8%) | 344<br>(–3.5%) |
| [Citizen Lab](https://citizenlab.ca/) | 132 | 124<br>(–5.9%) | ***124<br>(–6%)*** | 125<br>(–4.9%) | 124<br>(–5.7%) | n/a | 124<br>(–5.6%) | 125<br>(–4.7%) |
| [Codeberg](https://codeberg.org/) | 34 | 31<br>(–9%) | ***30<br>(–9.6%)*** | 31<br>(–8.2%) | 31<br>(–8.7%) | n/a | 31<br>(–9.1%) | 31<br>(–7.9%) |
| [Coding Rights](https://codingrights.org/) | 123 | 113<br>(–7.8%) | ***110<br>(–10.8%)*** | 116<br>(–6%) | 112<br>(–8.5%) | n/a | 113<br>(–7.7%) | 115<br>(–6%) |
| [Correctiv](https://correctiv.org/) | 318 | 294<br>(–7.7%) | ***289<br>(–9.1%)*** | n/a | 290<br>(–8.8%) | n/a | 293<br>(–7.7%) | 295<br>(–7.2%) |
| [DeepSeek](https://www.deepseek.com/) | 113 | 112<br>(–1.3%) | ***111<br>(–1.9%)*** | 113<br>(–0.7%) | 112<br>(–1.1%) | n/a | 113<br>(–0.8%) | 113<br>(–0.7%) |
| [Derechos Digitales](https://www.derechosdigitales.org/) | 112 | 99<br>(–11.7%) | ***98<br>(–12.7%)*** | 101<br>(–10.1%) | 100<br>(–10.6%) | n/a | 100<br>(–10.6%) | 101<br>(–9.8%) |
| [Digital Rights Foundation](https://digitalrightsfoundation.pk/) | 278 | 222<br>(–20.4%) | ***219<br>(–21.5%)*** | 270<br>(–3%) | 220<br>(–20.9%) | n/a | 223<br>(–20%) | 270<br>(–3.1%) |
| [Digital Rights Watch](https://digitalrightswatch.org.au/) | 23 | 16<br>(–29.2%) | 16<br>(–30.9%) | 16<br>(–27.7%) | ***16<br>(–30.9%)*** | n/a | 16<br>(–29.5%) | 16<br>(–28.4%) |
| [DIN](https://www.din.de/) | 255 | 180<br>(–29.2%) | ***176<br>(–31%)*** | 184<br>(–27.7%) | 178<br>(–30.2%) | n/a | 181<br>(–29%) | 183<br>(–28%) |
| [DLR](https://www.dlr.de/) | 547 | 542<br>(–0.9%) | ***540<br>(–1.2%)*** | n/a | 541<br>(–1%) | n/a | 542<br>(–0.9%) | 544<br>(–0.5%) |
| [dxsrc](https://dxsrc.org/) | 237 | 237<br>(0%) | 237<br>(0%) | ***236<br>(–0.2%)*** | 237<br>(0%) | n/a | 237<br>(0%) | 256<br>(+7.9%) |
| [ECMAScript](https://tc39.es/ecma262/) | 7643 | 7175<br>(–6.1%) | ***7032<br>(–8%)*** | n/a | 7090<br>(–7.2%) | n/a | 7182<br>(–6%) | 7203<br>(–5.8%) |
| [EDRi](https://edri.org/) | 86 | 79<br>(–8.2%) | ***78<br>(–8.6%)*** | 80<br>(–6.4%) | 79<br>(–7.5%) | n/a | 79<br>(–7.1%) | 80<br>(–6.5%) |
| [EFF](https://www.eff.org/) | 53 | 48<br>(–10.6%) | ***46<br>(–13.9%)*** | 49<br>(–8.1%) | 47<br>(–12.7%) | n/a | 47<br>(–11.6%) | 48<br>(–10.1%) |
| [eMAG](https://emag.governoeletronico.gov.br/) | 240 | 192<br>(–20%) | ***188<br>(–21.6%)*** | 205<br>(–14.5%) | 200<br>(–16.6%) | n/a | 188<br>(–21.4%) | 205<br>(–14.6%) |
| [European Alternatives](https://european-alternatives.eu/) | 50 | 33<br>(–33.9%) | ***33<br>(–34.2%)*** | 33<br>(–32.9%) | 33<br>(–33.9%) | n/a | 33<br>(–33.5%) | 33<br>(–33%) |
| [European Green Party](https://europeangreens.eu/) | 448 | 441<br>(–1.6%) | ***440<br>(–1.8%)*** | n/a | 440<br>(–1.7%) | n/a | 440<br>(–1.7%) | 445<br>(–0.5%) |
| [European Left Alliance](https://leftalliance.eu/) | 297 | 285<br>(–4%) | ***284<br>(–4.2%)*** | n/a | 284<br>(–4.2%) | n/a | 285<br>(–3.9%) | 288<br>(–3%) |
| [European Network Against Racism](https://www.enar-eu.org/) | 212 | 205<br>(–3.6%) | ***194<br>(–8.8%)*** | 207<br>(–2.6%) | 197<br>(–7%) | n/a | 205<br>(–3.3%) | 206<br>(–2.7%) |
| [Fairphone](https://www.fairphone.com/) | 155 | 100<br>(–35.2%) | ***90<br>(–42%)*** | 102<br>(–34.3%) | 93<br>(–40.2%) | n/a | 99<br>(–35.8%) | 101<br>(–34.9%) |
| [FAZ](https://www.faz.net/aktuell/) | 1515 | 1454<br>(–4%) | ***1434<br>(–5.3%)*** | n/a | 1452<br>(–4.1%) | n/a | 1456<br>(–3.9%) | 1456<br>(–3.9%) |
| [Folha de S.Paulo](https://www.folha.uol.com.br/) | 926 | 792<br>(–14.5%) | ***749<br>(–19.1%)*** | n/a | 803<br>(–13.3%) | n/a | 806<br>(–12.9%) | 804<br>(–13.2%) |
| [Foundation for Media Alternatives](https://fma.ph/) | 122 | 117<br>(–4.5%) | ***116<br>(–5.1%)*** | 118<br>(–3.4%) | 116<br>(–4.8%) | n/a | 117<br>(–4.1%) | 118<br>(–3.6%) |
| [Framasoft](https://framasoft.org/) | 72 | 64<br>(–10.9%) | ***60<br>(–16.6%)*** | 68<br>(–5.1%) | 61<br>(–15.2%) | n/a | 64<br>(–10.9%) | 68<br>(–5.1%) |
| [French Tech](https://lafrenchtech.gouv.fr/) | 187 | 136<br>(–27%) | ***136<br>(–27.2%)*** | 138<br>(–26.2%) | 136<br>(–27.1%) | n/a | 137<br>(–27%) | 138<br>(–26.4%) |
| [Front-End Social](https://front-end.social/) | 37 | ***34<br>(–8%)*** | ***34<br>(–8%)*** | 35<br>(–4%) | 34<br>(–8%) | n/a | 34<br>(–7.9%) | 35<br>(–4.2%) |
| [Gaza Maps](https://gazamaps.com/) | 15 | 12<br>(–19.3%) | ***11<br>(–26.9%)*** | 12<br>(–17%) | 11<br>(–26.3%) | n/a | 12<br>(–19.1%) | 12<br>(–18.4%) |
| [Ground News](https://ground.news/) | 4618 | 4587<br>(–0.7%) | ***4539<br>(–1.7%)*** | n/a | 4571<br>(–1%) | n/a | 4594<br>(–0.5%) | 4603<br>(–0.3%) |
| [heise online](https://www.heise.de/) | 895 | 874<br>(–2.3%) | ***854<br>(–4.5%)*** | n/a | 862<br>(–3.6%) | n/a | 877<br>(–1.9%) | 879<br>(–1.7%) |
| [Hiperderecho](https://hiperderecho.org/) | 62 | 59<br>(–3.8%) | 59<br>(–4.1%) | 60<br>(–2.9%) | ***59<br>(–4.1%)*** | n/a | 59<br>(–3.7%) | 60<br>(–3.2%) |
| [Hong Kong Free Press](https://hongkongfp.com/) | 394 | 366<br>(–7.1%) | ***365<br>(–7.4%)*** | n/a | 367<br>(–6.8%) | n/a | 369<br>(–6.5%) | 373<br>(–5.3%) |
| [HTML 3.2](https://www.w3.org/TR/2018/SPSD-html32-20180315/) | 123 | 119<br>(–2.9%) | ***119<br>(–3%)*** | 121<br>(–1.2%) | 120<br>(–2.2%) | n/a | 119<br>(–2.7%) | 123<br>(+0.5%) |
| [HTML Living Standard](https://html.spec.whatwg.org/multipage/) | 152 | 151<br>(–0.2%) | 151<br>(–0.2%) | ***151<br>(–0.2%)*** | 151<br>(–0.2%) | n/a | 151<br>(–0.2%) | 157<br>(+3.8%) |
| [Human Rights Watch](https://www.hrw.org/) | 283 | 240<br>(–15.1%) | ***236<br>(–16.4%)*** | 244<br>(–13.5%) | 238<br>(–15.8%) | n/a | 241<br>(–14.6%) | 244<br>(–13.8%) |
| [IETF](https://www.ietf.org/) | 83 | 34<br>(–59.2%) | ***32<br>(–61.6%)*** | 36<br>(–57.1%) | 33<br>(–60.8%) | n/a | 34<br>(–59.3%) | 35<br>(–58.3%) |
| [Igalia](https://www.igalia.com/) | 45 | 34<br>(–22.9%) | 34<br>(–23.7%) | 35<br>(–21.9%) | ***34<br>(–23.9%)*** | n/a | 34<br>(–22.9%) | 34<br>(–22.6%) |
| [iLaw](https://www.ilaw.or.th/) | 410 | 383<br>(–6.7%) | ***377<br>(–8.1%)*** | n/a | 382<br>(–6.7%) | n/a | 388<br>(–5.3%) | 387<br>(–5.6%) |
| [Infomaniak](https://www.infomaniak.com/en) | 2637 | 2627<br>(–0.4%) | ***2623<br>(–0.5%)*** | n/a | 2626<br>(–0.4%) | n/a | 2630<br>(–0.3%) | 2630<br>(–0.3%) |
| [InfoQ China](https://www.infoq.cn/) | 684 | 658<br>(–3.8%) | ***653<br>(–4.5%)*** | n/a | 655<br>(–4.2%) | n/a | 658<br>(–3.8%) | 662<br>(–3.3%) |
| [inkyfada](https://inkyfada.com/fr/) | 300 | 264<br>(–11.7%) | ***245<br>(–18.2%)*** | n/a | 264<br>(–11.9%) | n/a | 268<br>(–10.7%) | 269<br>(–10.2%) |
| [Intervozes](https://intervozes.org.br/) | 151 | 139<br>(–8.4%) | ***138<br>(–8.8%)*** | 144<br>(–5%) | 140<br>(–7.4%) | n/a | 141<br>(–7.1%) | 144<br>(–4.9%) |
| [iTnews](https://www.itnews.com.au/) | 140 | 80<br>(–42.6%) | ***78<br>(–44.3%)*** | 83<br>(–40.2%) | 80<br>(–42.8%) | n/a | 80<br>(–42.5%) | 83<br>(–40.8%) |
| [ITWeb](https://www.itweb.co.za/) | 338 | 312<br>(–7.8%) | ***292<br>(–13.8%)*** | n/a | 300<br>(–11.5%) | n/a | 317<br>(–6.3%) | 317<br>(–6.3%) |
| [Jinbonet](https://act.jinbo.net/) | 414 | 360<br>(–12.9%) | ***357<br>(–13.8%)*** | n/a | 357<br>(–13.7%) | n/a | 361<br>(–12.9%) | 402<br>(–2.9%) |
| [Kathmandu Post](https://kathmandupost.com/) | 117 | 114<br>(–2.9%) | ***112<br>(–4.2%)*** | 115<br>(–1.5%) | 112<br>(–4.1%) | n/a | 114<br>(–2.9%) | 115<br>(–2.1%) |
| [KDE](https://kde.org/) | 51 | 51<br>(–1.5%) | ***50<br>(–1.9%)*** | 51<br>(–0.8%) | 51<br>(–1.3%) | n/a | 51<br>(–1.6%) | 51<br>(0%) |
| [Kenya Human Rights Commission](https://www.khrc.or.ke/) | 271 | 264<br>(–2.4%) | 263<br>(–2.9%) | 265<br>(–2.1%) | 263<br>(–2.8%) | n/a | 264<br>(–2.5%) | ***253<br>(–6.5%)*** |
| [KICTANet](https://www.kictanet.or.ke/) | 1015 | 991<br>(–2.4%) | ***989<br>(–2.6%)*** | n/a | 991<br>(–2.4%) | n/a | 992<br>(–2.3%) | 991<br>(–2.3%) |
| [Kloop](https://kloop.kg/) | 199 | 182<br>(–8.6%) | ***176<br>(–11.8%)*** | 187<br>(–5.9%) | 179<br>(–9.9%) | n/a | 183<br>(–8.3%) | 187<br>(–6.2%) |
| [KoRo](https://www.koro.com/) | 830 | 777<br>(–6.4%) | ***765<br>(–7.8%)*** | n/a | 775<br>(–6.7%) | n/a | 787<br>(–5.1%) | 800<br>(–3.6%) |
| [La Quadrature du Net](https://www.laquadrature.net/) | 54 | 46<br>(–14.8%) | 43<br>(–20.2%) | 48<br>(–11.8%) | ***43<br>(–20.4%)*** | n/a | 47<br>(–13.2%) | 46<br>(–14%) |
| [Ladybird](https://ladybird.org/) | 37 | 35<br>(–6.1%) | ***35<br>(–6.8%)*** | 35<br>(–5.4%) | 35<br>(–6.2%) | n/a | 35<br>(–5.9%) | 35<br>(–5.3%) |
| [Leanpub](https://leanpub.com/) | 530 | 519<br>(–2%) | 508<br>(–4.1%) | n/a | ***506<br>(–4.6%)*** | n/a | 521<br>(–1.8%) | 522<br>(–1.6%) |
| [Legal Resources Centre](https://lrc.org.za/) | 262 | 259<br>(–1.3%) | ***249<br>(–5%)*** | 260<br>(–0.8%) | 251<br>(–4.5%) | n/a | 259<br>(–1.2%) | 260<br>(–0.9%) |
| [Legge Stanca](https://www.gazzettaufficiale.it/atto/serie_generale/caricaDettaglioAtto/originario?atto.dataPubblicazioneGazzetta=2004-01-17&atto.codiceRedazionale=004G0015&elenco30giorni=false) | 17 | 12<br>(–30.6%) | ***12<br>(–31.4%)*** | 12<br>(–27%) | 12<br>(–30.2%) | n/a | 12<br>(–30.1%) | 12<br>(–27.5%) |
| [Mada Masr](https://www.madamasr.com/en/) | 172 | 149<br>(–13.5%) | ***90<br>(–47.6%)*** | 151<br>(–12.5%) | 145<br>(–16%) | n/a | 149<br>(–13.5%) | 150<br>(–13.2%) |
| [Mastodon](https://mastodon.social/explore) | 36 | 34<br>(–8%) | ***34<br>(–8%)*** | 35<br>(–4.1%) | 34<br>(–8%) | n/a | 34<br>(–7.9%) | 35<br>(–4.3%) |
| [MDN](https://developer.mozilla.org/en-US/) | 117 | 68<br>(–41.5%) | ***68<br>(–42.2%)*** | 71<br>(–39%) | 69<br>(–40.6%) | n/a | 68<br>(–41.4%) | 71<br>(–39.3%) |
| [Médecins Sans Frontières](https://www.msf.org/) | 347 | 301<br>(–13.4%) | ***295<br>(–15.1%)*** | n/a | 300<br>(–13.6%) | n/a | 305<br>(–12.1%) | 305<br>(–12.1%) |
| [Media Foundation for West Africa](https://mfwa.org/) | 326 | 295<br>(–9.5%) | ***289<br>(–11.5%)*** | n/a | 292<br>(–10.4%) | n/a | 296<br>(–9.3%) | 302<br>(–7.4%) |
| [Meduza](https://meduza.io/en) | 182 | 180<br>(–1%) | ***180<br>(–1.2%)*** | 181<br>(–0.7%) | 180<br>(–0.9%) | n/a | 180<br>(–0.8%) | 180<br>(–0.7%) |
| [Mistral AI](https://mistral.ai/) | 298 | 286<br>(–4.1%) | ***241<br>(–19.3%)*** | n/a | 254<br>(–14.7%) | n/a | 290<br>(–2.8%) | 295<br>(–1%) |
| [Mondoweiss](https://mondoweiss.net/) | 126 | 113<br>(–10.1%) | ***110<br>(–12.5%)*** | 114<br>(–9.4%) | 110<br>(–12.3%) | n/a | 113<br>(–10.1%) | 114<br>(–9.3%) |
| [Mozilla](https://www.mozilla.org/) | 47 | 35<br>(–24.3%) | ***35<br>(–26%)*** | 36<br>(–22.1%) | 35<br>(–25.8%) | n/a | 35<br>(–25.5%) | 36<br>(–22.9%) |
| [netzpolitik.org](https://netzpolitik.org/) | 346 | 320<br>(–7.3%) | 320<br>(–7.6%) | n/a | ***319<br>(–7.6%)*** | n/a | 321<br>(–7.1%) | 323<br>(–6.7%) |
| [Nextcloud](https://nextcloud.com/) | 242 | 216<br>(–10.8%) | ***211<br>(–12.8%)*** | 221<br>(–8.5%) | 213<br>(–12%) | n/a | 217<br>(–10.3%) | 218<br>(–9.9%) |
| [Nikkei](https://www.nikkei.com/) | 712 | 664<br>(–6.7%) | ***646<br>(–9.3%)*** | n/a | 661<br>(–7.1%) | n/a | 664<br>(–6.7%) | 702<br>(–1.3%) |
| [noyb](https://noyb.eu/en) | 46 | 35<br>(–25.3%) | ***34<br>(–26.3%)*** | 35<br>(–23.6%) | 34<br>(–26%) | n/a | 35<br>(–25.3%) | 35<br>(–23.9%) |
| [Omas gegen Rechts](https://www.omas-gegen-rechts.org/) | 123 | 119<br>(–3.8%) | 118<br>(–4.3%) | 120<br>(–2.8%) | ***117<br>(–5.3%)*** | n/a | 119<br>(–3.7%) | 120<br>(–2.9%) |
| [Open Net Korea](https://www.opennetkorea.org/) | 365 | 362<br>(–0.9%) | ***360<br>(–1.5%)*** | n/a | 360<br>(–1.5%) | n/a | 362<br>(–0.9%) | 363<br>(–0.7%) |
| [Open Rights Group](https://www.openrightsgroup.org/) | 110 | 103<br>(–5.9%) | ***97<br>(–11.5%)*** | 104<br>(–5.1%) | 97<br>(–11.2%) | n/a | 103<br>(–5.6%) | 104<br>(–5.2%) |
| [OpenMedia](https://openmedia.org/) | 58 | 49<br>(–14.8%) | ***47<br>(–18.3%)*** | 50<br>(–13.4%) | 49<br>(–14.7%) | n/a | 49<br>(–14.3%) | 50<br>(–13.6%) |
| [Opera](https://www.opera.com/) | 193 | 143<br>(–26.2%) | ***141<br>(–27.1%)*** | 144<br>(–25.3%) | 142<br>(–26.3%) | n/a | 143<br>(–25.9%) | 143<br>(–25.9%) |
| [OSCE](https://www.osce.org/) | 175 | 144<br>(–18%) | ***143<br>(–18.5%)*** | 147<br>(–15.9%) | 146<br>(–16.6%) | n/a | 146<br>(–16.9%) | 147<br>(–15.8%) |
| [OZeWAI](https://ozewai.org/) | 146 | 142<br>(–3%) | ***141<br>(–3.6%)*** | 143<br>(–2.1%) | 141<br>(–3.5%) | n/a | 142<br>(–3%) | 143<br>(–2.2%) |
| [Página 12](https://www.pagina12.com.ar/) | 931 | 938<br>(+0.7%) | ***918<br>(–1.5%)*** | n/a | 919<br>(–1.3%) | n/a | 923<br>(–0.9%) | 925<br>(–0.7%) |
| [Paradigm Initiative](https://paradigmhq.org/) | 427 | 362<br>(–15.2%) | ***352<br>(–17.5%)*** | n/a | 356<br>(–16.5%) | n/a | 363<br>(–15%) | 401<br>(–5.9%) |
| [PC Watch](https://pc.watch.impress.co.jp/) | 181 | 172<br>(–5.1%) | ***168<br>(–7.1%)*** | 177<br>(–2.6%) | 169<br>(–6.8%) | n/a | 172<br>(–5.1%) | 177<br>(–2.5%) |
| [Piccalilli](https://piccalil.li/) | 80 | 76<br>(–4.6%) | ***76<br>(–4.7%)*** | 78<br>(–2.3%) | 76<br>(–4.1%) | n/a | 76<br>(–4.1%) | 78<br>(–2.4%) |
| [Pollicy](https://pollicy.org/) | 83 | 60<br>(–27.7%) | ***59<br>(–29.6%)*** | 63<br>(–24.7%) | 61<br>(–26.5%) | n/a | 62<br>(–25.3%) | 63<br>(–24.6%) |
| [Proton](https://proton.me/) | 435 | 400<br>(–8%) | 396<br>(–9%) | n/a | ***392<br>(–9.9%)*** | n/a | 403<br>(–7.5%) | 427<br>(–2%) |
| [Public Eye](https://www.publiceye.ch/en) | 289 | 190<br>(–34.5%) | ***79<br>(–72.6%)*** | 191<br>(–34.1%) | 188<br>(–34.9%) | n/a | 190<br>(–34.4%) | 190<br>(–34.4%) |
| [Qiita](https://qiita.com/) | 428 | 416<br>(–2.9%) | ***416<br>(–3%)*** | n/a | 417<br>(–2.5%) | n/a | 417<br>(–2.5%) | 420<br>(–1.9%) |
| [Qooxdoo](https://qooxdoo.org/) | 37 | 28<br>(–23.4%) | ***28<br>(–25.3%)*** | 32<br>(–13.5%) | 31<br>(–16.3%) | n/a | 29<br>(–21.5%) | 30<br>(–19.5%) |
| [Qwant](https://www.qwant.com/) | 137 | 134<br>(–1.9%) | ***134<br>(–2%)*** | 135<br>(–1.2%) | 135<br>(–1.4%) | n/a | 135<br>(–1.4%) | 135<br>(–1.3%) |
| [R3D](https://r3d.mx/) | 309 | 305<br>(–1.4%) | 304<br>(–1.6%) | n/a | ***304<br>(–1.6%)*** | n/a | 305<br>(–1.4%) | 305<br>(–1.3%) |
| [Rappler](https://www.rappler.com/) | 796 | 752<br>(–5.6%) | ***745<br>(–6.4%)*** | n/a | 759<br>(–4.6%) | n/a | 760<br>(–4.5%) | 768<br>(–3.5%) |
| [REJECT AIPAC](https://rejectaipac.org/) | 71 | 69<br>(–2.3%) | ***67<br>(–6%)*** | 69<br>(–2%) | 67<br>(–5.3%) | n/a | 69<br>(–2.2%) | 69<br>(–2%) |
| [Reporters Without Borders](https://rsf.org/en) | 114 | 104<br>(–9.3%) | ***103<br>(–9.9%)*** | 106<br>(–7.2%) | 104<br>(–9.4%) | n/a | 104<br>(–9.3%) | 106<br>(–7.4%) |
| [Research ICT Africa](https://researchictafrica.net/) | 183 | 170<br>(–7.4%) | ***168<br>(–8.2%)*** | 174<br>(–4.9%) | 170<br>(–7.4%) | n/a | 171<br>(–6.7%) | 174<br>(–4.9%) |
| [RIPE NCC](https://www.ripe.net/) | 134 | 91<br>(–32%) | ***84<br>(–37.2%)*** | 93<br>(–30.5%) | 84<br>(–37.1%) | n/a | 91<br>(–32%) | 94<br>(–30%) |
| [SAFEnet](https://safenet.or.id/) | 268 | 239<br>(–10.7%) | ***233<br>(–13%)*** | 247<br>(–7.6%) | 239<br>(–10.7%) | n/a | 241<br>(–10%) | 246<br>(–8%) |
| [Scrum Guide](https://scrumguides.org/scrum-guide.html) | 34 | 31<br>(–9.8%) | ***30<br>(–10.9%)*** | 32<br>(–7.3%) | 30<br>(–10.7%) | n/a | 31<br>(–10%) | 31<br>(–7.8%) |
| [SELFHTML](https://wiki.selfhtml.org/) | 21 | 18<br>(–13.3%) | ***18<br>(–14.7%)*** | 18<br>(–11%) | 18<br>(–14.5%) | n/a | 18<br>(–13.5%) | 18<br>(–11.4%) |
| [SFLC.in](https://sflc.in/) | 213 | 208<br>(–2.4%) | ***205<br>(–3.4%)*** | 210<br>(–1.2%) | 207<br>(–2.7%) | n/a | 209<br>(–1.7%) | 210<br>(–1.1%) |
| [SitePoint](https://www.sitepoint.com/) | 228 | 223<br>(–1.9%) | ***221<br>(–2.9%)*** | 226<br>(–0.7%) | 224<br>(–1.8%) | n/a | 225<br>(–1%) | 226<br>(–0.7%) |
| [Smashing Magazine](https://www.smashingmagazine.com/) | 289 | 288<br>(–0.4%) | ***288<br>(–0.6%)*** | 289<br>(–0.1%) | 288<br>(–0.4%) | n/a | 288<br>(–0.4%) | 290<br>(0%) |
| [SMEX](https://smex.org/) | 178 | 174<br>(–2.2%) | ***169<br>(–5.4%)*** | 176<br>(–1.6%) | 169<br>(–5.3%) | n/a | 175<br>(–2.1%) | 176<br>(–1.5%) |
| [Solidar](https://www.solidar.org/) | 363 | 354<br>(–2.6%) | ***351<br>(–3.2%)*** | n/a | 354<br>(–2.5%) | n/a | 355<br>(–2.1%) | 357<br>(–1.6%) |
| [Startup-Verband](https://startupverband.de/) | 59 | 42<br>(–28.7%) | ***41<br>(–30.6%)*** | 43<br>(–27.3%) | 41<br>(–29.6%) | n/a | 42<br>(–28.3%) | 43<br>(–27.4%) |
| [TAZ](https://taz.de/) | 406 | 378<br>(–6.8%) | ***356<br>(–12.3%)*** | n/a | 372<br>(–8.3%) | n/a | 378<br>(–6.8%) | 380<br>(–6.3%) |
| [TEDIC](https://www.tedic.org/) | 99 | 88<br>(–10.5%) | ***87<br>(–12.2%)*** | 89<br>(–9.4%) | 88<br>(–10.6%) | n/a | 88<br>(–10.2%) | 89<br>(–10.1%) |
| [TetraLogical](https://tetralogical.com/) | 93 | 86<br>(–7.7%) | ***85<br>(–8%)*** | 87<br>(–5.9%) | 87<br>(–6.4%) | n/a | 87<br>(–6.2%) | 87<br>(–5.9%) |
| [The Daily Star](https://www.thedailystar.net/) | 281 | 224<br>(–20.3%) | ***222<br>(–21.1%)*** | 229<br>(–18.6%) | 225<br>(–20.1%) | n/a | 226<br>(–19.8%) | 227<br>(–19.4%) |
| [The Kyiv Independent](https://kyivindependent.com/) | 399 | 390<br>(–2.4%) | ***384<br>(–3.7%)*** | n/a | 387<br>(–3%) | n/a | 391<br>(–2.1%) | 395<br>(–1%) |
| [The Left](https://left.eu/) | 165 | 145<br>(–12%) | ***141<br>(–14.5%)*** | 152<br>(–7.8%) | 143<br>(–13.2%) | n/a | 146<br>(–11.6%) | 152<br>(–7.9%) |
| [The Register](https://www.theregister.com/) | 1118 | 893<br>(–20.1%) | ***841<br>(–24.7%)*** | n/a | 861<br>(–23%) | n/a | 896<br>(–19.8%) | 897<br>(–19.7%) |
| [The Spinoff](https://thespinoff.co.nz/) | 496 | 479<br>(–3.5%) | ***457<br>(–8%)*** | n/a | 460<br>(–7.2%) | n/a | 486<br>(–2%) | 490<br>(–1.2%) |
| [Threema](https://threema.com/en) | 694 | 465<br>(–33%) | ***362<br>(–47.8%)*** | n/a | 465<br>(–32.9%) | n/a | 489<br>(–29.6%) | 368<br>(–47%) |
| [Toss Tech](https://toss.tech/) | 303 | 301<br>(–0.7%) | ***300<br>(–0.8%)*** | 301<br>(–0.5%) | 300<br>(–0.8%) | n/a | 301<br>(–0.7%) | 301<br>(–0.6%) |
| [TPGi](https://www.tpgi.com/) | 369 | 353<br>(–4.4%) | ***351<br>(–4.9%)*** | n/a | 355<br>(–3.9%) | n/a | 355<br>(–3.9%) | 360<br>(–2.5%) |
| [Track AIPAC](https://www.trackaipac.com/) | 59 | 56<br>(–5%) | ***56<br>(–5.5%)*** | 57<br>(–3.3%) | 56<br>(–5.1%) | n/a | 56<br>(–4.8%) | 57<br>(–3.3%) |
| [Triodos Bank](https://www.triodos.com/en) | 82 | 79<br>(–4.2%) | ***78<br>(–4.7%)*** | 80<br>(–2.8%) | 79<br>(–4.4%) | n/a | 79<br>(–4%) | 79<br>(–4%) |
| [Tuta](https://tuta.com/) | 247 | 231<br>(–6.5%) | ***229<br>(–7.1%)*** | 239<br>(–3.1%) | 233<br>(–5.5%) | n/a | 233<br>(–5.5%) | 239<br>(–3.4%) |
| [United Nations](https://www.un.org/en/) | 163 | 140<br>(–14%) | ***135<br>(–17%)*** | 142<br>(–12.8%) | 135<br>(–16.8%) | n/a | 140<br>(–14.3%) | 141<br>(–13.1%) |
| [Vivaldi](https://vivaldi.com/) | 79 | 69<br>(–12.6%) | ***69<br>(–13.2%)*** | 71<br>(–10.8%) | 70<br>(–12.1%) | n/a | 70<br>(–12%) | 71<br>(–10.7%) |
| [W3C](https://www.w3.org/) | 48 | 38<br>(–20%) | ***38<br>(–20.3%)*** | 39<br>(–18.6%) | 38<br>(–19.9%) | n/a | 38<br>(–19.9%) | 39<br>(–18.5%) |
| [Wikimedia Foundation](https://wikimediafoundation.org/) | 230 | 219<br>(–4.9%) | ***218<br>(–5.3%)*** | 222<br>(–3.6%) | 219<br>(–4.8%) | n/a | 220<br>(–4.5%) | 222<br>(–3.7%) |
| [Wikipedia](https://en.wikipedia.org/wiki/Main_Page) | 254 | 239<br>(–6%) | ***235<br>(–7.5%)*** | 242<br>(–4.5%) | 235<br>(–7.3%) | n/a | 238<br>(–6%) | 242<br>(–4.6%) |
| [WordPress Blog](https://wordpress.com/blog/) | 229 | 208<br>(–9.1%) | ***206<br>(–9.9%)*** | 212<br>(–7.4%) | 208<br>(–9.1%) | n/a | 209<br>(–8.5%) | 212<br>(–7.3%) |
| [Yle](https://yle.fi/) | 499 | 494<br>(–1.1%) | ***469<br>(–6%)*** | n/a | 473<br>(–5.1%) | n/a | 494<br>(–1%) | 494<br>(–1%) |
| [報導者](https://www.twreporter.org/) | 342 | 339<br>(–1%) | ***330<br>(–3.6%)*** | n/a | 336<br>(–1.8%) | n/a | 340<br>(–0.6%) | 340<br>(–0.5%) |
| [博客园](https://www.cnblogs.com/) | 78 | 54<br>(–31.6%) | ***53<br>(–32.5%)*** | 56<br>(–28.3%) | 55<br>(–29.4%) | n/a | 56<br>(–28.8%) | 56<br>(–28.2%) |
| [稀土掘金](https://juejin.cn/) | 78 | 74<br>(–4.7%) | ***73<br>(–6.8%)*** | 75<br>(–3.3%) | 75<br>(–4%) | n/a | 75<br>(–3.9%) | 75<br>(–3.5%) |
| **Sites processed (of sites overall)** |  | 139/139 | 139/139 | 96/139 | 139/139 | n/a | 139/139 | 139/139 |
| **Average processing time** |  | 23 ms | 16 ms | 308 ms<br>(estimate) | 32 ms | n/a | ***4.9 ms*** | 99 ms |
| **Median processing time** |  | 12 ms | 8.0 ms | 207 ms<br>(estimate) | 16 ms | n/a | ***2.1 ms*** | 35 ms |
| **Average result (KB)** | 356 | 330<br>(–7.2%) | ***322<br>(–9.5%)*** | 346<br>(–2.6%) | 327<br>(–8%) | n/a | 331<br>(–6.9%) | 334<br>(–6.1%) |

## 2. Maximum Minification Compared

| Site | Original Size (KB) | [@swc/html](https://github.com/swc-project/swc) | [HTML Minifier](https://github.com/j9t/html-minifier) | [html­com­pressor.­com](https://htmlcompressor.com/) | [htmlnano](https://github.com/maltsev/htmlnano) | [minify](https://github.com/tdewolff/minify) | [minify-html](https://github.com/wilsonzlin/minify-html) | [minimize](https://github.com/Swaagie/minimize) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Minifier Test](https://hell.meiert.org/core/html/minifier-test.html) | 105 | 81<br>(–23.2%) | ***78<br>(–25.8%)*** | 84<br>(–19.6%) | 79<br>(–24.9%) | 82<br>(–21.7%) | 81<br>(–23.2%) | 90<br>(–14.6%) |
| [A List Apart](https://alistapart.com/) | 65 | 58<br>(–10.8%) | 43<br>(–34.6%) | 59<br>(–9.8%) | ***41<br>(–38%)*** | 59<br>(–10.1%) | 58<br>(–11.2%) | 61<br>(–7%) |
| [accessibility.nl](https://www.accessibility.nl/) | 137 | 112<br>(–18%) | 108<br>(–20.9%) | 113<br>(–17%) | ***108<br>(–21.2%)*** | 112<br>(–17.7%) | 112<br>(–17.7%) | 114<br>(–16.9%) |
| [African Declaration on Internet Rights](https://africaninternetrights.net/) | 62 | 50<br>(–20.2%) | ***49<br>(–21.4%)*** | 50<br>(–19.1%) | 49<br>(–21.1%) | 50<br>(–20.1%) | 50<br>(–20.1%) | 50<br>(–19.6%) |
| [AfricTivistes](https://www.africtivistes.org/) | 476 | 421<br>(–11.6%) | 409<br>(–14.1%) | n/a | ***404<br>(–15%)*** | 424<br>(–11%) | 425<br>(–10.8%) | 468<br>(–1.6%) |
| [Al-Haq](https://www.alhaq.org/) | 90 | 49<br>(–45.1%) | 42<br>(–53.5%) | 49<br>(–45.5%) | ***40<br>(–55.4%)*** | 48<br>(–47%) | 51<br>(–43%) | 64<br>(–29%) |
| [Amnesty International](https://www.amnesty.org/en/) | 119 | 108<br>(–9.8%) | 68<br>(–42.8%) | 109<br>(–8.3%) | ***68<br>(–43.1%)*** | 108<br>(–9.5%) | 108<br>(–9.2%) | 117<br>(–1.9%) |
| [Amnesty International Australia](https://www.amnesty.org.au/) | 191 | 154<br>(–19.2%) | 120<br>(–37%) | 154<br>(–19%) | ***117<br>(–38.7%)*** | n/a | 156<br>(–17.9%) | 168<br>(–11.6%) |
| [Association for Progressive Communications](https://www.apc.org/) | 53 | 45<br>(–15%) | ***44<br>(–17.9%)*** | 46<br>(–13%) | 44<br>(–16.9%) | 46<br>(–13.8%) | 46<br>(–14.1%) | 46<br>(–13.4%) |
| [BBC](https://www.bbc.co.uk/) | 685 | 641<br>(–6.5%) | ***630<br>(–8%)*** | n/a | 633<br>(–7.7%) | 654<br>(–4.6%) | 642<br>(–6.3%) | 680<br>(–0.7%) |
| [Bits of Freedom](https://www.bitsoffreedom.nl/) | 102 | 84<br>(–17.3%) | ***67<br>(–34.7%)*** | 86<br>(–15.1%) | 68<br>(–33.2%) | 83<br>(–18.4%) | 84<br>(–17.3%) | 87<br>(–14.7%) |
| [BITV 2.0](https://www.gesetze-im-internet.de/bitv_2_0/BJNR184300011.html) | 36 | 33<br>(–8.6%) | ***32<br>(–10.4%)*** | 35<br>(–2.6%) | 32<br>(–9.6%) | 34<br>(–6.1%) | 33<br>(–9.4%) | 35<br>(–2.4%) |
| [Canaltech](https://canaltech.com.br/) | 275 | 258<br>(–6.2%) | ***204<br>(–25.9%)*** | 271<br>(–1.3%) | 207<br>(–24.8%) | 258<br>(–6.2%) | 260<br>(–5.3%) | 272<br>(–1.2%) |
| [CCC](https://www.ccc.de/) | 71 | 53<br>(–24.9%) | ***53<br>(–25.7%)*** | 55<br>(–21.9%) | 53<br>(–25.7%) | 53<br>(–24.8%) | 54<br>(–24.4%) | 55<br>(–21.9%) |
| [CERN](https://home.cern/) | 357 | 327<br>(–8.4%) | 283<br>(–20.8%) | n/a | ***273<br>(–23.3%)*** | 332<br>(–6.9%) | 328<br>(–8.2%) | 344<br>(–3.5%) |
| [Citizen Lab](https://citizenlab.ca/) | 132 | 121<br>(–8%) | 88<br>(–33.4%) | 123<br>(–6.5%) | ***87<br>(–33.7%)*** | 121<br>(–8.4%) | 122<br>(–7.5%) | 125<br>(–4.7%) |
| [Codeberg](https://codeberg.org/) | 34 | 30<br>(–9.7%) | 28<br>(–18.1%) | 31<br>(–9.3%) | ***28<br>(–18.4%)*** | 30<br>(–10.3%) | 30<br>(–9.9%) | 31<br>(–7.9%) |
| [Coding Rights](https://codingrights.org/) | 123 | 103<br>(–16%) | ***81<br>(–34.3%)*** | 108<br>(–11.8%) | 83<br>(–32.6%) | 105<br>(–14.6%) | 105<br>(–14.6%) | 115<br>(–6%) |
| [Correctiv](https://correctiv.org/) | 318 | 289<br>(–9.1%) | ***260<br>(–18.3%)*** | n/a | 260<br>(–18.1%) | 292<br>(–8.2%) | 290<br>(–8.8%) | 295<br>(–7.2%) |
| [DeepSeek](https://www.deepseek.com/) | 113 | 108<br>(–5.2%) | ***85<br>(–25.2%)*** | 112<br>(–1.1%) | 85<br>(–24.8%) | 106<br>(–6.3%) | 108<br>(–4.4%) | 113<br>(–0.7%) |
| [Derechos Digitales](https://www.derechosdigitales.org/) | 112 | 96<br>(–14.2%) | 68<br>(–39.3%) | 99<br>(–11.8%) | ***68<br>(–39.3%)*** | 95<br>(–15%) | 98<br>(–12.8%) | 101<br>(–9.8%) |
| [Digital Rights Foundation](https://digitalrightsfoundation.pk/) | 278 | 216<br>(–22.4%) | ***178<br>(–36.2%)*** | 266<br>(–4.6%) | 178<br>(–36%) | 216<br>(–22.3%) | 218<br>(–21.8%) | 270<br>(–3.1%) |
| [Digital Rights Watch](https://digitalrightswatch.org.au/) | 23 | 16<br>(–30.4%) | 15<br>(–32.5%) | 16<br>(–29%) | ***15<br>(–32.7%)*** | 16<br>(–30.7%) | 16<br>(–30.5%) | 16<br>(–28.4%) |
| [DIN](https://www.din.de/) | 255 | 174<br>(–31.7%) | ***133<br>(–47.7%)*** | n/a | 134<br>(–47.3%) | n/a | 175<br>(–31.1%) | 183<br>(–28%) |
| [DLR](https://www.dlr.de/) | 547 | 512<br>(–6.5%) | 504<br>(–7.8%) | n/a | ***499<br>(–8.7%)*** | 504<br>(–7.8%) | 506<br>(–7.5%) | 544<br>(–0.5%) |
| [dxsrc](https://dxsrc.org/) | 237 | 237<br>(0%) | ***230<br>(–3.1%)*** | 236<br>(–0.2%) | 230<br>(–3%) | 237<br>(0%) | 237<br>(0%) | 256<br>(+7.9%) |
| [ECMAScript](https://tc39.es/ecma262/) | 7643 | 7175<br>(–6.1%) | ***7031<br>(–8%)*** | n/a | 7089<br>(–7.2%) | 7151<br>(–6.4%) | 7182<br>(–6%) | 7203<br>(–5.8%) |
| [EDRi](https://edri.org/) | 86 | 76<br>(–11.7%) | ***56<br>(–34.5%)*** | 78<br>(–9.2%) | 57<br>(–33.7%) | 76<br>(–11.3%) | 77<br>(–10.5%) | 80<br>(–6.5%) |
| [EFF](https://www.eff.org/) | 53 | 46<br>(–13.5%) | ***43<br>(–20.1%)*** | 48<br>(–10.4%) | 43<br>(–18.8%) | 46<br>(–13.6%) | 47<br>(–12.6%) | 48<br>(–10.1%) |
| [eMAG](https://emag.governoeletronico.gov.br/) | 240 | 192<br>(–20%) | ***188<br>(–21.6%)*** | 205<br>(–14.5%) | 200<br>(–16.6%) | 200<br>(–16.6%) | 188<br>(–21.4%) | 205<br>(–14.6%) |
| [European Alternatives](https://european-alternatives.eu/) | 50 | 33<br>(–33.9%) | ***31<br>(–38%)*** | 33<br>(–32.9%) | 31<br>(–37.7%) | 33<br>(–33.9%) | 33<br>(–33.5%) | 33<br>(–33%) |
| [European Green Party](https://europeangreens.eu/) | 448 | 436<br>(–2.7%) | 115<br>(–74.3%) | n/a | ***114<br>(–74.6%)*** | 439<br>(–2%) | 435<br>(–2.9%) | 445<br>(–0.5%) |
| [European Left Alliance](https://leftalliance.eu/) | 297 | 281<br>(–5.1%) | 243<br>(–17.9%) | n/a | ***240<br>(–19.1%)*** | 279<br>(–6.1%) | 282<br>(–4.9%) | 288<br>(–3%) |
| [European Network Against Racism](https://www.enar-eu.org/) | 212 | 196<br>(–7.7%) | ***143<br>(–32.7%)*** | 201<br>(–5.3%) | 144<br>(–32.2%) | 199<br>(–6.5%) | 197<br>(–7.3%) | 206<br>(–2.7%) |
| [Fairphone](https://www.fairphone.com/) | 155 | 94<br>(–39%) | ***83<br>(–46.4%)*** | n/a | 86<br>(–44.8%) | 94<br>(–39.3%) | 96<br>(–37.9%) | 101<br>(–34.9%) |
| [FAZ](https://www.faz.net/aktuell/) | 1515 | 1386<br>(–8.5%) | 1276<br>(–15.8%) | n/a | ***1265<br>(–16.5%)*** | 1455<br>(–3.9%) | 1451<br>(–4.2%) | 1456<br>(–3.9%) |
| [Folha de S.Paulo](https://www.folha.uol.com.br/) | 926 | 784<br>(–15.4%) | ***672<br>(–27.4%)*** | n/a | 711<br>(–23.3%) | 771<br>(–16.8%) | 804<br>(–13.2%) | 804<br>(–13.2%) |
| [Foundation for Media Alternatives](https://fma.ph/) | 122 | 112<br>(–8.4%) | 69<br>(–43.2%) | 115<br>(–5.9%) | ***68<br>(–44.4%)*** | 113<br>(–7.2%) | 113<br>(–7.2%) | 118<br>(–3.6%) |
| [Framasoft](https://framasoft.org/) | 72 | 64<br>(–10.9%) | ***58<br>(–19.4%)*** | 68<br>(–5.1%) | 59<br>(–18%) | 65<br>(–9.4%) | 64<br>(–10.9%) | 68<br>(–5.1%) |
| [French Tech](https://lafrenchtech.gouv.fr/) | 187 | 130<br>(–30.6%) | ***56<br>(–69.9%)*** | 132<br>(–29.4%) | 56<br>(–69.8%) | 131<br>(–29.8%) | 130<br>(–30.4%) | 138<br>(–26.4%) |
| [Front-End Social](https://front-end.social/) | 37 | 33<br>(–9.2%) | ***33<br>(–9.7%)*** | 35<br>(–4.4%) | 33<br>(–9.7%) | 35<br>(–5.5%) | 34<br>(–8.3%) | 35<br>(–4.2%) |
| [Gaza Maps](https://gazamaps.com/) | 15 | 12<br>(–19.3%) | ***10<br>(–31%)*** | 12<br>(–18.2%) | 10<br>(–30.4%) | 12<br>(–19.2%) | 12<br>(–19.1%) | 12<br>(–18.4%) |
| [Ground News](https://ground.news/) | 4618 | 4290<br>(–7.1%) | ***4208<br>(–8.9%)*** | n/a | 4228<br>(–8.4%) | 4287<br>(–7.2%) | 4286<br>(–7.2%) | 4603<br>(–0.3%) |
| [heise online](https://www.heise.de/) | 895 | 873<br>(–2.4%) | ***850<br>(–5%)*** | n/a | 857<br>(–4.2%) | 858<br>(–4.1%) | 876<br>(–2.1%) | 879<br>(–1.7%) |
| [Hiperderecho](https://hiperderecho.org/) | 62 | 54<br>(–11.9%) | 33<br>(–46.3%) | 57<br>(–8%) | ***33<br>(–46.9%)*** | 56<br>(–9.1%) | 55<br>(–11%) | 60<br>(–3.2%) |
| [Hong Kong Free Press](https://hongkongfp.com/) | 394 | 360<br>(–8.6%) | ***309<br>(–21.5%)*** | n/a | 311<br>(–21.2%) | 362<br>(–8.2%) | 364<br>(–7.6%) | 373<br>(–5.3%) |
| [HTML 3.2](https://www.w3.org/TR/2018/SPSD-html32-20180315/) | 123 | 119<br>(–2.9%) | ***119<br>(–3.4%)*** | 121<br>(–1.3%) | 120<br>(–2.5%) | 121<br>(–1.6%) | 119<br>(–2.8%) | 123<br>(+0.5%) |
| [HTML Living Standard](https://html.spec.whatwg.org/multipage/) | 152 | 151<br>(–0.3%) | ***151<br>(–0.4%)*** | 151<br>(–0.3%) | 151<br>(–0.4%) | 151<br>(–0.3%) | 151<br>(–0.2%) | 157<br>(+3.8%) |
| [Human Rights Watch](https://www.hrw.org/) | 283 | 236<br>(–16.4%) | ***223<br>(–21%)*** | 243<br>(–13.9%) | 225<br>(–20.6%) | 238<br>(–15.8%) | 240<br>(–15%) | 244<br>(–13.8%) |
| [IETF](https://www.ietf.org/) | 83 | 34<br>(–59.4%) | ***31<br>(–62.4%)*** | 35<br>(–58%) | 32<br>(–61.6%) | 34<br>(–59.8%) | 34<br>(–59.4%) | 35<br>(–58.3%) |
| [Igalia](https://www.igalia.com/) | 45 | 33<br>(–25%) | 33<br>(–26.7%) | 34<br>(–23.7%) | ***32<br>(–27.4%)*** | 33<br>(–25.6%) | 33<br>(–24.9%) | 34<br>(–22.6%) |
| [iLaw](https://www.ilaw.or.th/) | 410 | 350<br>(–14.7%) | ***287<br>(–29.9%)*** | n/a | 299<br>(–27%) | 351<br>(–14.4%) | 357<br>(–12.9%) | 387<br>(–5.6%) |
| [Infomaniak](https://www.infomaniak.com/en) | 2637 | 2617<br>(–0.7%) | 447<br>(–83%) | n/a | ***441<br>(–83.3%)*** | 2619<br>(–0.7%) | 2620<br>(–0.6%) | 2630<br>(–0.3%) |
| [InfoQ China](https://www.infoq.cn/) | 684 | 656<br>(–4.1%) | 591<br>(–13.6%) | n/a | ***498<br>(–27.3%)*** | 657<br>(–3.9%) | 657<br>(–4%) | 662<br>(–3.3%) |
| [inkyfada](https://inkyfada.com/fr/) | 300 | 260<br>(–13.1%) | ***192<br>(–35.8%)*** | n/a | 203<br>(–32.4%) | 258<br>(–13.9%) | 264<br>(–11.8%) | 269<br>(–10.2%) |
| [Intervozes](https://intervozes.org.br/) | 151 | 136<br>(–10.3%) | ***119<br>(–21.5%)*** | 142<br>(–6%) | 120<br>(–21%) | 136<br>(–10%) | 138<br>(–9%) | 144<br>(–4.9%) |
| [iTnews](https://www.itnews.com.au/) | 140 | 80<br>(–42.9%) | ***76<br>(–45.8%)*** | 83<br>(–40.6%) | 78<br>(–44.3%) | 81<br>(–41.7%) | 80<br>(–42.8%) | 83<br>(–40.8%) |
| [ITWeb](https://www.itweb.co.za/) | 338 | 307<br>(–9.2%) | 182<br>(–46.1%) | n/a | ***181<br>(–46.5%)*** | 313<br>(–7.6%) | 312<br>(–7.9%) | 317<br>(–6.3%) |
| [Jinbonet](https://act.jinbo.net/) | 414 | 342<br>(–17.3%) | 176<br>(–57.4%) | n/a | ***169<br>(–59.2%)*** | 347<br>(–16.3%) | 342<br>(–17.3%) | 402<br>(–2.9%) |
| [Kathmandu Post](https://kathmandupost.com/) | 117 | 108<br>(–7.9%) | ***98<br>(–16.6%)*** | 109<br>(–6.7%) | 101<br>(–13.8%) | 106<br>(–9.2%) | 111<br>(–5.3%) | 115<br>(–2.1%) |
| [KDE](https://kde.org/) | 51 | 51<br>(–1.5%) | 44<br>(–14.4%) | 51<br>(–0.8%) | ***44<br>(–14.4%)*** | 51<br>(–0.6%) | 51<br>(–1.6%) | 51<br>(0%) |
| [Kenya Human Rights Commission](https://www.khrc.or.ke/) | 271 | 241<br>(–10.8%) | 238<br>(–12.2%) | 259<br>(–4.3%) | ***236<br>(–12.6%)*** | 244<br>(–9.8%) | 254<br>(–6.3%) | 253<br>(–6.5%) |
| [KICTANet](https://www.kictanet.or.ke/) | 1015 | 965<br>(–4.9%) | 938<br>(–7.6%) | n/a | ***927<br>(–8.7%)*** | 968<br>(–4.7%) | 963<br>(–5.1%) | 991<br>(–2.3%) |
| [Kloop](https://kloop.kg/) | 199 | 161<br>(–19.1%) | ***130<br>(–35%)*** | 181<br>(–9.2%) | 132<br>(–33.9%) | 172<br>(–13.8%) | 163<br>(–18.1%) | 187<br>(–6.2%) |
| [KoRo](https://www.koro.com/) | 830 | 773<br>(–6.8%) | ***758<br>(–8.7%)*** | n/a | 764<br>(–7.9%) | 787<br>(–5.2%) | 783<br>(–5.6%) | 800<br>(–3.6%) |
| [La Quadrature du Net](https://www.laquadrature.net/) | 54 | 43<br>(–21.1%) | 27<br>(–50.1%) | 45<br>(–17.5%) | ***25<br>(–53%)*** | 44<br>(–17.9%) | 44<br>(–19.1%) | 46<br>(–14%) |
| [Ladybird](https://ladybird.org/) | 37 | 35<br>(–6.4%) | 34<br>(–9.2%) | 35<br>(–6%) | ***34<br>(–9.7%)*** | 35<br>(–6.6%) | 35<br>(–6.3%) | 35<br>(–5.3%) |
| [Leanpub](https://leanpub.com/) | 530 | 501<br>(–5.6%) | 483<br>(–9%) | n/a | ***480<br>(–9.4%)*** | 504<br>(–5%) | 502<br>(–5.4%) | 522<br>(–1.6%) |
| [Legal Resources Centre](https://lrc.org.za/) | 262 | 254<br>(–3.2%) | 216<br>(–17.8%) | 258<br>(–1.7%) | ***208<br>(–20.9%)*** | 256<br>(–2.6%) | 254<br>(–3.2%) | 260<br>(–0.9%) |
| [Legge Stanca](https://www.gazzettaufficiale.it/atto/serie_generale/caricaDettaglioAtto/originario?atto.dataPubblicazioneGazzetta=2004-01-17&atto.codiceRedazionale=004G0015&elenco30giorni=false) | 17 | 9<br>(–45.8%) | ***9<br>(–47.8%)*** | 10<br>(–42.7%) | 9<br>(–47.1%) | 9<br>(–45.8%) | 10<br>(–40.3%) | 12<br>(–27.5%) |
| [Mada Masr](https://www.madamasr.com/en/) | 172 | 141<br>(–17.9%) | ***65<br>(–62.5%)*** | 145<br>(–16%) | 116<br>(–32.4%) | 141<br>(–18.2%) | 143<br>(–16.8%) | 150<br>(–13.2%) |
| [Mastodon](https://mastodon.social/explore) | 36 | 33<br>(–9.3%) | ***33<br>(–9.8%)*** | 35<br>(–4.4%) | 33<br>(–9.7%) | 34<br>(–5.5%) | 33<br>(–8.3%) | 35<br>(–4.3%) |
| [MDN](https://developer.mozilla.org/en-US/) | 117 | 68<br>(–41.6%) | 66<br>(–43.2%) | 71<br>(–39%) | ***60<br>(–48.4%)*** | 68<br>(–41.5%) | 68<br>(–41.5%) | 71<br>(–39.3%) |
| [Médecins Sans Frontières](https://www.msf.org/) | 347 | 300<br>(–13.7%) | ***217<br>(–37.4%)*** | n/a | 219<br>(–36.8%) | 278<br>(–20.1%) | 305<br>(–12.1%) | 305<br>(–12.1%) |
| [Media Foundation for West Africa](https://mfwa.org/) | 326 | 289<br>(–11.4%) | ***240<br>(–26.3%)*** | n/a | 255<br>(–21.7%) | 284<br>(–12.9%) | 291<br>(–10.8%) | 302<br>(–7.4%) |
| [Meduza](https://meduza.io/en) | 182 | 150<br>(–17.7%) | ***148<br>(–18.9%)*** | n/a | 148<br>(–18.7%) | 149<br>(–18.1%) | 151<br>(–17.1%) | 180<br>(–0.7%) |
| [Mistral AI](https://mistral.ai/) | 298 | 282<br>(–5.3%) | ***179<br>(–39.9%)*** | n/a | 187<br>(–37.3%) | 273<br>(–8.3%) | 287<br>(–3.6%) | 295<br>(–1%) |
| [Mondoweiss](https://mondoweiss.net/) | 126 | 110<br>(–12.5%) | 92<br>(–27.2%) | 112<br>(–11.1%) | ***91<br>(–27.4%)*** | 111<br>(–11.8%) | 111<br>(–12%) | 114<br>(–9.3%) |
| [Mozilla](https://www.mozilla.org/) | 47 | 35<br>(–24.3%) | ***32<br>(–31.9%)*** | 36<br>(–22.1%) | 32<br>(–31.8%) | 35<br>(–25.2%) | 35<br>(–25.5%) | 36<br>(–22.9%) |
| [netzpolitik.org](https://netzpolitik.org/) | 346 | 308<br>(–10.8%) | 262<br>(–24.2%) | n/a | ***260<br>(–24.8%)*** | 315<br>(–9%) | 309<br>(–10.5%) | 323<br>(–6.7%) |
| [Nextcloud](https://nextcloud.com/) | 242 | 199<br>(–17.6%) | ***177<br>(–26.7%)*** | 207<br>(–14.6%) | 178<br>(–26.4%) | 200<br>(–17.3%) | 205<br>(–15.4%) | 218<br>(–9.9%) |
| [Nikkei](https://www.nikkei.com/) | 712 | 661<br>(–7.1%) | ***627<br>(–11.9%)*** | n/a | 642<br>(–9.7%) | 686<br>(–3.5%) | 664<br>(–6.7%) | 702<br>(–1.3%) |
| [noyb](https://noyb.eu/en) | 46 | 35<br>(–25.3%) | ***34<br>(–27.7%)*** | 35<br>(–23.6%) | 34<br>(–27.3%) | 35<br>(–25.2%) | 35<br>(–25.3%) | 35<br>(–23.9%) |
| [Omas gegen Rechts](https://www.omas-gegen-rechts.org/) | 123 | 113<br>(–8.3%) | 68<br>(–44.9%) | 116<br>(–5.8%) | ***64<br>(–47.9%)*** | 114<br>(–7.3%) | 114<br>(–7.7%) | 120<br>(–2.9%) |
| [Open Net Korea](https://www.opennetkorea.org/) | 365 | 354<br>(–3.3%) | 122<br>(–66.5%) | n/a | ***118<br>(–67.8%)*** | 359<br>(–1.8%) | 354<br>(–3.1%) | 363<br>(–0.7%) |
| [Open Rights Group](https://www.openrightsgroup.org/) | 110 | 97<br>(–11.2%) | 60<br>(–45.5%) | 102<br>(–7.2%) | ***58<br>(–46.7%)*** | 100<br>(–8.7%) | 98<br>(–10.9%) | 104<br>(–5.2%) |
| [OpenMedia](https://openmedia.org/) | 58 | 49<br>(–14.9%) | ***46<br>(–20.8%)*** | 50<br>(–13.6%) | 48<br>(–17.1%) | 49<br>(–14.5%) | 49<br>(–14.4%) | 50<br>(–13.6%) |
| [Opera](https://www.opera.com/) | 193 | 137<br>(–28.9%) | ***89<br>(–53.8%)*** | 143<br>(–25.8%) | 91<br>(–53%) | 141<br>(–26.9%) | 138<br>(–28.3%) | 143<br>(–25.9%) |
| [OSCE](https://www.osce.org/) | 175 | 144<br>(–18%) | ***140<br>(–19.9%)*** | 147<br>(–16%) | 143<br>(–18.2%) | 146<br>(–16.7%) | 145<br>(–17%) | 147<br>(–15.8%) |
| [OZeWAI](https://ozewai.org/) | 146 | 135<br>(–7.9%) | 86<br>(–41.5%) | 140<br>(–4.7%) | ***81<br>(–44.8%)*** | 138<br>(–5.5%) | 135<br>(–7.7%) | 143<br>(–2.2%) |
| [Página 12](https://www.pagina12.com.ar/) | 931 | 894<br>(–4%) | 840<br>(–9.8%) | n/a | ***838<br>(–10%)*** | 874<br>(–6.1%) | 876<br>(–6%) | 925<br>(–0.7%) |
| [Paradigm Initiative](https://paradigmhq.org/) | 427 | 348<br>(–18.3%) | ***305<br>(–28.4%)*** | n/a | 307<br>(–27.9%) | 352<br>(–17.4%) | 352<br>(–17.5%) | 401<br>(–5.9%) |
| [PC Watch](https://pc.watch.impress.co.jp/) | 181 | 153<br>(–15.7%) | ***144<br>(–20.6%)*** | 161<br>(–11.1%) | 144<br>(–20.4%) | 152<br>(–15.9%) | 156<br>(–13.9%) | 177<br>(–2.5%) |
| [Piccalilli](https://piccalil.li/) | 80 | 75<br>(–5.8%) | 65<br>(–17.9%) | 77<br>(–3%) | ***64<br>(–19.2%)*** | 74<br>(–6.6%) | 76<br>(–4.9%) | 78<br>(–2.4%) |
| [Pollicy](https://pollicy.org/) | 83 | 60<br>(–28%) | ***46<br>(–44.7%)*** | 62<br>(–25%) | 48<br>(–42%) | 58<br>(–30.6%) | 62<br>(–25.6%) | 63<br>(–24.6%) |
| [Proton](https://proton.me/) | 435 | 390<br>(–10.4%) | 381<br>(–12.4%) | n/a | ***378<br>(–13.1%)*** | 394<br>(–9.5%) | 398<br>(–8.6%) | 427<br>(–2%) |
| [Public Eye](https://www.publiceye.ch/en) | 289 | 188<br>(–35.2%) | ***77<br>(–73.5%)*** | 189<br>(–34.8%) | 186<br>(–35.9%) | 187<br>(–35.4%) | 189<br>(–34.8%) | 190<br>(–34.4%) |
| [Qiita](https://qiita.com/) | 428 | 408<br>(–4.7%) | ***347<br>(–19%)*** | n/a | 353<br>(–17.5%) | 410<br>(–4.3%) | 411<br>(–4%) | 420<br>(–1.9%) |
| [Qooxdoo](https://qooxdoo.org/) | 37 | 28<br>(–23.4%) | ***21<br>(–42.5%)*** | 32<br>(–13.5%) | 22<br>(–41.7%) | 28<br>(–24.1%) | 29<br>(–21.5%) | 30<br>(–19.5%) |
| [Qwant](https://www.qwant.com/) | 137 | 121<br>(–11.8%) | ***115<br>(–16.3%)*** | 135<br>(–1.4%) | 116<br>(–15.6%) | 120<br>(–12.3%) | 121<br>(–11.4%) | 135<br>(–1.3%) |
| [R3D](https://r3d.mx/) | 309 | 297<br>(–4%) | 107<br>(–65.3%) | n/a | ***106<br>(–65.6%)*** | 301<br>(–2.6%) | 297<br>(–4%) | 305<br>(–1.3%) |
| [Rappler](https://www.rappler.com/) | 796 | 735<br>(–7.7%) | ***459<br>(–42.3%)*** | n/a | 463<br>(–41.8%) | 732<br>(–8.1%) | 743<br>(–6.6%) | 768<br>(–3.5%) |
| [REJECT AIPAC](https://rejectaipac.org/) | 71 | 64<br>(–9.1%) | 44<br>(–37.6%) | 66<br>(–6.6%) | ***43<br>(–39.2%)*** | 66<br>(–7.4%) | 65<br>(–8.1%) | 69<br>(–2%) |
| [Reporters Without Borders](https://rsf.org/en) | 114 | 104<br>(–9.4%) | ***95<br>(–17.4%)*** | 106<br>(–7.2%) | 95<br>(–17.1%) | 104<br>(–9.5%) | 104<br>(–9.3%) | 106<br>(–7.4%) |
| [Research ICT Africa](https://researchictafrica.net/) | 183 | 164<br>(–10.4%) | 141<br>(–22.9%) | 171<br>(–6.6%) | ***140<br>(–23.6%)*** | 165<br>(–9.8%) | 166<br>(–9.3%) | 174<br>(–4.9%) |
| [RIPE NCC](https://www.ripe.net/) | 134 | 91<br>(–32.1%) | ***83<br>(–37.8%)*** | 93<br>(–30.6%) | 83<br>(–37.8%) | 91<br>(–32.1%) | 91<br>(–32.1%) | 94<br>(–30%) |
| [SAFEnet](https://safenet.or.id/) | 268 | 233<br>(–12.9%) | ***208<br>(–22.4%)*** | 244<br>(–8.8%) | 211<br>(–21.2%) | 231<br>(–13.6%) | 236<br>(–11.7%) | 246<br>(–8%) |
| [Scrum Guide](https://scrumguides.org/scrum-guide.html) | 34 | 31<br>(–9.9%) | ***30<br>(–11.1%)*** | 32<br>(–7.3%) | 30<br>(–11%) | 31<br>(–10.3%) | 31<br>(–10%) | 31<br>(–7.8%) |
| [SELFHTML](https://wiki.selfhtml.org/) | 21 | 18<br>(–14.2%) | ***17<br>(–16.5%)*** | 18<br>(–11.8%) | 17<br>(–16.3%) | 18<br>(–14.1%) | 18<br>(–14.4%) | 18<br>(–11.4%) |
| [SFLC.in](https://sflc.in/) | 213 | 202<br>(–4.8%) | ***173<br>(–18.5%)*** | 210<br>(–1.4%) | 175<br>(–17.7%) | 206<br>(–3.3%) | 204<br>(–4.2%) | 210<br>(–1.1%) |
| [SitePoint](https://www.sitepoint.com/) | 228 | 215<br>(–5.4%) | ***203<br>(–11%)*** | 218<br>(–4.1%) | 205<br>(–10%) | 214<br>(–6.2%) | 217<br>(–4.6%) | 226<br>(–0.7%) |
| [Smashing Magazine](https://www.smashingmagazine.com/) | 289 | 287<br>(–0.9%) | 276<br>(–4.7%) | 289<br>(–0.1%) | ***275<br>(–5%)*** | 289<br>(–0.2%) | 287<br>(–0.9%) | 290<br>(0%) |
| [SMEX](https://smex.org/) | 178 | 168<br>(–5.7%) | 132<br>(–26.1%) | 173<br>(–2.7%) | ***127<br>(–28.6%)*** | 169<br>(–5.1%) | 169<br>(–5.2%) | 176<br>(–1.5%) |
| [Solidar](https://www.solidar.org/) | 363 | 332<br>(–8.4%) | 241<br>(–33.6%) | n/a | ***207<br>(–43%)*** | 344<br>(–5.3%) | 334<br>(–7.9%) | 357<br>(–1.6%) |
| [Startup-Verband](https://startupverband.de/) | 59 | 42<br>(–28.8%) | ***40<br>(–32.7%)*** | 43<br>(–27.5%) | 40<br>(–31.8%) | 42<br>(–28.9%) | 42<br>(–28.4%) | 43<br>(–27.4%) |
| [TAZ](https://taz.de/) | 406 | 338<br>(–16.8%) | ***307<br>(–24.5%)*** | n/a | 332<br>(–18.3%) | 347<br>(–14.4%) | 353<br>(–13%) | 380<br>(–6.3%) |
| [TEDIC](https://www.tedic.org/) | 99 | 81<br>(–17.8%) | ***49<br>(–50%)*** | 83<br>(–16%) | 50<br>(–49.5%) | 82<br>(–16.8%) | 83<br>(–16%) | 89<br>(–10.1%) |
| [TetraLogical](https://tetralogical.com/) | 93 | 86<br>(–7.8%) | ***82<br>(–11.4%)*** | 87<br>(–6%) | 83<br>(–10.2%) | 84<br>(–9.1%) | 87<br>(–6.3%) | 87<br>(–5.9%) |
| [The Daily Star](https://www.thedailystar.net/) | 281 | 220<br>(–21.7%) | ***211<br>(–25%)*** | 226<br>(–19.6%) | 213<br>(–24.3%) | 221<br>(–21.6%) | 224<br>(–20.4%) | 227<br>(–19.4%) |
| [The Kyiv Independent](https://kyivindependent.com/) | 399 | 371<br>(–7%) | ***348<br>(–12.8%)*** | n/a | 351<br>(–11.9%) | 373<br>(–6.5%) | 371<br>(–7%) | 395<br>(–1%) |
| [The Left](https://left.eu/) | 165 | 139<br>(–15.8%) | ***123<br>(–25.4%)*** | 148<br>(–10.1%) | 125<br>(–24.5%) | 140<br>(–14.8%) | 141<br>(–14.6%) | 152<br>(–7.9%) |
| [The Register](https://www.theregister.com/) | 1118 | 842<br>(–24.7%) | ***765<br>(–31.6%)*** | n/a | 785<br>(–29.7%) | 846<br>(–24.3%) | 855<br>(–23.5%) | 897<br>(–19.7%) |
| [The Spinoff](https://thespinoff.co.nz/) | 496 | 478<br>(–3.7%) | ***433<br>(–12.7%)*** | n/a | 450<br>(–9.4%) | 484<br>(–2.5%) | 486<br>(–2%) | 490<br>(–1.2%) |
| [Threema](https://threema.com/en) | 694 | 465<br>(–33%) | ***347<br>(–50%)*** | n/a | 349<br>(–49.7%) | 417<br>(–40%) | 384<br>(–44.7%) | 368<br>(–47%) |
| [Toss Tech](https://toss.tech/) | 303 | 293<br>(–3.4%) | 289<br>(–4.5%) | 293<br>(–3.1%) | ***289<br>(–4.5%)*** | 291<br>(–3.7%) | 291<br>(–4%) | 301<br>(–0.6%) |
| [TPGi](https://www.tpgi.com/) | 369 | 325<br>(–12%) | 299<br>(–19.2%) | n/a | ***273<br>(–26.2%)*** | 332<br>(–10.1%) | 338<br>(–8.6%) | 360<br>(–2.5%) |
| [Track AIPAC](https://www.trackaipac.com/) | 59 | 56<br>(–5%) | 55<br>(–6.1%) | 57<br>(–3.3%) | ***55<br>(–6.3%)*** | 56<br>(–4.9%) | 56<br>(–4.8%) | 57<br>(–3.3%) |
| [Triodos Bank](https://www.triodos.com/en) | 82 | 78<br>(–4.6%) | 77<br>(–6.5%) | 79<br>(–3.3%) | ***76<br>(–7.2%)*** | 79<br>(–4.3%) | 79<br>(–4.4%) | 79<br>(–4%) |
| [Tuta](https://tuta.com/) | 247 | 231<br>(–6.5%) | ***225<br>(–9%)*** | 239<br>(–3.2%) | 226<br>(–8.3%) | 231<br>(–6.5%) | 233<br>(–5.7%) | 239<br>(–3.4%) |
| [United Nations](https://www.un.org/en/) | 163 | 136<br>(–16.6%) | 90<br>(–44.4%) | 131<br>(–19.4%) | ***90<br>(–44.7%)*** | 132<br>(–19%) | 136<br>(–16.7%) | 141<br>(–13.1%) |
| [Vivaldi](https://vivaldi.com/) | 79 | 67<br>(–15.3%) | ***61<br>(–23.1%)*** | 70<br>(–12.4%) | 62<br>(–22.2%) | n/a | 68<br>(–13.8%) | 71<br>(–10.7%) |
| [W3C](https://www.w3.org/) | 48 | 37<br>(–23.9%) | ***34<br>(–28.9%)*** | 37<br>(–22.5%) | 34<br>(–28.6%) | 37<br>(–23.9%) | 37<br>(–23.8%) | 39<br>(–18.5%) |
| [Wikimedia Foundation](https://wikimediafoundation.org/) | 230 | 210<br>(–8.8%) | ***162<br>(–29.8%)*** | 216<br>(–6.2%) | 165<br>(–28.1%) | 213<br>(–7.5%) | 211<br>(–8.3%) | 222<br>(–3.7%) |
| [Wikipedia](https://en.wikipedia.org/wiki/Main_Page) | 254 | 238<br>(–6.2%) | ***221<br>(–12.8%)*** | 242<br>(–4.8%) | 221<br>(–12.7%) | 239<br>(–5.9%) | 238<br>(–6.2%) | 242<br>(–4.6%) |
| [WordPress Blog](https://wordpress.com/blog/) | 229 | 185<br>(–19.1%) | ***155<br>(–32.2%)*** | 198<br>(–13.7%) | 156<br>(–31.9%) | 188<br>(–18%) | 196<br>(–14.5%) | 212<br>(–7.3%) |
| [Yle](https://yle.fi/) | 499 | 451<br>(–9.7%) | 407<br>(–18.4%) | n/a | ***405<br>(–18.9%)*** | 454<br>(–9%) | 449<br>(–10%) | 494<br>(–1%) |
| [報導者](https://www.twreporter.org/) | 342 | 315<br>(–7.9%) | ***282<br>(–17.5%)*** | n/a | 287<br>(–16%) | 322<br>(–5.8%) | 317<br>(–7.4%) | 340<br>(–0.5%) |
| [博客园](https://www.cnblogs.com/) | 78 | 53<br>(–32.2%) | ***49<br>(–37%)*** | 56<br>(–28.8%) | 51<br>(–34.4%) | 53<br>(–31.8%) | 56<br>(–29%) | 56<br>(–28.2%) |
| [稀土掘金](https://juejin.cn/) | 78 | 66<br>(–15.6%) | ***59<br>(–24.3%)*** | 73<br>(–6%) | 60<br>(–23.4%) | 65<br>(–16.1%) | 66<br>(–14.8%) | 75<br>(–3.5%) |
| **Sites processed (of sites overall)** |  | 139/139 | 139/139 | 93/139 | 139/139 | 136/139 | 139/139 | 139/139 |
| **Average processing time** |  | 29 ms | 39 ms | 1002 ms<br>(estimate) | 178 ms | ***6.6 ms*** | 8.1 ms | 99 ms |
| **Median processing time** |  | 14 ms | 21 ms | 913 ms<br>(estimate) | 88 ms | ***3.9 ms*** | ***4.1 ms*** | 35 ms |
| **Average result (KB)** | 356 | 320<br>(–9.9%) | ***270<br>(–24.1%)*** | 345<br>(–2.9%) | 272<br>(–23.6%) | 322<br>(–9.5%) | 322<br>(–9.5%) | 334<br>(–6.1%) |

Benchmarks last updated: Dec 3, 2026 (Node.js 26.14.0, macOS 15.7.9, Apple M4)
<!-- End auto-generated -->

## Notes

* Minifiers:
  - @swc/html runs with `collapseWhitespaces: 'smart'`, as its more aggressive `'all'` removes whitespace between inline elements, fusing words (e.g., “and <a>videos</a> and” becomes “andvideosand”).
  - [HTML Minifier Next](https://github.com/j9t/html-minifier-next) isn’t included anymore as it was merged with and continues as HTML Minifier (as of HTML Minifier 5).
  - HTML Minifier Terser is not included due to several issues that distort the data at the expense of minifier users: For example, in HTML minification, it removes whitespace around newer inline elements (changing text) and drops some closing tags (e.g., `</a>`, which turns subsequent content into links); in CSS minification, it removes nested rules as well as `@scope` blocks (last confirmed Oct 15, 2026).
  - htmlcompressor.com incorrectly converts no-break spaces to spaces which can give an impression of greater effectiveness (last confirmed Apr 4, 2026).
  - htmlnano’s maximum minification removes some code that is in use—e.g., SVG sprite symbols that other SVGs reference, `:host` rules of declarative shadow DOM, and no-break spaces next to elements—which can give an impression of greater effectiveness (last confirmed Oct 1, 2026).
  - minify can’t limit minification to HTML (it always minifies CSS and JavaScript, too), which is why it only takes part in maximum minification.
    + Note: minify’s npm package includes native libraries for macOS on ARM, Linux on x64 and ARM, and Windows on x64; on other platforms, building the library requires Go 1.24+ and a C compiler (without it, minify’s results will show as “n/a”).
  - Minimize only minifies HTML.
* Sites: The sample set (sites.json) is shared with [HTML Minifier’s backtest](https://github.com/j9t/html-minifier/blob/main/backtest/sites.json)—when changing one, change both. Reserves are kept in sites.backup.json.
* Configuration: Each minifier runs with a general configuration for all sites. Where a minifier offers a dedicated option to handle a case correctly (e.g., HTML Minifier’s `inlineCustomElements` for custom elements that are displayed inline), its output is not considered incorrect, even when that option isn’t set here (specifying custom settings for all sites for all minifiers is impractical).
* Calculation:
  - Calculations are done based on bytes, which are used to compare effectiveness.
  - Failed sites are not excluded from the calculation for the average result, but counted as unminified. This avoids test failures advantaging the respective minifier.
  - Processing times cover the minification call only (not reading, writing, or compressing files). Each local minifier runs in its own process and first runs once on all sites (untimed) to warm up. Per site, each then gets three more untimed warm-up runs, followed by five timed runs that the minifiers take in turns, in rotating order, so that system load affects all of them alike; the median of these runs is the site’s time. Sites are only timed when the system is mostly idle, and unsteady timings get re-measured. Minification caches that persist across calls are disabled where possible.
  - Average and median processing times of local minifiers are based on the sites all of them processed. Times within 5% of the fastest also count as fastest, as smaller differences are within measurement noise. htmlcompressor.com’s times are estimates: the difference between its response time and that of a request with the same content but minification off (which still removes comments). Network jitter makes estimates for single sites unreliable, so only averages and medians are shown, only if the average exceeds twice its standard error (otherwise “network noise”), and they don’t count as fastest.
* Benchmarks are currently run manually but may be automated in the future.
* Website: The results are also available on [the project website](https://j9t.github.io/minifier-benchmarks/), whose data (`site/public/data/`) each benchmark run updates. To preview the site locally, run `npm run serve`; `npm run build:site` builds the minified site into site/build/ (`npm run preview:site` serves that build).