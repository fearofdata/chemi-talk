/**
 * 음력 변환 전용 번들 (assets/lunar.js)
 * src/core/lunar.js가 음력 생일을 만났을 때만 이 파일을 불러온다.
 * 기본(양력) 사용자는 내려받지 않으므로 앱 번들(app.js)은 가벼운 채로 둔다.
 */
import { Solar, Lunar, LunarYear, LunarMonth } from 'lunar-javascript';

window.__lunarBridge = { Solar, Lunar, LunarYear, LunarMonth };
