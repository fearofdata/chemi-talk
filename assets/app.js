/* 오늘의 사주 — build 산출물. 원본은 src/ (npm run build로 재생성) */
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e2) {
      throw mod = 0, e2;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // node_modules/manseryeok/dist/constants.js
  var require_constants = __commonJS({
    "node_modules/manseryeok/dist/constants.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.DAY_PILLAR_ANCHOR = exports.TEN_GOD_HANJA = exports.ELEMENT_CONTROLS = exports.ELEMENT_GENERATES = exports.MONTH_BRANCHES = exports.BRANCH_MAIN_STEM = exports.BRANCH_ELEMENTS = exports.STEM_ELEMENTS = exports.FIVE_ELEMENTS = exports.YIN_YANG = exports.EARTHLY_BRANCHES_HANJA = exports.EARTHLY_BRANCHES = exports.HEAVENLY_STEMS_HANJA = exports.HEAVENLY_STEMS = void 0;
      exports.HEAVENLY_STEMS = ["\uAC11", "\uC744", "\uBCD1", "\uC815", "\uBB34", "\uAE30", "\uACBD", "\uC2E0", "\uC784", "\uACC4"];
      exports.HEAVENLY_STEMS_HANJA = [
        "\u7532",
        "\u4E59",
        "\u4E19",
        "\u4E01",
        "\u620A",
        "\u5DF1",
        "\u5E9A",
        "\u8F9B",
        "\u58EC",
        "\u7678"
      ];
      exports.EARTHLY_BRANCHES = [
        "\uC790",
        "\uCD95",
        "\uC778",
        "\uBB18",
        "\uC9C4",
        "\uC0AC",
        "\uC624",
        "\uBBF8",
        "\uC2E0",
        "\uC720",
        "\uC220",
        "\uD574"
      ];
      exports.EARTHLY_BRANCHES_HANJA = [
        "\u5B50",
        "\u4E11",
        "\u5BC5",
        "\u536F",
        "\u8FB0",
        "\u5DF3",
        "\u5348",
        "\u672A",
        "\u7533",
        "\u9149",
        "\u620C",
        "\u4EA5"
      ];
      exports.YIN_YANG = ["\uC591", "\uC74C"];
      exports.FIVE_ELEMENTS = ["\uBAA9", "\uD654", "\uD1A0", "\uAE08", "\uC218"];
      exports.STEM_ELEMENTS = [
        "\uBAA9",
        "\uBAA9",
        "\uD654",
        "\uD654",
        "\uD1A0",
        "\uD1A0",
        "\uAE08",
        "\uAE08",
        "\uC218",
        "\uC218"
      ];
      exports.BRANCH_ELEMENTS = [
        "\uC218",
        // 자
        "\uD1A0",
        // 축
        "\uBAA9",
        // 인
        "\uBAA9",
        // 묘
        "\uD1A0",
        // 진
        "\uD654",
        // 사
        "\uD654",
        // 오
        "\uD1A0",
        // 미
        "\uAE08",
        // 신
        "\uAE08",
        // 유
        "\uD1A0",
        // 술
        "\uC218"
        // 해
      ];
      exports.BRANCH_MAIN_STEM = {
        \uC790: "\uACC4",
        \uCD95: "\uAE30",
        \uC778: "\uAC11",
        \uBB18: "\uC744",
        \uC9C4: "\uBB34",
        \uC0AC: "\uBCD1",
        \uC624: "\uC815",
        \uBBF8: "\uAE30",
        \uC2E0: "\uACBD",
        \uC720: "\uC2E0",
        \uC220: "\uBB34",
        \uD574: "\uC784"
      };
      exports.MONTH_BRANCHES = {
        1: "\uC778",
        2: "\uBB18",
        3: "\uC9C4",
        4: "\uC0AC",
        5: "\uC624",
        6: "\uBBF8",
        7: "\uC2E0",
        8: "\uC720",
        9: "\uC220",
        10: "\uD574",
        11: "\uC790",
        12: "\uCD95"
      };
      exports.ELEMENT_GENERATES = {
        \uBAA9: "\uD654",
        \uD654: "\uD1A0",
        \uD1A0: "\uAE08",
        \uAE08: "\uC218",
        \uC218: "\uBAA9"
      };
      exports.ELEMENT_CONTROLS = {
        \uBAA9: "\uD1A0",
        \uD1A0: "\uC218",
        \uC218: "\uD654",
        \uD654: "\uAE08",
        \uAE08: "\uBAA9"
      };
      exports.TEN_GOD_HANJA = {
        \uBE44\uACAC: "\u6BD4\u80A9",
        \uAC81\uC7AC: "\u52AB\u8CA1",
        \uC2DD\uC2E0: "\u98DF\u795E",
        \uC0C1\uAD00: "\u50B7\u5B98",
        \uD3B8\uC7AC: "\u504F\u8CA1",
        \uC815\uC7AC: "\u6B63\u8CA1",
        \uD3B8\uAD00: "\u504F\u5B98",
        \uC815\uAD00: "\u6B63\u5B98",
        \uD3B8\uC778: "\u504F\u5370",
        \uC815\uC778: "\u6B63\u5370"
      };
      exports.DAY_PILLAR_ANCHOR = {
        year: 1992,
        month: 10,
        day: 24,
        ganjiIndex: 9
      };
    }
  });

  // node_modules/manseryeok/dist/validation.js
  var require_validation = __commonJS({
    "node_modules/manseryeok/dist/validation.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.assertIntegerInRange = assertIntegerInRange;
      exports.assertFiniteNumber = assertFiniteNumber;
      exports.assertBoolean = assertBoolean;
      exports.assertOptionalBoolean = assertOptionalBoolean;
      exports.assertHeavenlyStem = assertHeavenlyStem;
      exports.assertEarthlyBranch = assertEarthlyBranch;
      exports.assertPillar = assertPillar;
      exports.assertGender = assertGender;
      exports.assertDayBoundary = assertDayBoundary;
      var constants_1 = require_constants();
      function assertIntegerInRange(value, min, max, name) {
        if (typeof value !== "number" || !Number.isInteger(value)) {
          throw new RangeError(`${name}\uC740 \uC815\uC218\uC5EC\uC57C \uD569\uB2C8\uB2E4: ${String(value)}`);
        }
        if (value < min || value > max) {
          throw new RangeError(`${name}\uC740 ${min}~${max} \uBC94\uC704\uC5EC\uC57C \uD569\uB2C8\uB2E4: ${value}`);
        }
      }
      function assertFiniteNumber(value, name) {
        if (typeof value !== "number" || !Number.isFinite(value)) {
          throw new RangeError(`${name}\uC740 \uC720\uD55C\uD55C \uC22B\uC790\uC5EC\uC57C \uD569\uB2C8\uB2E4: ${String(value)}`);
        }
      }
      function assertBoolean(value, name) {
        if (typeof value !== "boolean") {
          throw new TypeError(`${name}\uC740 boolean \uC774\uC5B4\uC57C \uD569\uB2C8\uB2E4: ${String(value)}`);
        }
      }
      function assertOptionalBoolean(value, name) {
        if (value !== void 0) {
          assertBoolean(value, name);
        }
      }
      function assertHeavenlyStem(value, name = "\uCC9C\uAC04") {
        if (typeof value !== "string" || !constants_1.HEAVENLY_STEMS.includes(value)) {
          throw new RangeError(`${name}\uC740 \uC720\uD6A8\uD55C \uCC9C\uAC04\uC774\uC5B4\uC57C \uD569\uB2C8\uB2E4: ${String(value)}`);
        }
      }
      function assertEarthlyBranch(value, name = "\uC9C0\uC9C0") {
        if (typeof value !== "string" || !constants_1.EARTHLY_BRANCHES.includes(value)) {
          throw new RangeError(`${name}\uC740 \uC720\uD6A8\uD55C \uC9C0\uC9C0\uC5EC\uC57C \uD569\uB2C8\uB2E4: ${String(value)}`);
        }
      }
      function assertPillar(value, name = "\uAE30\uB465") {
        if (value === null || typeof value !== "object") {
          throw new TypeError(`${name}\uC740 \uAC1D\uCCB4\uC5EC\uC57C \uD569\uB2C8\uB2E4.`);
        }
        const pillar = value;
        assertHeavenlyStem(pillar.heavenlyStem, `${name}.heavenlyStem`);
        assertEarthlyBranch(pillar.earthlyBranch, `${name}.earthlyBranch`);
      }
      function assertGender(value, name = "\uC131\uBCC4(gender)") {
        if (value !== "male" && value !== "female") {
          throw new RangeError(`${name}\uC740 'male' \uB610\uB294 'female' \uC774\uC5B4\uC57C \uD569\uB2C8\uB2E4: ${String(value)}`);
        }
      }
      function assertDayBoundary(value, name = "\uC77C \uACBD\uACC4(dayBoundary)") {
        if (value !== "midnight" && value !== "jasi" && value !== "splitJasi") {
          throw new RangeError(`${name}\uB294 'midnight', 'jasi', 'splitJasi' \uC911 \uD558\uB098\uC5EC\uC57C \uD569\uB2C8\uB2E4: ${String(value)}`);
        }
      }
    }
  });

  // node_modules/manseryeok/dist/elements.js
  var require_elements = __commonJS({
    "node_modules/manseryeok/dist/elements.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.getHeavenlyStemYinYang = getHeavenlyStemYinYang;
      exports.getHeavenlyStemElement = getHeavenlyStemElement;
      exports.getEarthlyBranchYinYang = getEarthlyBranchYinYang;
      exports.getEarthlyBranchElement = getEarthlyBranchElement;
      var constants_1 = require_constants();
      var validation_1 = require_validation();
      function getHeavenlyStemYinYang(stem) {
        (0, validation_1.assertHeavenlyStem)(stem);
        return constants_1.HEAVENLY_STEMS.indexOf(stem) % 2 === 0 ? "\uC591" : "\uC74C";
      }
      function getHeavenlyStemElement(stem) {
        (0, validation_1.assertHeavenlyStem)(stem);
        return constants_1.STEM_ELEMENTS[constants_1.HEAVENLY_STEMS.indexOf(stem)];
      }
      function getEarthlyBranchYinYang(branch) {
        (0, validation_1.assertEarthlyBranch)(branch);
        return constants_1.EARTHLY_BRANCHES.indexOf(branch) % 2 === 0 ? "\uC591" : "\uC74C";
      }
      function getEarthlyBranchElement(branch) {
        (0, validation_1.assertEarthlyBranch)(branch);
        return constants_1.BRANCH_ELEMENTS[constants_1.EARTHLY_BRANCHES.indexOf(branch)];
      }
    }
  });

  // node_modules/manseryeok/dist/calendar/lunar-data.js
  var require_lunar_data = __commonJS({
    "node_modules/manseryeok/dist/calendar/lunar-data.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.LUNAR_BASE_UTC_MS = exports.LUNAR_MAX_YEAR = exports.LUNAR_MIN_YEAR = void 0;
      exports.getLeapMonth = getLeapMonth;
      exports.getLeapMonthDays = getLeapMonthDays;
      exports.getLunarMonthDays = getLunarMonthDays;
      exports.getLunarYearDays = getLunarYearDays;
      var validation_1 = require_validation();
      var LUNAR_DATA = [
        25904,
        92828,
        23200,
        43856,
        76632,
        11104,
        41840,
        21221,
        53600,
        58544,
        87331,
        55968,
        88907,
        22224,
        10976,
        106967,
        41680,
        53584,
        117076,
        46368,
        112268,
        44448,
        21968,
        75193,
        17840,
        41648,
        107189,
        43344,
        46368,
        92833,
        43872,
        87468,
        19312,
        17776,
        86391,
        21168,
        26960,
        92500,
        23200,
        109388,
        42720,
        19168,
        107752,
        42336,
        53920,
        60070,
        54608,
        22176,
        103842,
        38352,
        84699,
        18864,
        42192,
        118999,
        45728,
        46416,
        27987,
        11680,
        38320,
        71025,
        18864,
        107641,
        25776,
        27280,
        109222,
        27472,
        11104,
        43746,
        37744,
        84331,
        51552,
        58544,
        92455,
        55968,
        23248,
        71379,
        9952,
        37600,
        103122,
        51536,
        119897,
        46240,
        46736,
        87462,
        21936,
        9680,
        42418,
        37552,
        108858,
        26960,
        29856,
        111784,
        43872,
        21424,
        11124,
        9584,
        21168,
        86705,
        26960,
        92761,
        23200,
        43856,
        83669,
        19168,
        42352,
        83171,
        53920,
        121163,
        46416,
        22176,
        103847,
        38352,
        19168,
        43444,
        42192,
        53840,
        109217,
        46416,
        87641,
        11680,
        38320,
        82805,
        18800,
        42160,
        107700,
        27280,
        109900,
        23376,
        11104,
        103656,
        37616,
        18800,
        26980,
        54432,
        125516,
        54928,
        22224,
        76634,
        9952,
        37600,
        51926,
        51536,
        54432,
        111778,
        46480,
        87756,
        21936,
        9680,
        102839,
        37552,
        43344,
        110933,
        27808,
        44368,
        76641,
        19376,
        75129,
        9584,
        21168,
        43686,
        59728,
        27296,
        105123,
        43856,
        84827,
        19168,
        42352,
        86231,
        53856,
        55632,
        87381,
        22176,
        38608,
        71122,
        19168,
        107706,
        42192,
        53840,
        119446,
        46416,
        13728,
        43938,
        38320,
        84412,
        18800,
        42160,
        45752,
        27216,
        27968,
        109396,
        11104,
        37744,
        21234,
        18800,
        25833,
        54432,
        59984,
        92822,
        22224,
        11104,
        99811,
        37600,
        51579,
        43344,
        54432,
        55976,
        46416,
        22192,
        11700,
        9680,
        37584,
        53938,
        43344,
        46297,
        27296,
        44368,
        22358,
        19376,
        9648,
        83315,
        21168,
        108875,
        59728,
        27296,
        44456,
        39760,
        19296,
        43748,
        42224,
        21088,
        119394,
        54608,
        88730,
        22176,
        38608,
        84438,
        18912,
        42192,
        54484,
        53840,
        54587,
        46400,
        46496,
        103848,
        38320,
        18864,
        43380,
        42160,
        43600,
        59985,
        27968,
        44475,
        11104,
        37744,
        19190,
        18800,
        25776,
        29859,
        55888,
        27483,
        22224,
        10976,
        37863,
        37600,
        51552,
        119125,
        54432,
        55888,
        87379,
        22176,
        42919,
        42448,
        37584,
        43702,
        43344,
        46240,
        47780,
        44368,
        21920,
        101282,
        42416,
        21367,
        21168,
        26928,
        94549,
        27296,
        44368,
        23379,
        19296,
        42472,
        42208,
        53856,
        60006,
        54560,
        55968,
        91812,
        22224,
        19168,
        43475,
        42192,
        53943,
        45648,
        54560,
        120133,
        46496,
        21968,
        21939,
        18864,
        25975,
        42160,
        43600,
        46678,
        27936,
        44448,
        23396,
        37744,
        18800,
        26995,
        25808,
        27303,
        55888,
        23200,
        44741,
        43744,
        37600,
        53987,
        51552,
        119896,
        54432,
        54608,
        88406,
        22176,
        42704,
        21972,
        21200,
        43344,
        117075,
        46240,
        111783,
        44368,
        21920,
        107429,
        42416,
        21168,
        45427,
        26928,
        27321,
        27296,
        43856,
        20310,
        19296,
        42352,
        21220,
        53600,
        59696,
        29987,
        55968,
        88743,
        22224,
        19168,
        106965,
        41680,
        53584,
        55892,
        46368,
        54953,
        44448,
        21968,
        76214,
        17840,
        41648,
        45749,
        43344,
        46368,
        109346,
        44384,
        87399,
        21360,
        17776,
        25973,
        21168,
        26960,
        31059,
        23200,
        43882,
        42704,
        19168,
        42726,
        42336,
        53920,
        60069,
        54608,
        23200,
        46755,
        42704,
        19415,
        19120,
        43216,
        54613,
        45728,
        46416,
        23892,
        19872,
        38352,
        21874,
        18864,
        43382,
        25776,
        27280,
        47780,
        27472,
        11168,
        43874,
        37744,
        21222,
        53600,
        58544,
        27941,
        55952,
        23376,
        14035,
        10976,
        41696,
        58066,
        51536,
        54614,
        46368,
        46736,
        23972,
        21968,
        9680,
        42419,
        41648,
        108727,
        43344,
        46240,
        111269,
        44368,
        21936,
        11124,
        9584,
        21241,
        21168,
        26960,
        27990,
        23200,
        43856,
        22228,
        19168,
        42352,
        83299,
        53920,
        125095,
        54608,
        23200,
        44453,
        38352,
        19168,
        43700,
        42192,
        53944,
        45712,
        46416,
        22359,
        11680,
        38352,
        19829,
        18864,
        42160,
        107699,
        27280,
        44440,
        27472,
        11104,
        103269,
        37744,
        18800,
        26980,
        58528,
        60010,
        55952,
        23248,
        76502,
        10976,
        37600,
        51925,
        51536,
        54432,
        119971,
        46736,
        22439,
        21936,
        9680,
        38325,
        37552,
        43344,
        55636,
        46240,
        46416,
        27986,
        21936,
        10102,
        9584,
        21168,
        43685,
        59728,
        27296,
        47779,
        43856,
        19416,
        19168,
        42352,
        21717,
        53856,
        55632,
        91476,
        22176,
        39632,
        21970,
        19168,
        42422,
        42192,
        53840,
        55957,
        46416,
        22176,
        44450,
        38352,
        19383,
        18864,
        42160,
        46261,
        27280,
        44352,
        47956,
        11104,
        38320,
        21362,
        18800,
        25958,
        58528,
        59984,
        92821,
        23376,
        11104,
        101091,
        37600,
        116951,
        51536,
        54432,
        120998,
        46736,
        22224,
        75188,
        9680,
        37584,
        53938,
        43344,
        54615,
        46240,
        46416,
        87381,
        19888,
        9648,
        99699,
        21168,
        43448,
        26960,
        27296,
        44710,
        43856,
        19296,
        43748,
        42352,
        21104,
        29283,
        55632,
        27479,
        22176,
        39632,
        19925,
        19168,
        42208,
        54484,
        53840,
        54680,
        46400,
        54944,
        103846,
        38320,
        18864,
        43444,
        42160,
        45690,
        27216,
        27968,
        46934,
        11104,
        38320,
        19317,
        18800,
        25776,
        29859,
        59984,
        28056,
        23248,
        11104,
        38629,
        37600,
        51552,
        59732,
        54432,
        55888,
        30034,
        22208,
        43959,
        9680,
        37584,
        51893,
        43344,
        46240,
        111779,
        46416,
        21977,
        19360,
        42416,
        21877,
        21168,
        43344,
        47444,
        27296,
        44368,
        27474,
        19296,
        42726,
        42352,
        21104,
        27237,
        55600,
        23200,
        46755,
        38608,
        19195,
        19168,
        42192,
        118998,
        53840,
        54560,
        56645,
        46752,
        38608,
        21938,
        18864,
        42359,
        42160,
        45648,
        111189,
        27968,
        44448,
        84835,
        37744,
        18936,
        18800,
        25776,
        92326,
        59984,
        27424,
        108228,
        43744,
        37600,
        53987,
        51552,
        54615,
        54432,
        55888,
        23893,
        22176,
        42704,
        21972,
        21200,
        43448,
        43344,
        46240,
        46758,
        44368,
        21920,
        43940,
        42416,
        21168,
        45683,
        26928,
        29495,
        27296,
        44368,
        84821,
        19296,
        42352,
        21732,
        53600,
        59752,
        54560,
        55968,
        92838,
        22224,
        19168,
        43476,
        41680,
        53584,
        62034,
        54560
      ];
      exports.LUNAR_MIN_YEAR = 1391;
      exports.LUNAR_MAX_YEAR = exports.LUNAR_MIN_YEAR + LUNAR_DATA.length - 1;
      exports.LUNAR_BASE_UTC_MS = Date.UTC(1391, 1, 13);
      function assertYear(year) {
        (0, validation_1.assertIntegerInRange)(year, exports.LUNAR_MIN_YEAR, exports.LUNAR_MAX_YEAR, "\uC74C\uB825 \uC5F0\uB3C4(year)");
      }
      function getLeapMonth(year) {
        assertYear(year);
        return LUNAR_DATA[year - exports.LUNAR_MIN_YEAR] & 15;
      }
      function getLeapMonthDays(year) {
        assertYear(year);
        const data = LUNAR_DATA[year - exports.LUNAR_MIN_YEAR];
        if ((data & 15) === 0)
          return 0;
        return data & 65536 ? 30 : 29;
      }
      function getLunarMonthDays(year, month) {
        assertYear(year);
        (0, validation_1.assertIntegerInRange)(month, 1, 12, "\uC74C\uB825 \uC6D4(month)");
        return LUNAR_DATA[year - exports.LUNAR_MIN_YEAR] & 65536 >> month ? 30 : 29;
      }
      function getLunarYearDays(year) {
        assertYear(year);
        let sum = 348;
        for (let i2 = 32768; i2 > 8; i2 >>= 1) {
          sum += LUNAR_DATA[year - exports.LUNAR_MIN_YEAR] & i2 ? 1 : 0;
        }
        return sum + getLeapMonthDays(year);
      }
    }
  });

  // node_modules/manseryeok/dist/calendar/convert.js
  var require_convert = __commonJS({
    "node_modules/manseryeok/dist/calendar/convert.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.isValidSolarDate = isValidSolarDate;
      exports.lunarToSolar = lunarToSolar2;
      exports.solarToLunar = solarToLunar;
      var lunar_data_1 = require_lunar_data();
      var validation_1 = require_validation();
      var MS_PER_DAY = 864e5;
      function isValidSolarDate(year, month, day) {
        if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) {
          return false;
        }
        if (month < 1 || month > 12 || day < 1 || day > 31) {
          return false;
        }
        const d2 = new Date(Date.UTC(year, month - 1, day));
        return d2.getUTCFullYear() === year && d2.getUTCMonth() === month - 1 && d2.getUTCDate() === day;
      }
      function lunarToSolar2(year, month, day, isLeapMonth) {
        (0, validation_1.assertIntegerInRange)(year, lunar_data_1.LUNAR_MIN_YEAR, lunar_data_1.LUNAR_MAX_YEAR, "\uC74C\uB825 \uC5F0\uB3C4(year)");
        (0, validation_1.assertIntegerInRange)(month, 1, 12, "\uC74C\uB825 \uC6D4(month)");
        (0, validation_1.assertBoolean)(isLeapMonth, "\uC724\uB2EC \uC5EC\uBD80(isLeapMonth)");
        const leapMonth = (0, lunar_data_1.getLeapMonth)(year);
        if (isLeapMonth && leapMonth !== month) {
          throw new RangeError(`${year}\uB144\uC5D0\uB294 \uC724${month}\uC6D4\uC774 \uC874\uC7AC\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.`);
        }
        const maxDay = isLeapMonth && leapMonth === month ? (0, lunar_data_1.getLeapMonthDays)(year) : (0, lunar_data_1.getLunarMonthDays)(year, month);
        (0, validation_1.assertIntegerInRange)(day, 1, maxDay, `${year}\uB144 ${isLeapMonth ? "\uC724" : ""}${month}\uC6D4 \uC77C\uC790(day)`);
        let offset = 0;
        for (let y2 = lunar_data_1.LUNAR_MIN_YEAR; y2 < year; y2++) {
          offset += (0, lunar_data_1.getLunarYearDays)(y2);
        }
        for (let m2 = 1; m2 < month; m2++) {
          offset += (0, lunar_data_1.getLunarMonthDays)(year, m2);
          if (leapMonth > 0 && m2 === leapMonth) {
            offset += (0, lunar_data_1.getLeapMonthDays)(year);
          }
        }
        if (isLeapMonth && leapMonth === month) {
          offset += (0, lunar_data_1.getLunarMonthDays)(year, month);
        }
        offset += day - 1;
        const solar = new Date(lunar_data_1.LUNAR_BASE_UTC_MS + offset * MS_PER_DAY);
        return {
          year: solar.getUTCFullYear(),
          month: solar.getUTCMonth() + 1,
          day: solar.getUTCDate()
        };
      }
      function solarToLunar(year, month, day) {
        if (!isValidSolarDate(year, month, day)) {
          throw new RangeError(`\uC720\uD6A8\uD558\uC9C0 \uC54A\uC740 \uC591\uB825 \uB0A0\uC9DC\uC785\uB2C8\uB2E4: ${year}-${month}-${day}`);
        }
        const targetUTC = Date.UTC(year, month - 1, day);
        let offset = Math.floor((targetUTC - lunar_data_1.LUNAR_BASE_UTC_MS) / MS_PER_DAY);
        if (offset < 0) {
          const base2 = new Date(lunar_data_1.LUNAR_BASE_UTC_MS);
          const baseStr = `${base2.getUTCFullYear()}-${String(base2.getUTCMonth() + 1).padStart(2, "0")}-${String(base2.getUTCDate()).padStart(2, "0")}`;
          throw new RangeError(`\uC74C\uB825 \uBCC0\uD658 \uC9C0\uC6D0 \uBC94\uC704(\uC591\uB825 ${baseStr}) \uC774\uC804 \uB0A0\uC9DC\uC785\uB2C8\uB2E4: ${year}-${month}-${day}`);
        }
        let lunarYear = lunar_data_1.LUNAR_MIN_YEAR;
        for (; lunarYear <= lunar_data_1.LUNAR_MAX_YEAR; lunarYear++) {
          const yearDays = (0, lunar_data_1.getLunarYearDays)(lunarYear);
          if (offset < yearDays)
            break;
          offset -= yearDays;
        }
        if (lunarYear > lunar_data_1.LUNAR_MAX_YEAR) {
          throw new RangeError(`\uC74C\uB825 \uBCC0\uD658 \uC9C0\uC6D0 \uBC94\uC704(${lunar_data_1.LUNAR_MAX_YEAR}\uB144)\uB97C \uBC97\uC5B4\uB0AC\uC2B5\uB2C8\uB2E4: ${year}-${month}-${day}`);
        }
        const leapMonth = (0, lunar_data_1.getLeapMonth)(lunarYear);
        let lunarMonth = 1;
        let isLeapMonth = false;
        for (let m2 = 1; m2 <= 12; m2++) {
          const monthDays = (0, lunar_data_1.getLunarMonthDays)(lunarYear, m2);
          if (offset < monthDays) {
            lunarMonth = m2;
            isLeapMonth = false;
            break;
          }
          offset -= monthDays;
          if (leapMonth > 0 && m2 === leapMonth) {
            const leapDays = (0, lunar_data_1.getLeapMonthDays)(lunarYear);
            if (offset < leapDays) {
              lunarMonth = m2;
              isLeapMonth = true;
              break;
            }
            offset -= leapDays;
          }
        }
        return {
          year: lunarYear,
          month: lunarMonth,
          day: offset + 1,
          isLeapMonth
        };
      }
    }
  });

  // node_modules/manseryeok/dist/astro/solar-terms-data.js
  var require_solar_terms_data = __commonJS({
    "node_modules/manseryeok/dist/astro/solar-terms-data.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.SOLAR_TERM_DATA_MAX_YEAR = exports.SOLAR_TERM_DATA_MIN_YEAR = void 0;
      exports.solarTermCorrectionMinutes = solarTermCorrectionMinutes;
      exports.SOLAR_TERM_DATA_MIN_YEAR = 1800;
      exports.SOLAR_TERM_DATA_MAX_YEAR = 2300;
      var ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
      var OFFSET = 31;
      var PACKED = [
        "fjejeiehegeeececgdjgmhmhlgkekflgninjmhjgffdededgeggihlkomrmrlpjlfiefdfehfjhkikijighehdhchchdiejfjflgmglgjghghihkimhlfibe",
        "ZdYeafdjflgmjnlnnnnmmiieedcdffihlhlfjdicieigjgjgifieifihiihiehcgcjelhnhmgjcgZdYcYcaeefhhkimkokokoilhkfididjfkhkikiiihggh",
        "gijkkmmolokoimhmhmilhlhlhmjnkokmiigdebfchemipkpkpjoininingkghgghhkhlilhkgiehdiflhnjpjokmkljkkkkjjkjkklllnkmhlfjcgafaebgd",
        "iflhminilijhghdgchchcgbfaeafafafZfbgehhjkklikgidfcdbdbgciejfkglhkhkhhefbbZbaceghikjmhmglhmhmimhlgkeibfaeZcabaacafdkhokrm",
        "qknhkdgaeYdZecffhiijikiljkijhifheidjelgmhmjljlilimlompnomkjfgbfZfagcidjfliplsnsormmhgecebgdigkgkfjeiekfkgmgkgjgihijjljlj",
        "jiihhhkjnlqlqjnhkehcfcfdgehfkimmpqpsorlpilfjdiciejfkfkejeiehghihkhkhkgjfjfieiejdidjekhmknnmmkjhecbbbbcdgfiflgnjplrmpknij",
        "dgbebgchfgfeebfbgciflgmhmglfjeidhdgbebccbfejimjmikfgbdYcWbWdYecheihkjklmllkkjjhghehdidididhcgchdjgljolqmpmmkhifiejejekek",
        "gminjpingkdgbcacddhhlinknkmkmknjnhlgkejeifhgihighfgfhgjklnmqlpkoimgkfjejfkglhokolollkiiehbfafagcielhnjpjoinhlhihhhghefdd",
        "bcbcbdcgchdkfmiolplnkkggddadaedhiiljnjnjojnilfhbfZeZebifljmllljmjmjojnjmhkehbeZdYeZeaecggikmooqppnmjiffbdYcZfciflhlilili",
        "lhjgjegeffegejgmiojojoiniokplqlpikffcbaacbgdifkhljnlpmqkohkcgZbYbbefgiiiigggfgghfieidididiekglilhkgjgkhljmmllhjdhaeZeZfb",
        "gdjfmiokqmrnolkjghdgcfcfeifjgjgidichchdifhghghggfgfhghgghfhejflhninhkegadYcYdagdjijkkmkolqlpjngkdhbgcidkfjeidfddeehgkili",
        "likgjfjeidhbhbfbfdhhkjlkliiffccbbcbfchekgmininjninimhmglhkhiigigjfjeididjflipmsmsmqjmhjiiiikikikjkjkkljlgkdibgbgdiglknmo",
        "kmjlikikjikhkgkflflglfkfkfjdjejhmjolnnlnjmgkgkfjekgkhlhmglgkehdfdcdcccefghijlklilgkejdhdidhegdebdZdZcadbdccfdhflhninhldh",
        "beYdYfahejgjhhhgjgjfiehbeaebfdiekhmhlfjfhgiijkkjjihfedbcZbXcYdZfbiflinlqmpknhjegcdccediekfkfkfkfkflglglglgkgjijlkmjlhkgj",
        "hkjomqmqlngjcfadaddffiijjkkmnoooomnhjdhbgciejgkfjdhchdhfjijjikhkglhlhmgkfkejekgmjplplnkjifgcfcecfdhgkimjplrlqkojkhhffdfd",
        "fegehegeeedgdielgmimhlgkeidhcgbgcfdfggkinkojmfibeYcWcYeahdkflhlkmnnolnkjghefegdgdgbfZdYdafdihlkmkmikgheedccZcYcYeahekglh",
        "mgleibeYcXbacddhfkglhlhlinimhmhmgkdidfcedeeefdeeggiknoqoqmoildhcgcgeigjhkhlilikijgfebeZeagdjgnhninhmhmhmhmikhiigheiehdhe",
        "heiejgliolqmrlpkmijhgffgghiikllmlnjmgkeichbebfbgdiflimimjljhjgjglflfjdgaeYdYdZfbgdifjjlmnpnolmghcdZcZebhflgmgmhlikikiigg",
        "eecddefhiililhlgkgminjoknikdgadYbYaaZdbhekhnkqmrlpkngjcfZeZebffhijkikikhjhkjlilikgkekfkhlimjljkikjmkomomlkfgZdXcXeahdjgl",
        "hnjolplpkmihfccZdbgdiekfjeididjekflfkfighhgigighfhgigiiljokojngkdfbdZcZdbfejhmknmnolojmhkehbgbgafbhchchcfcfdeffigkhmhkfi",
        "dgcfbgchchdiejilkllkkhgdbZaZabddhgkhniniokolnjmhjehdhdgegfffbeaeagckgmjpkpingkeicgbecdddfeifkhlhlhjfidgafZfahejgkjlkkkjj",
        "jjkjklkljlikfkejeieieheidigljpmqnpnlkhjeidjekgkfkfkejekejdhdfcdeehhljnkokmikgifiejekfkgjfhghfhffefeeeffhjimjninimfjeidhd",
        "iejgmhlhjggfeebeafafagbhdiekglgkdicgbeceffhegdeabYaYbZcaeafbidjgljmkliifebcZcbeeghfieichbidididhcgbgchdifkhihfgdfchdjgmh",
        "mhkehaeYcWbWcYdceggjjllnmnllijfhcfafbhdjfkgififheigkilklllkikhlhlhmhmglgkgmjplqlpjkgecacZebhejglhninjplqkoilfgcedeefhghg",
        "gffefehgjhlininhmgkgjfififheigkimmmolnhleibeZdYdZgcjgmiokplplmljkhiehcgbfbebebfaeZeagcihkkllkkigfccbbbbdcecgdjfmjojnikfg",
        "adYbYcZedhghjhliniojojnhkeidhbfaeYdYbYZZadchglknlokmhjehaeYcXcYcaeehgihjijhifgedcacZdahdjflflgkgkglhmjnjmjjhfebeaeafagbh",
        "djfmkqmsmrknhhddccddgeififififigjeichbgbfdhfjikjkijgihihikjmimhlfjdicgbgbgbhdjfljomponplnilficgbgdjfkhmhmgkfiehfffffefef",
        "eggihjhjgjeiejekglikhieeabXaXbacddgfigmiplqlpjmfibfZdZfcjfkhihfifjfkgkfkfididhdidjfkeiegefghijlkljigecbYZWaVbYfbiflinkom",
        "plojlhieecccbfcjelfkfjejdjekglhmhlgjghhgjhkhlhkgkgmjnlpknhkbfYbXaZdeghjkllllmmlljkghcgaeZfagdheiehdhcheigjiijhkfkfjejejd",
        "ieiekfmhojnjmihgdeacYbZcafejimkojojnimgjehefcdccbdbdceddecebgcielhmilhjegaeaeaecgeghgihminimhkdgZeYcYeahelhnkmklllmknklj",
        "khifhegdgbgafaeafdhgkjnlomnlmiifedceafbhdjekglglgkglfjeidgdgggjinknjoimgkglhmjpjojnhkegeffegfgfgfhiklnnrnqlohkdhcgdhgkhk",
        "hjgiehfhfffdgdhciejflhmhlgkeicidifkijjijgiehcgbfbgdheiglhnjokpknjjiggeeeeefgiiihiegcfagbgcgcgdhdgdheieifhfeecfchekglfjcf",
        "YcWbWcYeafdgfgiilkolojlghcdZdafcidjejdgcedffghihihhhghghfieidhcgafchfkimimhkehbdZaYZbZebiekgmhojnjoinhlejdhdgfghgjhjfieh",
        "ehfkjnlpmpkpimilhkikjjiihjjlknmnmklfhbfZeagdjgminjojojojmkkjhhfheidjeididichchdjfminknlmlkkijghfhehfihljnkojpimgjfhdebdc",
        "edhgjilklljmimhlgkfjeicgaeYdYdYdZdadcegglkplpjngjcfZeZeZfahcifihjklljkhhddbbabbeciekflfkgkhlkmjmjmhkfidfccbZbXbXdZgdkhok",
        "rlqlpildgbcYaaadcgeifjfkfkgkglfjdichcheihjjjkijhihijlmonplnhjcgZeZebgdheigljomqpronmiidgaeagcjekfkejejejekfighgfhfigkhlh",
        "lhjgjgkglhojpkojkhhfecccddefhijmmonrnsmqknhkdhcgchdkglikhjhhheiekfkfkejdidiejfjekejehfiijmkmikfgbcYaYbZeciekgmjomqoqoolk",
        "ggddbddfhgjgkeididjfkglhlglgjfieifggggeheiekgmiojnhlehaeXbWbYccfhilknkmkmjlikhifhcgbhchejgkgjghfhfihkjnmnnkmhkfkfkflhmgl",
        "gmhninjnhkfgcbbYbYfcjglinjnjnjnhmgkfidfdeeeffgfgffegfgfihkhminhmhlfifhdgeheigkillmlklhkeicfZeYdZeaielhnjnjmjjihifiehdgbf",
        "ZcZdYdZeZfZfbhfjjlmnmkjhfecbbaccfdifkgmhminjmhjfgceaebfehikljmiminhnjojoinimfkdhaeZdabccedigkjolqnqmpkmfibfZfbgeiijijjii",
        "ihiijijjhigjfkgniojnjmikgkhliolqnomkjfgcgbhdjekglgmipkqlrlpjkgfededhfjgjgiegdgchchdididifihjikjkjjhighgghhliminglfichbfa",
        "fbgciekhmjnmmnknjlfjdhcgbhdjflfkeicgbfdfffhgjhighfhfhfiehdgagbhejhliliiefbbZbZcceffigkgmiokpkoingjdhdidifjgifffcfbfcifkh",
        "mjnjmimglfjdhdfdeedfgihjjljjiiffbeZeZgbjfliljmjlimimjlkljkjikglglglfkeididjgnjpmsornomklililhlhlhlhnjnkpjnhkfhcfdfghjjll",
        "mllllklkmjlhlglglgkgjfiehdhdiejgkjmnmpmqlpjohkejdjdjfmhnioknkkjijghegcfbfchfjhmjmimglgkhkikijihfecbabZabbcaebhdliolqlpkl",
        "fhadYcYcaedggfifkhlhmhleidhbgagbiekgkhjihjhkjmknknkliidfadXbWbXcafdiillonqoommjigcdZdYfbiekflgkfkflgmhlilhjhghfjgmininhm",
        "glgnjpmrmrkmggdcbbccffigjjllonqosnpjmeibeaecgeigigififighihjgkgkflfkfkfkfkfkfkflhnlonnnkmgjcfZeZeagdkgmjqlrmrnroomkjgfee",
        "deegfhgjfiehcidjglimjmikfidhdhegfggehekhokqkqjmfhaeXcXeZgdihkkkmmpmqnqloikfidhdiejdjeidgdgfhijlmnnmmllkiiehbgagbgdhekhli",
        "mimgkfgcdaaaZdbhflhnjnjnjninininhlgjghgfhfifjeiehfjhlkpmrmrkoikfifhghhiikjkjllkljkhidgZeZfcifkhnkokojmimikjiigifjeidichc",
        "hchdiekglinkomnmlmjkgiegdgeihlknkojnhmgifhdfcdcdcfeiiklmmklhkfkekflgkehbeZdYdYdaecfefhgliolqlpilfhbfaeagcjfliljkkjkikijh",
        "iffegfhgkhmiojoimililjmknlnklhiffebdafbhdkgmhnjqlrmqkpilfidfefhgkinjmhlfjfkgkhminimimimkmnnonnlljjijknmpnpkmgjcgbgcgfihk",
        "iljmkolomnmjkficgchdjflglfjeichcheifighigkhkgkgkgjfjfidjekhmimilhhfedccbbcdfgjkknlokojoinhkfidgcfcgdiehegdecbebhekfmgmhk",
        "fjdhchbhcgcfcffhjjmjnilfhcdZcZdagciekglilkmlmmmlkijhhghhghehdgafZeagdjhmkplqlojlhifeecebgchdjekflhlglfkdhbfaecffhkjmkljk",
        "hjhkimknjojnglfjfhfhfhfhfhgjjmnqrqsnpjnglejejfkglglglililikhggdfcheiglininimhmhmgmhmiljlkjjhifgdfdfdffhglinkrlrmqlnjkghe",
        "gdgeigkjkkjlhkfkfkejdichchcjekgkgkghffgfiglglgjdfZbWaWaWbXdZecgfjkmnmnlkhgdcbbacbfdidjdidieifjgjfifhehehfggfieidididiflh",
        "ojoimgjcfYbXZYZbbfdiglinkomqmojleibfaebgehhiihhgffghijlkmkmilglglglhlhkgkgkhnkpnqnnlhhbeYdYeagdkflhnjpkqlqkmiifeececgdgd",
        "gdgdfdgdiekflglhkijhiggffefegfgiilkokpkohkehaeXbXcZgdjhlknmmnmnloimfjcgbfZeagbgbgagbfcfgikknkmjkfgdebeaeafagciekhmknlmji",
        "feaaYaZbddhfkhminjpkqlpknilfjdhdgcecdcbdbfbhdjgnjokojngjdgZdYcZbcdgfhgjhihihiggdfadYdZfbigkimjlhjgjgjhjijihidhbfafagbhbg",
        "bidkgnjplpmnjhgdfcebgcifkgkfkfkfjdibfacabbcefghjjjijiihifieiejejdhdfbeaeaeaecgfihjkkmjojnhlficgZeZgcjflhmhkghfffdfcebeae",
        "afbgejgkgkeidhcfeghhihfecaZYXYYZbaebgdielinkojnhjdfZdZdaeeghgjfididjdjejejeidjdjekgkhiihigheigjhlilikgicfZcWcXdaffhhkjkk",
        "llmklkkiggcfbgciekglhkfjdidiekhljmjkkijhlhlhmhlfkekglhnioimghddbabaddhfihkjlkmjnimfkdhbfadbededfdececdbcccfdhdjejeidicgb",
        "fbfbhchdifjijjhjegbeYbWaWbYfbiflglglhkhihhgefcdbbababacacZcXcYeagejhlikgidebcZcZbbbdbfbhekgmglficfZdWbXdZfdhghigjhkhlhlh",
        "lgkgjeidhafZdYbYaZbccefijllmmmkkfgbeYcXdZfbfcgdgdhdgdheheedcdbfcielglfkdididjflhmjnijgffdebebfbfbfchfkiplqlpjmgieeddeeef",
        "gffgfffegegchbhbhchdifjfjfjeidgcgegggjhlhlficfZdXdXdYfahdjgljmmmmkmijegbdbdcfdhdhcgafZebededfddcdbcbdcddcdZbXcXdZhdjeieg",
        "acWZUXTYVZYaZZdcgekgmhmgjcfZcXbWcXdZdacaabacaecfegehfhehdgbgbgafadbcbfehgjhjghedbYYUXTZWdZgcjekfkglglgkficebbcaecgdhdhbf",
        "aeagdigmhmhmhjfhfggghfhfgeggiiljmikehadXaVZXcbfehgjhkikjkjhiegaeZdYeYeZdZdYeZeZeagehghigjgidgbeZdYdZebhdjflhmhkghedbaZWX",
        "WXYbcegjhlhlglglgjfideacZbXZWZXaYaZZaZebhelhmhmfiaeYcVbVbXdaedfghjilikgidfZbWaWaXeahdifjhjijjjijiihhgfeccZbXbWaWcXdZfdig",
        "ljokojlfgbaYWYVaXdagbhcgbgbgcgagZdYbYaZaddgfifiegdfdgfjglgkeiaeYbXZYaZbbccedghkllmjlfibeYbXbXcZebgcgbfafbdbcbabYdYeZeagc",
        "hbhbhbgbfbgchegfgfddaaXYWYXZZccfdielhminikhhddabYaYbbedffefbeZdZfafbfaeZdYdZeafbfbdaaaZdbgejeicfZbUXSWSYUaXcZecefgiikjjh",
        "gddaaZaZbZfbgbfaeZdZdbecgdgehehffedecfbgafZfZfbhdjejdibfYbWYWXYZdchekfkfjeifieidgaeZeaebeefgffddbbacceeigjhlgkeidieieiei",
        "eheheifighfdcZbVZVaWdZgchdjeieichbfacaZaYbYbYbYbXbXbYbXcXdZfafcgdfddccbaZaZaabccedgcgbgaeZcXZUYTYTZXcagdhfgfdebfafafZeYc",
        "WbVZUZTZUZUYUXWYbbgfjgjefbcYaWZVZVbWdYeaebfdfefdeabYZYaaacbechcichbhchdiejfjeidgacYYYVYVaVbWdZfbjelhmhlfibeXaWYXabbecebd",
        "acadbecgcfafaeZfcgehfhdfcebecffijikgidgZdXbWbXcXdZfbhflhmjmjjhefacXbYcZeaeafZdYdYeYeadbddcdddcdcdcdbcbdadafcidkfjehdeZaW",
        "YVYVZYcbeefhgkhmhmfibfZbVaVaXdZeZcYaXZYYbZebfbfadZcYcXcYcWbVZUZXbbefggecaZWVTTSTSWUZVbXdZgdieifidfbcYaXZXZZZbYbWbVbVbXdZ",
        "gbididhcgbdZaZZZYaYbZcZecgdgdgaeXaUXSXTYXbceffffefegfffefceZeYdYeZeaeZdYdXcYechfjikihhdgbfafZeafafbhciejeidgacYYXWYWZYcb",
        "fdheiehehchbfaeZcZcZaYZXYWYWYXZaacbfdiekejcgaeXbVZVaXcZfcgeggegcgbeXbVZSYTZUcYebhchcgcedefdfcebbYYVWUVTWTXTZVaXdbgfjilhj",
        "eeZaWXTVVVYXbYeagbhchchbfZdXbVbVbXbadddgdgchdidiejgkfjcfXbUXSWSVVXZZcbeehhiijhiefZaTXRXSYWbadadZcZbZdadbdcbbZbXcYeZfbgbf",
        "aeZfafciejfgdbZWXTWTYUaWbYdbgdjflgkeibdYZWXXXYYaabaaaaZaYbXbXcXcYcYcZcZcZdZdYdZcaccdfdhdhcfYbVYSXSXUbXeahdifihiigiegbdYa",
        "VZWaYcaeZdYcXbWaYcbdcdccbbaaZZZaaZaXaVbXdagchdgadXZTXRWTXWZZbdbfchdididicgaeYcXcYcYdacaaaYZXaXbZdcgehfjehcfZeYdYbZcacbdb",
        "dbdcdbcbZYWYTZUbYechdjdhbfafafafcecdcbdbfbgbfafYdXcXdZgciekfjegdedcdcdcdcecececeaeYdWbUYUXUYXaZdcfegdfcecbbYbXcWcWcXbWaU",
        "ZUZUaUZVbXbacccfcfbeZcWZUYUZVbYeZgafadZcaaZYXVWUVUWWZZcbeceZdXcXbXcZcabXZUXSURTRTTUVTXUaWeahdjeicfXbUYSWSXUZYaaacZdaeaea",
        "eZcYbXbXbXdYeaebecdcccddefgghgeeabVXSWRXTZWbYdagchfkgkfhddaYYUYUaXeZeZdYdXcXdYeafbfcebccbecfcgbeadadagdiflfkdgZbXYWWWXXY",
        "ZabddfghihjficgYcWaWZWaWbXbXbWaWZXZZacafbfbfaeYdXcWbWbWbWcYebfegfffbcXYTURUTWVaYdZgbhcieififfccZZWYXZYZZYYVXTWSYVcYfbgcg",
        "aeYcVaUYUXTVTTVUZYdagbgbeXaTXRWQWRYUZWaZaccedfefefcdacZcYbWaUaUYTWUXVYWbafdhfighfdcZaVYTZUaVbXcYdZeZfaeZcXZVWVUYWbYebfbf",
        "aeZeafbgbhbgbeZbZaZZaZZXYYZYbcfejglhleicfZcYcYbYcaebecfdedccZbWaUZUZUaXdZfagbgafaeadbcbbcacYbVZUXSXUYVaWcXebhdhfiggfcbZX",
        "WVVWXYZdbfbfafZeZdYcXaVXTXUYWbZebedccZdZeZfagbfYcUYRVPTPVQVTXWYabeeigjghdeZaUWSVSXTaWdZdbecdcdccccbbaaZZZYbYdZeZfbeafaea",
        "gchcgbfZaVVSRSQUSYVcYfagchdidjchadWYSVTUWXaZdacZaXaXZYcYdZdXdXcWbYbacbdbcZbZcceffgefacWYSWQVRXTZXcZfbhdieiefcaaWYTXSXTYU",
        "ZWaWaVZUaVaVbXaabbabYaYZXYXZXZYbYcYfahcgbfabXXUURTRVTYYccdfdgdidichbfYcVZTYTYUZVaVZWXWVYXbYebgbfZdXaWZUYTZTYUYVZZbcdfeec",
        "bYYVUTUSVTYVcYeZfagbgdfdfcebdacabZZZXaVaUaVZUaWcYfbiejejcfabXXXWYWaYbYcYcYcYcYcXbWZUZUYWaacdfffddbbbbabcbeaeZdYdXcXbXbXa",
        "WaVaWcZfeggggdgaeXbWcXcXdZfafafYdXcWYVWWVWUYVaXbZdaeadZcWbVaVaWbXaYZXXVVTUTUUWWXYYaYeafbgcgadYaUXTXTYVbYcZbZZZWZVZVaVZUY",
        "SYTYUaXcYdXbWYVWXXZYcacZZVXSTRSPTPVRXSYVaYdceegeebbYYVVVVVVYWbXdXcWaWaXcXcYdZeZdadadcbdaeZdYcXcXeagcidhbeXaTWSUTVXXaacad",
        "bedfegfgceZbVZUZWbZcacaaXZWYWaZcdefdgcgbfZfafaeZdXcXcZgcheheecaaVYTXSXUZWbYdagbgcichbeabYYYYYXYWXWWVWUWUWUYUaXdafbfbdYaX",
        "YUXUWUYVYXZaaebgbgadXbTWQVQWRYVbXdadbcdcecfbeZcXaVXTXTWSWQVPUPTRVWZacededbaYXVVUTURURWRYUaXdaebdZbWZTWSURUUVXVaXdXdYeZeZ",
        "fafafZeZcWaVWTUUTUSWTXVZYdcgeificfYaTXRVRVVXXYYZYZYZYZZZZXYUYTYTZWbYdZeZdYcYbYdZecedccZbXaUZUZTZTaVaXeahdjfkfhdcbZZWYVYW",
        "ZYbZdadZcXbWbVaUYUXWXXYXaYbZbabaaaYaXcYeYeYcVZTWQVQVRWUZWbZdddgeieicfYbUXRWSXUbXdYdYcXaYaaZaZZWXWWUWVYWaYbXbVaUZVaYdbebc",
        "YYTUPROQQQRRVUZWcZgciejehaeXaTXRVSWUXXYZXbWaWbWaWcXcYdYcWbWbVaXZYZZZZZZZbcddfddaaVWQTNSOURYWbZcbdbecfbebcYXWSURWSYUaWbWa",
        "VZUZVaWcYeadabaZaYaWaXbXaWbYcafbhbgadXZTUSSRSSTVWYZacdeedfbeZcWaUXSWSWRWSWSXSWTWUWWXZYbZeZeXcVZTXRWSXTYUaXcZdadccdZaWWST",
        "PROSRXVbYfafafbfbecdabYYWWUUTUTUVTVRVRWSYVbYebgbfZbWYTWRVSUTUWUYWbYeYeZdXcVZTXSXRXTZWbabcbdbdacadacbdbeacXaUYSXSWTWVXWYX",
        "ZZdbfegeedZZUXSWSYVbXcXbWaVZUZUZVYVXVVXVZXdYeaeYcWaUZUaWcXdZdYaYXXWXVXVXWXWYXaadbfchbfZcWZVXVXVYXaXaXZWXVVVTVRWRWRXSYTZV",
        "bWbWbWaUYTXUVVWYXbWZUXSVQTPUQVRXTZUbWcYcbccbaYXVTTSSUVXWaWZUYSXRXSXTYUXVXUXTYUYWYWXXTVRVQXTaWcXbVZSVOSNRNSPTSVVVYXaYdZdZ",
        "dZbWZUYSXSYTZVZWYWXVVVVWWXZaacccbdZcXbWbWbWaVZVZXbZdaeadYZVUSQSQWSZWcYdYeYeZeZfZdYcWYVWWXYXaXbXZVYTWVYWbYeafbfadZbZaYZYZ",
        "YZXZYabcdceacWaUXRWRVRWT"
      ].join("");
      function solarTermCorrectionMinutes(year, index) {
        if (year < exports.SOLAR_TERM_DATA_MIN_YEAR || year > exports.SOLAR_TERM_DATA_MAX_YEAR)
          return 0;
        return ALPHABET.indexOf(PACKED[(year - exports.SOLAR_TERM_DATA_MIN_YEAR) * 24 + index]) - OFFSET;
      }
    }
  });

  // node_modules/manseryeok/dist/astro/sun-longitude.js
  var require_sun_longitude = __commonJS({
    "node_modules/manseryeok/dist/astro/sun-longitude.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.apparentSolarLongitude = apparentSolarLongitude;
      exports.equationOfTimeMinutes = equationOfTimeMinutes;
      exports.solveSolarLongitudeInstant = solveSolarLongitudeInstant;
      var DEG2RAD = Math.PI / 180;
      var RAD2DEG = 180 / Math.PI;
      function julianDayFromMs(ms) {
        return ms / 864e5 + 24405875e-1;
      }
      function normalizeDegrees(deg) {
        const d2 = deg % 360;
        return d2 < 0 ? d2 + 360 : d2;
      }
      function solarElements(jd) {
        const T2 = (jd - 2451545) / 36525;
        const L0 = normalizeDegrees(280.46646 + 36000.76983 * T2 + 3032e-7 * T2 * T2);
        const M2 = 357.52911 + 35999.05029 * T2 - 1537e-7 * T2 * T2;
        const e2 = 0.016708634 - 42037e-9 * T2 - 1267e-10 * T2 * T2;
        const Mrad = M2 * DEG2RAD;
        const C4 = (1.914602 - 4817e-6 * T2 - 14e-6 * T2 * T2) * Math.sin(Mrad) + (0.019993 - 101e-6 * T2) * Math.sin(2 * Mrad) + 289e-6 * Math.sin(3 * Mrad);
        const epsilon0 = 23 + 26 / 60 + 21.448 / 3600 - 46.815 / 3600 * T2 - 59e-5 / 3600 * T2 * T2 + 1813e-6 / 3600 * T2 * T2 * T2;
        return { L0, M: M2, e: e2, C: C4, epsilon: epsilon0, T: T2 };
      }
      function apparentSolarLongitude(ms) {
        const jd = julianDayFromMs(ms);
        const { L0, C: C4, T: T2 } = solarElements(jd);
        const trueLong = L0 + C4;
        const omega = 125.04 - 1934.136 * T2;
        const apparent = trueLong - 569e-5 - 478e-5 * Math.sin(omega * DEG2RAD);
        return normalizeDegrees(apparent);
      }
      function equationOfTimeMinutes(ms) {
        const jd = julianDayFromMs(ms);
        const { L0, M: M2, e: e2, epsilon } = solarElements(jd);
        const epsRad = epsilon * DEG2RAD;
        const y2 = Math.tan(epsRad / 2) ** 2;
        const L0rad = L0 * DEG2RAD;
        const Mrad = M2 * DEG2RAD;
        const E2 = y2 * Math.sin(2 * L0rad) - 2 * e2 * Math.sin(Mrad) + 4 * e2 * y2 * Math.sin(Mrad) * Math.cos(2 * L0rad) - 0.5 * y2 * y2 * Math.sin(4 * L0rad) - 1.25 * e2 * e2 * Math.sin(2 * Mrad);
        return E2 * RAD2DEG * 4;
      }
      function solveSolarLongitudeInstant(targetLongitude, guessMs) {
        let ms = guessMs;
        const degPerDay = 360 / 365.2422;
        for (let i2 = 0; i2 < 8; i2++) {
          const current = apparentSolarLongitude(ms);
          let diff = (current - targetLongitude + 540) % 360 - 180;
          if (Math.abs(diff) < 1e-7)
            break;
          ms -= diff / degPerDay * 864e5;
        }
        return ms;
      }
    }
  });

  // node_modules/manseryeok/dist/time/korea-timezone.js
  var require_korea_timezone = __commonJS({
    "node_modules/manseryeok/dist/time/korea-timezone.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.koreaCivilOffsetMin = koreaCivilOffsetMin;
      var STANDARD_EPOCHS = [
        { year: 1908, month: 4, day: 1, offsetMin: 510 },
        { year: 1912, month: 1, day: 1, offsetMin: 540 },
        { year: 1954, month: 3, day: 21, offsetMin: 510 },
        { year: 1961, month: 8, day: 10, offsetMin: 540 }
      ];
      var DEFAULT_OFFSET_MIN = 540;
      var DST_INTERVALS = [
        { start: { y: 1948, mo: 6, d: 1, h: 0 }, end: { y: 1948, mo: 9, d: 13, h: 0 } },
        { start: { y: 1949, mo: 4, d: 3, h: 0 }, end: { y: 1949, mo: 9, d: 11, h: 0 } },
        { start: { y: 1950, mo: 4, d: 1, h: 0 }, end: { y: 1950, mo: 9, d: 10, h: 0 } },
        { start: { y: 1951, mo: 5, d: 6, h: 0 }, end: { y: 1951, mo: 9, d: 9, h: 0 } },
        { start: { y: 1955, mo: 5, d: 5, h: 0 }, end: { y: 1955, mo: 9, d: 9, h: 0 } },
        { start: { y: 1956, mo: 5, d: 20, h: 0 }, end: { y: 1956, mo: 9, d: 30, h: 0 } },
        { start: { y: 1957, mo: 5, d: 5, h: 0 }, end: { y: 1957, mo: 9, d: 22, h: 0 } },
        { start: { y: 1958, mo: 5, d: 4, h: 0 }, end: { y: 1958, mo: 9, d: 21, h: 0 } },
        { start: { y: 1959, mo: 5, d: 3, h: 0 }, end: { y: 1959, mo: 9, d: 20, h: 0 } },
        { start: { y: 1960, mo: 5, d: 1, h: 0 }, end: { y: 1960, mo: 9, d: 18, h: 0 } },
        { start: { y: 1987, mo: 5, d: 10, h: 2 }, end: { y: 1987, mo: 10, d: 11, h: 3 } },
        { start: { y: 1988, mo: 5, d: 8, h: 2 }, end: { y: 1988, mo: 10, d: 9, h: 3 } }
      ];
      function key(y2, mo, d2, h2) {
        return ((y2 * 12 + (mo - 1)) * 31 + (d2 - 1)) * 24 + h2;
      }
      function standardOffsetMin(y2, mo, d2) {
        const k2 = key(y2, mo, d2, 0);
        let offset = DEFAULT_OFFSET_MIN;
        for (const e2 of STANDARD_EPOCHS) {
          if (k2 >= key(e2.year, e2.month, e2.day, 0)) {
            offset = e2.offsetMin;
          } else {
            break;
          }
        }
        return offset;
      }
      function isDst(y2, mo, d2, h2) {
        const k2 = key(y2, mo, d2, h2);
        for (const iv of DST_INTERVALS) {
          if (k2 >= key(iv.start.y, iv.start.mo, iv.start.d, iv.start.h) && k2 < key(iv.end.y, iv.end.mo, iv.end.d, iv.end.h)) {
            return true;
          }
        }
        return false;
      }
      function koreaCivilOffsetMin(y2, mo, d2, h2) {
        const base2 = standardOffsetMin(y2, mo, d2);
        return base2 + (isDst(y2, mo, d2, h2) ? 60 : 0);
      }
    }
  });

  // node_modules/manseryeok/dist/time/true-solar-time.js
  var require_true_solar_time = __commonJS({
    "node_modules/manseryeok/dist/time/true-solar-time.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.DEFAULT_LONGITUDE = void 0;
      exports.resolveInstant = resolveInstant;
      var sun_longitude_1 = require_sun_longitude();
      var korea_timezone_1 = require_korea_timezone();
      var MINUTE_MS = 6e4;
      var KST_STANDARD_MERIDIAN = 135;
      var KST_OFFSET_MIN = 540;
      exports.DEFAULT_LONGITUDE = 127.5;
      function resolveInstant(year, month, day, hour, minute, options) {
        var _a, _b, _c;
        const wallMs = Date.UTC(year, month - 1, day, hour, minute, 0);
        if (!options) {
          const instantUTCms2 = wallMs - KST_OFFSET_MIN * MINUTE_MS;
          const apparentMs2 = instantUTCms2 + KST_STANDARD_MERIDIAN * 4 * MINUTE_MS;
          return { instantUTCms: instantUTCms2, apparentMs: apparentMs2 };
        }
        const longitude = (_a = options.longitude) != null ? _a : exports.DEFAULT_LONGITUDE;
        const applyEoT = (_b = options.applyEquationOfTime) != null ? _b : true;
        const applyDst = (_c = options.applyHistoricalDst) != null ? _c : true;
        const civilOffsetMin = applyDst ? (0, korea_timezone_1.koreaCivilOffsetMin)(year, month, day, hour) : KST_OFFSET_MIN;
        const instantUTCms = wallMs - civilOffsetMin * MINUTE_MS;
        const eotMin = applyEoT ? (0, sun_longitude_1.equationOfTimeMinutes)(instantUTCms) : 0;
        const apparentMs = instantUTCms + (longitude * 4 + eotMin) * MINUTE_MS;
        return { instantUTCms, apparentMs };
      }
    }
  });

  // node_modules/manseryeok/dist/ganji.js
  var require_ganji = __commonJS({
    "node_modules/manseryeok/dist/ganji.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.ganjiIndexOf = ganjiIndexOf;
      exports.pillarFromGanji = pillarFromGanji;
      var constants_1 = require_constants();
      function ganjiIndexOf(stemIndex, branchIndex) {
        if ((stemIndex - branchIndex) % 2 !== 0) {
          throw new RangeError(`\uC874\uC7AC\uD558\uC9C0 \uC54A\uB294 \uCC9C\uAC04\xB7\uC9C0\uC9C0 \uC870\uD569\uC785\uB2C8\uB2E4: ${constants_1.HEAVENLY_STEMS[stemIndex]}${constants_1.EARTHLY_BRANCHES[branchIndex]}`);
        }
        return ((6 * stemIndex - 5 * branchIndex) % 60 + 60) % 60;
      }
      function pillarFromGanji(ganjiIndex) {
        return {
          heavenlyStem: constants_1.HEAVENLY_STEMS[ganjiIndex % 10],
          earthlyBranch: constants_1.EARTHLY_BRANCHES[ganjiIndex % 12]
        };
      }
    }
  });

  // node_modules/manseryeok/dist/astro/solar-terms.js
  var require_solar_terms = __commonJS({
    "node_modules/manseryeok/dist/astro/solar-terms.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.SOLAR_TERM_NAMES_HANJA = exports.SOLAR_TERM_NAMES = void 0;
      exports.solarTermInstantMs = solarTermInstantMs;
      exports.getSolarTerm = getSolarTerm;
      exports.getSolarTermsOfYear = getSolarTermsOfYear;
      exports.sajuYearForInstant = sajuYearForInstant;
      exports.sajuMonthForInstant = sajuMonthForInstant;
      var sun_longitude_1 = require_sun_longitude();
      var validation_1 = require_validation();
      var solar_terms_data_1 = require_solar_terms_data();
      var SOLAR_TERM_MIN_YEAR = 100;
      var SOLAR_TERM_MAX_YEAR = 9999;
      var MS_PER_MINUTE = 6e4;
      var SOLAR_TERM_CACHE = /* @__PURE__ */ new Map();
      function assertSolarTermYear(year) {
        (0, validation_1.assertIntegerInRange)(year, SOLAR_TERM_MIN_YEAR, SOLAR_TERM_MAX_YEAR, "\uC808\uAE30 \uC5F0\uB3C4(year)");
      }
      exports.SOLAR_TERM_NAMES = [
        "\uC18C\uD55C",
        "\uB300\uD55C",
        "\uC785\uCD98",
        "\uC6B0\uC218",
        "\uACBD\uCE69",
        "\uCD98\uBD84",
        "\uCCAD\uBA85",
        "\uACE1\uC6B0",
        "\uC785\uD558",
        "\uC18C\uB9CC",
        "\uB9DD\uC885",
        "\uD558\uC9C0",
        "\uC18C\uC11C",
        "\uB300\uC11C",
        "\uC785\uCD94",
        "\uCC98\uC11C",
        "\uBC31\uB85C",
        "\uCD94\uBD84",
        "\uD55C\uB85C",
        "\uC0C1\uAC15",
        "\uC785\uB3D9",
        "\uC18C\uC124",
        "\uB300\uC124",
        "\uB3D9\uC9C0"
      ];
      exports.SOLAR_TERM_NAMES_HANJA = [
        "\u5C0F\u5BD2",
        "\u5927\u5BD2",
        "\u7ACB\u6625",
        "\u96E8\u6C34",
        "\u9A5A\u87C4",
        "\u6625\u5206",
        "\u6DF8\u660E",
        "\u7A40\u96E8",
        "\u7ACB\u590F",
        "\u5C0F\u6EFF",
        "\u8292\u7A2E",
        "\u590F\u81F3",
        "\u5C0F\u6691",
        "\u5927\u6691",
        "\u7ACB\u79CB",
        "\u8655\u6691",
        "\u767D\u9732",
        "\u79CB\u5206",
        "\u5BD2\u9732",
        "\u971C\u964D",
        "\u7ACB\u51AC",
        "\u5C0F\u96EA",
        "\u5927\u96EA",
        "\u51AC\u81F3"
      ];
      var LICHUN_INDEX = 2;
      function solarTermLongitude(index) {
        (0, validation_1.assertIntegerInRange)(index, 0, 23, "\uC808\uAE30 \uC778\uB371\uC2A4(index)");
        return (285 + 15 * index) % 360;
      }
      function solarTermInstantMs(year, index) {
        assertSolarTermYear(year);
        const target = solarTermLongitude(index);
        const cacheKey = year * 24 + index;
        const cached = SOLAR_TERM_CACHE.get(cacheKey);
        if (cached !== void 0)
          return cached;
        const month = Math.floor(index / 2);
        const guessMs = Date.UTC(year, month, 15, 0, 0, 0);
        const meeusMin = Math.round((0, sun_longitude_1.solveSolarLongitudeInstant)(target, guessMs) / MS_PER_MINUTE);
        const instantMs = (meeusMin + (0, solar_terms_data_1.solarTermCorrectionMinutes)(year, index)) * MS_PER_MINUTE;
        SOLAR_TERM_CACHE.set(cacheKey, instantMs);
        return instantMs;
      }
      function getSolarTerm(year, index) {
        const ms = solarTermInstantMs(year, index);
        return {
          index,
          name: exports.SOLAR_TERM_NAMES[index],
          hanja: exports.SOLAR_TERM_NAMES_HANJA[index],
          date: new Date(ms)
        };
      }
      function getSolarTermsOfYear(year) {
        return Array.from({ length: 24 }, (_2, i2) => getSolarTerm(year, i2));
      }
      function sajuYearForInstant(instantMs, calendarYear) {
        (0, validation_1.assertFiniteNumber)(instantMs, "\uC808\uB300 \uC21C\uAC04(instantMs)");
        const lichunMs = solarTermInstantMs(calendarYear, LICHUN_INDEX);
        return instantMs < lichunMs ? calendarYear - 1 : calendarYear;
      }
      var JEOL_TO_MONTH = [
        [2, 1],
        [4, 2],
        [6, 3],
        [8, 4],
        [10, 5],
        [12, 6],
        [14, 7],
        [16, 8],
        [18, 9],
        [20, 10],
        [22, 11],
        [0, 12]
      ];
      function sajuMonthForInstant(instantMs) {
        (0, validation_1.assertFiniteNumber)(instantMs, "\uC808\uB300 \uC21C\uAC04(instantMs)");
        const year = new Date(instantMs).getUTCFullYear();
        let bestBoundary = -Infinity;
        let month = 12;
        for (const yr of [year - 1, year, year + 1]) {
          for (const [index, mon] of JEOL_TO_MONTH) {
            const boundary = solarTermInstantMs(yr, index);
            if (boundary <= instantMs && boundary > bestBoundary) {
              bestBoundary = boundary;
              month = mon;
            }
          }
        }
        return month;
      }
    }
  });

  // node_modules/manseryeok/dist/pillars.js
  var require_pillars = __commonJS({
    "node_modules/manseryeok/dist/pillars.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.computeFourPillars = computeFourPillars;
      var constants_1 = require_constants();
      var ganji_1 = require_ganji();
      var solar_terms_1 = require_solar_terms();
      var MS_PER_DAY = 864e5;
      function mod(n2, m2) {
        return (n2 % m2 + m2) % m2;
      }
      function getYearPillar(sajuYear) {
        return {
          heavenlyStem: constants_1.HEAVENLY_STEMS[mod(sajuYear - 4, 10)],
          earthlyBranch: constants_1.EARTHLY_BRANCHES[mod(sajuYear - 4, 12)]
        };
      }
      function getMonthPillar(sajuYear, monthNumber) {
        const yearStem = mod(sajuYear - 4, 10);
        const yearStemMod5 = yearStem % 5;
        const monthStemIndex = (yearStemMod5 * 2 + monthNumber + 1) % 10;
        return {
          heavenlyStem: constants_1.HEAVENLY_STEMS[monthStemIndex],
          earthlyBranch: constants_1.MONTH_BRANCHES[monthNumber]
        };
      }
      function ganjiIndexForDate(year, month, day) {
        const anchorMs = Date.UTC(constants_1.DAY_PILLAR_ANCHOR.year, constants_1.DAY_PILLAR_ANCHOR.month - 1, constants_1.DAY_PILLAR_ANCHOR.day);
        const targetMs = Date.UTC(year, month - 1, day);
        const daysDiff = Math.round((targetMs - anchorMs) / MS_PER_DAY);
        return mod(constants_1.DAY_PILLAR_ANCHOR.ganjiIndex + daysDiff, 60);
      }
      function computeDayPillar(apparentMs, dayBoundary) {
        const d2 = new Date(apparentMs);
        const baseGanji = ganjiIndexForDate(d2.getUTCFullYear(), d2.getUTCMonth() + 1, d2.getUTCDate());
        const isLateZi = d2.getUTCHours() >= 23;
        const nextGanji = (baseGanji + 1) % 60;
        let dayGanji = baseGanji;
        let hourStemGanji = baseGanji;
        if (isLateZi) {
          if (dayBoundary === "jasi") {
            dayGanji = nextGanji;
            hourStemGanji = nextGanji;
          } else if (dayBoundary === "splitJasi") {
            hourStemGanji = nextGanji;
          }
        }
        return { pillar: (0, ganji_1.pillarFromGanji)(dayGanji), dayStemIndex: hourStemGanji % 10 };
      }
      function shichenForApparent(apparentMs) {
        const d2 = new Date(apparentMs);
        const totalMinutes = d2.getUTCHours() * 60 + d2.getUTCMinutes();
        return Math.floor((totalMinutes + 60) % 1440 / 120);
      }
      function getHourPillar(dayStemIndex, shichen) {
        const hourStemBase = dayStemIndex % 5 * 2;
        const hourStemIndex = (hourStemBase + shichen) % 10;
        return {
          heavenlyStem: constants_1.HEAVENLY_STEMS[hourStemIndex],
          earthlyBranch: constants_1.EARTHLY_BRANCHES[shichen]
        };
      }
      function computeFourPillars(resolved, calendarYear, dayBoundary) {
        const sajuYear = (0, solar_terms_1.sajuYearForInstant)(resolved.instantUTCms, calendarYear);
        const monthNumber = (0, solar_terms_1.sajuMonthForInstant)(resolved.instantUTCms);
        const yearPillar = getYearPillar(sajuYear);
        const monthPillar = getMonthPillar(sajuYear, monthNumber);
        const { pillar: dayPillar, dayStemIndex } = computeDayPillar(resolved.apparentMs, dayBoundary);
        const shichen = shichenForApparent(resolved.apparentMs);
        const hourPillar = getHourPillar(dayStemIndex, shichen);
        return { year: yearPillar, month: monthPillar, day: dayPillar, hour: hourPillar };
      }
    }
  });

  // node_modules/manseryeok/dist/features/ten-gods.js
  var require_ten_gods = __commonJS({
    "node_modules/manseryeok/dist/features/ten-gods.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.getTenGod = getTenGod;
      exports.getBranchTenGod = getBranchTenGod;
      exports.getTenGodChart = getTenGodChart;
      var constants_1 = require_constants();
      var elements_1 = require_elements();
      var validation_1 = require_validation();
      function getTenGod(dayMaster, target) {
        const dayEl = (0, elements_1.getHeavenlyStemElement)(dayMaster);
        const targetEl = (0, elements_1.getHeavenlyStemElement)(target);
        const sameYinYang = (0, elements_1.getHeavenlyStemYinYang)(dayMaster) === (0, elements_1.getHeavenlyStemYinYang)(target);
        if (targetEl === dayEl) {
          return sameYinYang ? "\uBE44\uACAC" : "\uAC81\uC7AC";
        }
        if (constants_1.ELEMENT_GENERATES[dayEl] === targetEl) {
          return sameYinYang ? "\uC2DD\uC2E0" : "\uC0C1\uAD00";
        }
        if (constants_1.ELEMENT_CONTROLS[dayEl] === targetEl) {
          return sameYinYang ? "\uD3B8\uC7AC" : "\uC815\uC7AC";
        }
        if (constants_1.ELEMENT_CONTROLS[targetEl] === dayEl) {
          return sameYinYang ? "\uD3B8\uAD00" : "\uC815\uAD00";
        }
        return sameYinYang ? "\uD3B8\uC778" : "\uC815\uC778";
      }
      function getBranchTenGod(dayMaster, branch) {
        (0, validation_1.assertEarthlyBranch)(branch);
        return getTenGod(dayMaster, constants_1.BRANCH_MAIN_STEM[branch]);
      }
      function getTenGodChart(pillars) {
        const dayMaster = pillars.day.heavenlyStem;
        return {
          year: {
            stem: getTenGod(dayMaster, pillars.year.heavenlyStem),
            branch: getBranchTenGod(dayMaster, pillars.year.earthlyBranch)
          },
          month: {
            stem: getTenGod(dayMaster, pillars.month.heavenlyStem),
            branch: getBranchTenGod(dayMaster, pillars.month.earthlyBranch)
          },
          day: {
            stem: "\uC77C\uAC04",
            branch: getBranchTenGod(dayMaster, pillars.day.earthlyBranch)
          },
          hour: {
            stem: getTenGod(dayMaster, pillars.hour.heavenlyStem),
            branch: getBranchTenGod(dayMaster, pillars.hour.earthlyBranch)
          }
        };
      }
    }
  });

  // node_modules/manseryeok/dist/features/void-branches.js
  var require_void_branches = __commonJS({
    "node_modules/manseryeok/dist/features/void-branches.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.getVoidBranches = getVoidBranches;
      var constants_1 = require_constants();
      var ganji_1 = require_ganji();
      var validation_1 = require_validation();
      function getVoidBranches(dayStem, dayBranch) {
        (0, validation_1.assertHeavenlyStem)(dayStem, "\uC77C\uAC04(dayStem)");
        (0, validation_1.assertEarthlyBranch)(dayBranch, "\uC77C\uC9C0(dayBranch)");
        const dayGanji = (0, ganji_1.ganjiIndexOf)(constants_1.HEAVENLY_STEMS.indexOf(dayStem), constants_1.EARTHLY_BRANCHES.indexOf(dayBranch));
        const xunStartBranch = (dayGanji - dayGanji % 10) % 12;
        return [
          constants_1.EARTHLY_BRANCHES[(xunStartBranch + 10) % 12],
          constants_1.EARTHLY_BRANCHES[(xunStartBranch + 11) % 12]
        ];
      }
    }
  });

  // node_modules/manseryeok/dist/features/luck-pillars.js
  var require_luck_pillars = __commonJS({
    "node_modules/manseryeok/dist/features/luck-pillars.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.getLuckPillars = getLuckPillars;
      var constants_1 = require_constants();
      var ganji_1 = require_ganji();
      var solar_terms_1 = require_solar_terms();
      var validation_1 = require_validation();
      var MS_PER_DAY = 864e5;
      var JEOL_INDICES = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22];
      function collectJeolInstants(birthYear) {
        const result = [];
        for (let y2 = birthYear - 1; y2 <= birthYear + 1; y2++) {
          for (const idx of JEOL_INDICES) {
            result.push((0, solar_terms_1.solarTermInstantMs)(y2, idx));
          }
        }
        return result.sort((a2, b2) => a2 - b2);
      }
      function getLuckPillars(params) {
        const { instantUTCms, birthYear, monthPillar, sajuYearStemIndex, gender, count = 10 } = params;
        (0, validation_1.assertFiniteNumber)(instantUTCms, "\uCD9C\uC0DD \uC808\uB300 \uC21C\uAC04(instantUTCms)");
        (0, validation_1.assertIntegerInRange)(birthYear, 101, 9998, "\uC785\uB825 \uC591\uB825 \uC5F0\uB3C4(birthYear)");
        (0, validation_1.assertPillar)(monthPillar, "\uC6D4\uC8FC(monthPillar)");
        (0, validation_1.assertIntegerInRange)(sajuYearStemIndex, 0, 9, "\uC0AC\uC8FC \uC5F0\uAC04 \uC778\uB371\uC2A4(sajuYearStemIndex)");
        (0, validation_1.assertGender)(gender);
        (0, validation_1.assertIntegerInRange)(count, 1, 120, "\uB300\uC6B4 \uAC1C\uC218(count)");
        const yangYear = sajuYearStemIndex % 2 === 0;
        const male = gender === "male";
        const forward = yangYear && male || !yangYear && !male;
        const jeols = collectJeolInstants(birthYear);
        let days;
        if (forward) {
          const next = jeols.find((ms) => ms > instantUTCms);
          days = next ? (next - instantUTCms) / MS_PER_DAY : 0;
        } else {
          const prev = [...jeols].reverse().find((ms) => ms <= instantUTCms);
          days = prev ? (instantUTCms - prev) / MS_PER_DAY : 0;
        }
        const startAge = Math.max(1, Math.round(days / 3));
        let startYears = Math.floor(days / 3);
        const remMonths = (days - startYears * 3) * 4;
        let startMonths = Math.floor(remMonths);
        let startDays = Math.round((remMonths - startMonths) * 30);
        if (startDays >= 30) {
          startDays -= 30;
          startMonths += 1;
        }
        if (startMonths >= 12) {
          startMonths -= 12;
          startYears += 1;
        }
        const monthGanji = (0, ganji_1.ganjiIndexOf)(constants_1.HEAVENLY_STEMS.indexOf(monthPillar.heavenlyStem), constants_1.EARTHLY_BRANCHES.indexOf(monthPillar.earthlyBranch));
        const pillars = [];
        for (let i2 = 0; i2 < count; i2++) {
          const step = i2 + 1;
          const ganji = forward ? (monthGanji + step) % 60 : ((monthGanji - step) % 60 + 60) % 60;
          const pillar = (0, ganji_1.pillarFromGanji)(ganji);
          pillars.push({
            age: startAge + i2 * 10,
            pillar,
            korean: `${pillar.heavenlyStem}${pillar.earthlyBranch}`
          });
        }
        return { forward, startAge, startYears, startMonths, startDays, pillars };
      }
    }
  });

  // node_modules/manseryeok/dist/index.js
  var require_dist = __commonJS({
    "node_modules/manseryeok/dist/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.DEFAULT_LONGITUDE = exports.getLuckPillars = exports.getVoidBranches = exports.getTenGodChart = exports.getBranchTenGod = exports.getTenGod = exports.equationOfTimeMinutes = exports.apparentSolarLongitude = exports.SOLAR_TERM_NAMES_HANJA = exports.SOLAR_TERM_NAMES = exports.getSolarTermsOfYear = exports.getSolarTerm = exports.LUNAR_MAX_YEAR = exports.LUNAR_MIN_YEAR = exports.isValidSolarDate = exports.solarToLunar = exports.lunarToSolar = exports.getEarthlyBranchElement = exports.getEarthlyBranchYinYang = exports.getHeavenlyStemElement = exports.getHeavenlyStemYinYang = exports.TEN_GOD_HANJA = exports.FIVE_ELEMENTS = exports.YIN_YANG = exports.EARTHLY_BRANCHES_HANJA = exports.EARTHLY_BRANCHES = exports.HEAVENLY_STEMS_HANJA = exports.HEAVENLY_STEMS = void 0;
      exports.calculateFourPillars = calculateFourPillars2;
      exports.fourPillarsToString = fourPillarsToString;
      var constants_1 = require_constants();
      var elements_1 = require_elements();
      var convert_1 = require_convert();
      var lunar_data_1 = require_lunar_data();
      var solar_terms_data_1 = require_solar_terms_data();
      var true_solar_time_1 = require_true_solar_time();
      var pillars_1 = require_pillars();
      var ten_gods_1 = require_ten_gods();
      var void_branches_1 = require_void_branches();
      var luck_pillars_1 = require_luck_pillars();
      var validation_1 = require_validation();
      var constants_2 = require_constants();
      Object.defineProperty(exports, "HEAVENLY_STEMS", { enumerable: true, get: function() {
        return constants_2.HEAVENLY_STEMS;
      } });
      Object.defineProperty(exports, "HEAVENLY_STEMS_HANJA", { enumerable: true, get: function() {
        return constants_2.HEAVENLY_STEMS_HANJA;
      } });
      Object.defineProperty(exports, "EARTHLY_BRANCHES", { enumerable: true, get: function() {
        return constants_2.EARTHLY_BRANCHES;
      } });
      Object.defineProperty(exports, "EARTHLY_BRANCHES_HANJA", { enumerable: true, get: function() {
        return constants_2.EARTHLY_BRANCHES_HANJA;
      } });
      Object.defineProperty(exports, "YIN_YANG", { enumerable: true, get: function() {
        return constants_2.YIN_YANG;
      } });
      Object.defineProperty(exports, "FIVE_ELEMENTS", { enumerable: true, get: function() {
        return constants_2.FIVE_ELEMENTS;
      } });
      Object.defineProperty(exports, "TEN_GOD_HANJA", { enumerable: true, get: function() {
        return constants_2.TEN_GOD_HANJA;
      } });
      var elements_2 = require_elements();
      Object.defineProperty(exports, "getHeavenlyStemYinYang", { enumerable: true, get: function() {
        return elements_2.getHeavenlyStemYinYang;
      } });
      Object.defineProperty(exports, "getHeavenlyStemElement", { enumerable: true, get: function() {
        return elements_2.getHeavenlyStemElement;
      } });
      Object.defineProperty(exports, "getEarthlyBranchYinYang", { enumerable: true, get: function() {
        return elements_2.getEarthlyBranchYinYang;
      } });
      Object.defineProperty(exports, "getEarthlyBranchElement", { enumerable: true, get: function() {
        return elements_2.getEarthlyBranchElement;
      } });
      var convert_2 = require_convert();
      Object.defineProperty(exports, "lunarToSolar", { enumerable: true, get: function() {
        return convert_2.lunarToSolar;
      } });
      Object.defineProperty(exports, "solarToLunar", { enumerable: true, get: function() {
        return convert_2.solarToLunar;
      } });
      Object.defineProperty(exports, "isValidSolarDate", { enumerable: true, get: function() {
        return convert_2.isValidSolarDate;
      } });
      var lunar_data_2 = require_lunar_data();
      Object.defineProperty(exports, "LUNAR_MIN_YEAR", { enumerable: true, get: function() {
        return lunar_data_2.LUNAR_MIN_YEAR;
      } });
      Object.defineProperty(exports, "LUNAR_MAX_YEAR", { enumerable: true, get: function() {
        return lunar_data_2.LUNAR_MAX_YEAR;
      } });
      var solar_terms_1 = require_solar_terms();
      Object.defineProperty(exports, "getSolarTerm", { enumerable: true, get: function() {
        return solar_terms_1.getSolarTerm;
      } });
      Object.defineProperty(exports, "getSolarTermsOfYear", { enumerable: true, get: function() {
        return solar_terms_1.getSolarTermsOfYear;
      } });
      Object.defineProperty(exports, "SOLAR_TERM_NAMES", { enumerable: true, get: function() {
        return solar_terms_1.SOLAR_TERM_NAMES;
      } });
      Object.defineProperty(exports, "SOLAR_TERM_NAMES_HANJA", { enumerable: true, get: function() {
        return solar_terms_1.SOLAR_TERM_NAMES_HANJA;
      } });
      var sun_longitude_1 = require_sun_longitude();
      Object.defineProperty(exports, "apparentSolarLongitude", { enumerable: true, get: function() {
        return sun_longitude_1.apparentSolarLongitude;
      } });
      Object.defineProperty(exports, "equationOfTimeMinutes", { enumerable: true, get: function() {
        return sun_longitude_1.equationOfTimeMinutes;
      } });
      var ten_gods_2 = require_ten_gods();
      Object.defineProperty(exports, "getTenGod", { enumerable: true, get: function() {
        return ten_gods_2.getTenGod;
      } });
      Object.defineProperty(exports, "getBranchTenGod", { enumerable: true, get: function() {
        return ten_gods_2.getBranchTenGod;
      } });
      Object.defineProperty(exports, "getTenGodChart", { enumerable: true, get: function() {
        return ten_gods_2.getTenGodChart;
      } });
      var void_branches_2 = require_void_branches();
      Object.defineProperty(exports, "getVoidBranches", { enumerable: true, get: function() {
        return void_branches_2.getVoidBranches;
      } });
      var luck_pillars_2 = require_luck_pillars();
      Object.defineProperty(exports, "getLuckPillars", { enumerable: true, get: function() {
        return luck_pillars_2.getLuckPillars;
      } });
      var true_solar_time_2 = require_true_solar_time();
      Object.defineProperty(exports, "DEFAULT_LONGITUDE", { enumerable: true, get: function() {
        return true_solar_time_2.DEFAULT_LONGITUDE;
      } });
      function validateBirthInfo(birthInfo) {
        if (birthInfo === null || typeof birthInfo !== "object") {
          throw new TypeError("\uC0DD\uB144\uC6D4\uC77C\uC2DC \uC815\uBCF4(birthInfo)\uB294 \uAC1D\uCCB4\uC5EC\uC57C \uD569\uB2C8\uB2E4.");
        }
        const { year, month, day, hour, minute } = birthInfo;
        if (birthInfo.isLunar !== void 0) {
          (0, validation_1.assertBoolean)(birthInfo.isLunar, "\uC74C\uB825 \uC5EC\uBD80(isLunar)");
        }
        if (birthInfo.isLeapMonth !== void 0) {
          (0, validation_1.assertBoolean)(birthInfo.isLeapMonth, "\uC724\uB2EC \uC5EC\uBD80(isLeapMonth)");
        }
        if (birthInfo.dayBoundary !== void 0) {
          (0, validation_1.assertDayBoundary)(birthInfo.dayBoundary);
        }
        if (birthInfo.gender !== void 0) {
          (0, validation_1.assertGender)(birthInfo.gender);
        }
        if (birthInfo.trueSolarTime !== void 0) {
          const { trueSolarTime } = birthInfo;
          if (trueSolarTime === null || typeof trueSolarTime !== "object" || Array.isArray(trueSolarTime)) {
            throw new TypeError("\uC9C4\uD0DC\uC591\uC2DC \uC635\uC158(trueSolarTime)\uC740 \uAC1D\uCCB4\uC5EC\uC57C \uD569\uB2C8\uB2E4.");
          }
          if (trueSolarTime.longitude !== void 0) {
            (0, validation_1.assertFiniteNumber)(trueSolarTime.longitude, "\uCD9C\uC0DD\uC9C0 \uACBD\uB3C4(trueSolarTime.longitude)");
            if (trueSolarTime.longitude < -180 || trueSolarTime.longitude > 180) {
              throw new RangeError(`\uCD9C\uC0DD\uC9C0 \uACBD\uB3C4(trueSolarTime.longitude)\uB294 -180~180 \uBC94\uC704\uC5EC\uC57C \uD569\uB2C8\uB2E4: ${trueSolarTime.longitude}`);
            }
          }
          (0, validation_1.assertOptionalBoolean)(trueSolarTime.applyEquationOfTime, "\uADE0\uC2DC\uCC28 \uBCF4\uC815 \uC5EC\uBD80(trueSolarTime.applyEquationOfTime)");
          (0, validation_1.assertOptionalBoolean)(trueSolarTime.applyHistoricalDst, "\uACFC\uAC70 \uD45C\uC900\uC2DC\xB7\uC11C\uBA38\uD0C0\uC784 \uBCF4\uC815 \uC5EC\uBD80(trueSolarTime.applyHistoricalDst)");
        }
        const minYear = solar_terms_data_1.SOLAR_TERM_DATA_MIN_YEAR;
        const maxYear = birthInfo.isLunar ? lunar_data_1.LUNAR_MAX_YEAR : solar_terms_data_1.SOLAR_TERM_DATA_MAX_YEAR;
        if (!Number.isInteger(year) || year < minYear || year > maxYear) {
          throw new RangeError(`\uC5F0\uB3C4(year)\uB294 ${minYear}~${maxYear} \uC815\uC218\uC5EC\uC57C \uD569\uB2C8\uB2E4: ${year}`);
        }
        if (!Number.isInteger(hour) || hour < 0 || hour > 23) {
          throw new RangeError(`\uC2DC(hour)\uB294 0~23 \uC815\uC218\uC5EC\uC57C \uD569\uB2C8\uB2E4: ${hour}`);
        }
        if (!Number.isInteger(minute) || minute < 0 || minute > 59) {
          throw new RangeError(`\uBD84(minute)\uC740 0~59 \uC815\uC218\uC5EC\uC57C \uD569\uB2C8\uB2E4: ${minute}`);
        }
        if (birthInfo.isLunar) {
          if (!Number.isInteger(month) || month < 1 || month > 12) {
            throw new RangeError(`\uC6D4(month)\uC740 1~12 \uC815\uC218\uC5EC\uC57C \uD569\uB2C8\uB2E4: ${month}`);
          }
          if (!Number.isInteger(day) || day < 1 || day > 30) {
            throw new RangeError(`\uC74C\uB825 \uC77C(day)\uC740 1~30 \uC815\uC218\uC5EC\uC57C \uD569\uB2C8\uB2E4: ${day}`);
          }
        } else if (!(0, convert_1.isValidSolarDate)(year, month, day)) {
          throw new RangeError(`\uC720\uD6A8\uD558\uC9C0 \uC54A\uC740 \uC591\uB825 \uB0A0\uC9DC\uC785\uB2C8\uB2E4: ${year}-${month}-${day}`);
        }
      }
      function hanjaOf(pillar) {
        return constants_1.HEAVENLY_STEMS_HANJA[constants_1.HEAVENLY_STEMS.indexOf(pillar.heavenlyStem)] + constants_1.EARTHLY_BRANCHES_HANJA[constants_1.EARTHLY_BRANCHES.indexOf(pillar.earthlyBranch)];
      }
      function elementOf(pillar) {
        return {
          stem: (0, elements_1.getHeavenlyStemElement)(pillar.heavenlyStem),
          branch: (0, elements_1.getEarthlyBranchElement)(pillar.earthlyBranch)
        };
      }
      function yinYangOf(pillar) {
        return {
          stem: (0, elements_1.getHeavenlyStemYinYang)(pillar.heavenlyStem),
          branch: (0, elements_1.getEarthlyBranchYinYang)(pillar.earthlyBranch)
        };
      }
      function calculateFourPillars2(birthInfo) {
        var _a, _b;
        validateBirthInfo(birthInfo);
        const { hour, minute } = birthInfo;
        let { year, month, day } = birthInfo;
        if (birthInfo.isLunar) {
          const solar = (0, convert_1.lunarToSolar)(year, month, day, (_a = birthInfo.isLeapMonth) != null ? _a : false);
          year = solar.year;
          month = solar.month;
          day = solar.day;
        }
        const resolved = (0, true_solar_time_1.resolveInstant)(year, month, day, hour, minute, birthInfo.trueSolarTime);
        const dayBoundary = (_b = birthInfo.dayBoundary) != null ? _b : "midnight";
        const pillars = (0, pillars_1.computeFourPillars)(resolved, year, dayBoundary);
        const fourPillars = {
          year: pillars.year,
          month: pillars.month,
          day: pillars.day,
          hour: pillars.hour
        };
        const tenGods = (0, ten_gods_1.getTenGodChart)(fourPillars);
        const voidBranches = (0, void_branches_1.getVoidBranches)(pillars.day.heavenlyStem, pillars.day.earthlyBranch);
        let luckPillars;
        if (birthInfo.gender) {
          luckPillars = (0, luck_pillars_1.getLuckPillars)({
            instantUTCms: resolved.instantUTCms,
            birthYear: year,
            monthPillar: pillars.month,
            sajuYearStemIndex: constants_1.HEAVENLY_STEMS.indexOf(pillars.year.heavenlyStem),
            gender: birthInfo.gender
          });
        }
        const yearString = `${pillars.year.heavenlyStem}${pillars.year.earthlyBranch}`;
        const monthString = `${pillars.month.heavenlyStem}${pillars.month.earthlyBranch}`;
        const dayString = `${pillars.day.heavenlyStem}${pillars.day.earthlyBranch}`;
        const hourString = `${pillars.hour.heavenlyStem}${pillars.hour.earthlyBranch}`;
        const yearHanja = hanjaOf(pillars.year);
        const monthHanja = hanjaOf(pillars.month);
        const dayHanja = hanjaOf(pillars.day);
        const hourHanja = hanjaOf(pillars.hour);
        return {
          ...fourPillars,
          yearElement: elementOf(pillars.year),
          monthElement: elementOf(pillars.month),
          dayElement: elementOf(pillars.day),
          hourElement: elementOf(pillars.hour),
          yearYinYang: yinYangOf(pillars.year),
          monthYinYang: yinYangOf(pillars.month),
          dayYinYang: yinYangOf(pillars.day),
          hourYinYang: yinYangOf(pillars.hour),
          yearString,
          monthString,
          dayString,
          hourString,
          yearHanja,
          monthHanja,
          dayHanja,
          hourHanja,
          tenGods,
          voidBranches,
          luckPillars,
          toString() {
            return fourPillarsToString(fourPillars);
          },
          toObject() {
            return { year: yearString, month: monthString, day: dayString, hour: hourString };
          },
          toHanjaObject() {
            return {
              year: { korean: yearString, hanja: yearHanja },
              month: { korean: monthString, hanja: monthHanja },
              day: { korean: dayString, hanja: dayHanja },
              hour: { korean: hourString, hanja: hourHanja }
            };
          },
          toHanjaString() {
            return `${yearHanja}\u5E74\u67F1, ${monthHanja}\u6708\u67F1, ${dayHanja}\u65E5\u67F1, ${hourHanja}\u6642\u67F1`;
          }
        };
      }
      function fourPillarsToString(fourPillars) {
        const { year, month, day, hour } = fourPillars;
        (0, validation_1.assertPillar)(year, "year");
        (0, validation_1.assertPillar)(month, "month");
        (0, validation_1.assertPillar)(day, "day");
        (0, validation_1.assertPillar)(hour, "hour");
        return [
          `${year.heavenlyStem}${year.earthlyBranch}\uC5F0\uC8FC`,
          `${month.heavenlyStem}${month.earthlyBranch}\uC6D4\uC8FC`,
          `${day.heavenlyStem}${day.earthlyBranch}\uC77C\uC8FC`,
          `${hour.heavenlyStem}${hour.earthlyBranch}\uC2DC\uC8FC`
        ].join(", ");
      }
    }
  });

  // src/core/saju.js
  var import_manseryeok = __toESM(require_dist(), 1);
  var STEMS = ["\uAC11", "\uC744", "\uBCD1", "\uC815", "\uBB34", "\uAE30", "\uACBD", "\uC2E0", "\uC784", "\uACC4"];
  var BRANCHES = ["\uC790", "\uCD95", "\uC778", "\uBB18", "\uC9C4", "\uC0AC", "\uC624", "\uBBF8", "\uC2E0", "\uC720", "\uC220", "\uD574"];
  var STEM_ELEMENT = ["\uBAA9", "\uBAA9", "\uD654", "\uD654", "\uD1A0", "\uD1A0", "\uAE08", "\uAE08", "\uC218", "\uC218"];
  var BRANCH_ELEMENT = ["\uC218", "\uD1A0", "\uBAA9", "\uBAA9", "\uD1A0", "\uD654", "\uD654", "\uD1A0", "\uAE08", "\uAE08", "\uD1A0", "\uC218"];
  var ELEMENTS = ["\uBAA9", "\uD654", "\uD1A0", "\uAE08", "\uC218"];
  var ELEMENT_LABEL = { \uBAA9: "\uB098\uBB34", \uD654: "\uBD88", \uD1A0: "\uD759", \uAE08: "\uC1E0", \uC218: "\uBB3C" };
  var TEN_GOD_GROUP = {
    \uBE44\uACAC: "\uBE44\uAC81",
    \uAC81\uC7AC: "\uBE44\uAC81",
    \uC2DD\uC2E0: "\uC2DD\uC0C1",
    \uC0C1\uAD00: "\uC2DD\uC0C1",
    \uD3B8\uC7AC: "\uC7AC\uC131",
    \uC815\uC7AC: "\uC7AC\uC131",
    \uD3B8\uAD00: "\uAD00\uC131",
    \uC815\uAD00: "\uAD00\uC131",
    \uD3B8\uC778: "\uC778\uC131",
    \uC815\uC778: "\uC778\uC131",
    \uC77C\uAC04: "\uBE44\uAC81"
  };
  var GOD_GROUPS = ["\uBE44\uAC81", "\uC2DD\uC0C1", "\uC7AC\uC131", "\uAD00\uC131", "\uC778\uC131"];
  var GENERATES = { \uBAA9: "\uD654", \uD654: "\uD1A0", \uD1A0: "\uAE08", \uAE08: "\uC218", \uC218: "\uBAA9" };
  var CONTROLS = { \uBAA9: "\uD1A0", \uD1A0: "\uC218", \uC218: "\uD654", \uD654: "\uAE08", \uAE08: "\uBAA9" };
  var HAP_PAIRS = ["\uC790\uCD95", "\uC778\uD574", "\uBB18\uC220", "\uC9C4\uC720", "\uC0AC\uC2E0", "\uC624\uBBF8"];
  var CHUNG_PAIRS = ["\uC790\uC624", "\uCD95\uBBF8", "\uC778\uC2E0", "\uBB18\uC720", "\uC9C4\uC220", "\uC0AC\uD574"];
  var PA_PAIRS = ["\uC790\uC720", "\uCD95\uC9C4", "\uC778\uD574", "\uBB18\uC624", "\uC0AC\uC2E0", "\uC220\uBBF8"];
  var HAI_PAIRS = ["\uC790\uBBF8", "\uCD95\uC624", "\uC778\uC0AC", "\uBB18\uC9C4", "\uC2E0\uD574", "\uC720\uC220"];
  var HYEONG_GROUPS = [["\uC778", "\uC0AC", "\uC2E0"], ["\uCD95", "\uC220", "\uBBF8"], ["\uC790", "\uBB18"]];
  var SAMHAP_GROUPS = [["\uC2E0", "\uC790", "\uC9C4"], ["\uD574", "\uBB18", "\uBBF8"], ["\uC778", "\uC624", "\uC220"], ["\uC0AC", "\uC720", "\uCD95"]];
  var STEM_HAP = ["\uAC11\uAE30", "\uC744\uACBD", "\uBCD1\uC2E0", "\uC815\uC784", "\uBB34\uACC4"];
  var STEM_CHUNG = ["\uAC11\uACBD", "\uC744\uC2E0", "\uBCD1\uC784", "\uC815\uACC4"];
  var pairKey = (a2, b2) => [a2, b2].sort().join("");
  var PILLAR_LABEL = { hour: "\uC2DC\uC8FC", day: "\uC77C\uC8FC", month: "\uC6D4\uC8FC", year: "\uC5F0\uC8FC" };
  function inPairs(list2, a2, b2) {
    const k2 = pairKey(a2, b2);
    return list2.some((p3) => pairKey(p3[0], p3[1]) === k2);
  }
  function branchRelation(a2, b2) {
    if (!a2 || !b2) return "\uBB34\uAD00";
    if (a2 === b2) {
      if (["\uC9C4", "\uC624", "\uC720", "\uD574"].includes(a2)) return "\uD615";
      return "\uBB34\uAD00";
    }
    if (inPairs(HAP_PAIRS, a2, b2)) return "\uC721\uD569";
    if (SAMHAP_GROUPS.some((g2) => g2.includes(a2) && g2.includes(b2))) return "\uBC18\uD569";
    if (inPairs(CHUNG_PAIRS, a2, b2)) return "\uCDA9";
    if (HYEONG_GROUPS.some((g2) => g2.includes(a2) && g2.includes(b2))) return "\uD615";
    if (inPairs(PA_PAIRS, a2, b2)) return "\uD30C";
    if (inPairs(HAI_PAIRS, a2, b2)) return "\uD574";
    return "\uBB34\uAD00";
  }
  function samhapGroupsIn(branches = []) {
    return SAMHAP_GROUPS.filter((g2) => g2.every((x2) => branches.includes(x2)));
  }
  function branchRelationIn(branches, a2, b2) {
    const rel = branchRelation(a2, b2);
    if (rel !== "\uBC18\uD569") return rel;
    return samhapGroupsIn(branches).some((g2) => g2.includes(a2) && g2.includes(b2)) ? "\uC0BC\uD569" : "\uBC18\uD569";
  }
  function withJosa(word, kind) {
    const ch = Array.from(String(word || "")).pop() || "";
    const code = ch.charCodeAt(0);
    const hasJong = code >= 44032 && code <= 55203 ? (code - 44032) % 28 !== 0 : false;
    const table = { \uC774: ["\uC774", "\uAC00"], \uC744: ["\uC744", "\uB97C"], \uC740: ["\uC740", "\uB294"], \uACFC: ["\uACFC", "\uC640"] };
    const [withJ, withoutJ] = table[kind] || ["", ""];
    return `${word}${hasJong ? withJ : withoutJ}`;
  }
  function elementRelationText(a2, b2) {
    const rel = elementRelation(a2, b2);
    const A2 = ELEMENT_LABEL[a2] || a2 || "";
    const B2 = ELEMENT_LABEL[b2] || b2 || "";
    if (rel.type === "\uBE44") return `${A2}\xB7${B2}, \uAC19\uC740 \uAE30\uC6B4`;
    const from = rel.direction === "mineToTheirs" ? A2 : B2;
    const to = rel.direction === "mineToTheirs" ? B2 : A2;
    return rel.type === "\uC0DD" ? `${withJosa(from, "\uC774")} ${withJosa(to, "\uC744")} \uB0B3\uB294 \uCABD` : `${withJosa(from, "\uC774")} ${withJosa(to, "\uC744")} \uB204\uB974\uB294 \uCABD`;
  }
  function stemRelationText(a2, b2) {
    const st2 = stemRelation(a2, b2);
    if (st2 === "\uD569") return "\uD569";
    if (st2 === "\uCDA9") return "\uCDA9";
    const rel = elementRelation(STEM_ELEMENT[STEMS.indexOf(a2)], STEM_ELEMENT[STEMS.indexOf(b2)]);
    const el2 = elementRelationText(STEM_ELEMENT[STEMS.indexOf(a2)], STEM_ELEMENT[STEMS.indexOf(b2)]);
    const god = tenGod(a2, b2);
    if (rel.type === "\uBE44") return `\uAC19\uC740 \uAE30\uC6B4 \xB7 \uC0C1\uB300\uB294 \uB0B4\uAC8C ${god}`;
    return `${rel.type === "\uC0DD" ? "\uC0C1\uC0DD" : "\uC0C1\uADF9"} \xB7 ${el2} \xB7 \uC0C1\uB300\uB294 \uB0B4\uAC8C ${god}`;
  }
  function stemRelation(a2, b2) {
    if (!a2 || !b2) return "\uBB34\uAD00";
    if (inPairs(STEM_HAP, a2, b2)) return "\uD569";
    if (inPairs(STEM_CHUNG, a2, b2)) return "\uCDA9";
    return "\uBB34\uAD00";
  }
  function elementRelation(a2, b2) {
    if (a2 === b2) return { type: "\uBE44", direction: "same" };
    if (GENERATES[a2] === b2) return { type: "\uC0DD", direction: "mineToTheirs" };
    if (GENERATES[b2] === a2) return { type: "\uC0DD", direction: "theirsToMine" };
    if (CONTROLS[a2] === b2) return { type: "\uADF9", direction: "mineToTheirs" };
    if (CONTROLS[b2] === a2) return { type: "\uADF9", direction: "theirsToMine" };
    return { type: "\uBB34\uAD00", direction: "none" };
  }
  var isYangStem = (stem) => STEMS.indexOf(stem) % 2 === 0;
  function tenGod(myStem, otherStem) {
    if (!myStem || !otherStem) return "\uBE44\uACAC";
    const me2 = STEM_ELEMENT[STEMS.indexOf(myStem)];
    const you = STEM_ELEMENT[STEMS.indexOf(otherStem)];
    const sameYinYang = isYangStem(myStem) === isYangStem(otherStem);
    if (me2 === you) return sameYinYang ? "\uBE44\uACAC" : "\uAC81\uC7AC";
    if (GENERATES[me2] === you) return sameYinYang ? "\uC2DD\uC2E0" : "\uC0C1\uAD00";
    if (CONTROLS[me2] === you) return sameYinYang ? "\uD3B8\uC7AC" : "\uC815\uC7AC";
    if (CONTROLS[you] === me2) return sameYinYang ? "\uD3B8\uAD00" : "\uC815\uAD00";
    return sameYinYang ? "\uD3B8\uC778" : "\uC815\uC778";
  }
  function computeSaju({ birth, time, gender = "F", timeUnknown = false }) {
    const [y2, m2, d2] = birth.split("-").map(Number);
    const hasTime = Boolean(time) && !timeUnknown;
    const [hh, mm] = hasTime ? time.split(":").map(Number) : [12, 0];
    const res = (0, import_manseryeok.calculateFourPillars)({
      year: y2,
      month: m2,
      day: d2,
      hour: hh,
      minute: mm,
      gender: gender === "M" ? "male" : "female",
      // 일 경계는 자정 기준(기본). 진태양시 보정은 쓰지 않아 사용자가 아는 시각 그대로 계산한다.
      dayBoundary: "midnight"
    });
    const o2 = res.toObject();
    const dayStem = o2.day[0];
    const dayBranch = o2.day[1];
    const stems = [o2.year[0], o2.month[0], o2.day[0], hasTime ? o2.hour[0] : null].filter(Boolean);
    const branches = [o2.year[1], o2.month[1], o2.day[1], hasTime ? o2.hour[1] : null].filter(Boolean);
    const elementCount = { \uBAA9: 0, \uD654: 0, \uD1A0: 0, \uAE08: 0, \uC218: 0 };
    stems.forEach((s2) => {
      elementCount[STEM_ELEMENT[STEMS.indexOf(s2)]] += 1;
    });
    branches.forEach((b2) => {
      elementCount[BRANCH_ELEMENT[BRANCHES.indexOf(b2)]] += 1;
    });
    const sorted = [...ELEMENTS].sort((a2, b2) => elementCount[b2] - elementCount[a2]);
    const pillars = { year: o2.year, month: o2.month, day: o2.day, hour: hasTime ? o2.hour : null };
    const tenGods = res.tenGods || null;
    const detail = ["hour", "day", "month", "year"].filter((k2) => pillars[k2]).map((k2) => {
      var _a, _b;
      return {
        key: k2,
        label: PILLAR_LABEL[k2],
        stem: pillars[k2][0],
        branch: pillars[k2][1],
        stemElement: STEM_ELEMENT[STEMS.indexOf(pillars[k2][0])],
        branchElement: BRANCH_ELEMENT[BRANCHES.indexOf(pillars[k2][1])],
        stemGod: k2 === "day" ? null : ((_a = tenGods == null ? void 0 : tenGods[k2]) == null ? void 0 : _a.stem) || null,
        branchGod: ((_b = tenGods == null ? void 0 : tenGods[k2]) == null ? void 0 : _b.branch) || null
      };
    });
    const godCount = { \uBE44\uAC81: 0, \uC2DD\uC0C1: 0, \uC7AC\uC131: 0, \uAD00\uC131: 0, \uC778\uC131: 0 };
    detail.forEach((p3) => {
      if (p3.stemGod && TEN_GOD_GROUP[p3.stemGod]) godCount[TEN_GOD_GROUP[p3.stemGod]] += 1;
      if (p3.branchGod && TEN_GOD_GROUP[p3.branchGod]) godCount[TEN_GOD_GROUP[p3.branchGod]] += 1;
    });
    const godTotal = GOD_GROUPS.reduce((acc, g2) => acc + godCount[g2], 0) || 1;
    const godSorted = [...GOD_GROUPS].sort((a2, b2) => godCount[b2] - godCount[a2]);
    const allBranches = detail.map((p3) => p3.branch);
    const relations = [];
    for (let i2 = 0; i2 < detail.length; i2 += 1) {
      for (let j2 = i2 + 1; j2 < detail.length; j2 += 1) {
        const a2 = detail[i2];
        const b2 = detail[j2];
        const br = branchRelationIn(allBranches, a2.branch, b2.branch);
        if (br !== "\uBB34\uAD00") {
          relations.push({ kind: "\uC9C0\uC9C0", a: a2.label, b: b2.label, type: br });
        }
        const st2 = stemRelation(a2.stem, b2.stem);
        if (st2 !== "\uBB34\uAD00") {
          relations.push({ kind: "\uCC9C\uAC04", a: a2.label, b: b2.label, type: st2 });
        }
      }
    }
    return {
      birth,
      time: hasTime ? time : null,
      timeUnknown: !hasTime,
      gender,
      pillars,
      pillarsDetail: detail,
      dayStem,
      dayBranch,
      dayElement: STEM_ELEMENT[STEMS.indexOf(dayStem)],
      dayBranchElement: BRANCH_ELEMENT[BRANCHES.indexOf(dayBranch)],
      hourBranch: hasTime ? o2.hour[1] : null,
      hourStem: hasTime ? o2.hour[0] : null,
      elementCount,
      dominant: sorted[0],
      lacking: sorted[sorted.length - 1],
      tenGods,
      godCount,
      godTotal,
      godDominant: godSorted[0],
      godLacking: godSorted[godSorted.length - 1],
      relations,
      key: `${o2.year}${o2.month}${o2.day}${hasTime ? o2.hour : ""}`
    };
  }
  var dayCache = /* @__PURE__ */ new Map();
  function computeTodayIljin(date = /* @__PURE__ */ new Date()) {
    const iso = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    if (dayCache.has(iso)) return dayCache.get(iso);
    const [y2, m2, d2] = iso.split("-").map(Number);
    const res = (0, import_manseryeok.calculateFourPillars)({ year: y2, month: m2, day: d2, hour: 12, minute: 0 });
    const o2 = res.toObject();
    const info = {
      date: iso,
      pillar: o2.day,
      stem: o2.day[0],
      branch: o2.day[1],
      stemElement: STEM_ELEMENT[STEMS.indexOf(o2.day[0])],
      branchElement: BRANCH_ELEMENT[BRANCHES.indexOf(o2.day[1])],
      monthPillar: o2.month,
      yearPillar: o2.year,
      index: (STEMS.indexOf(o2.day[0]) - BRANCHES.indexOf(o2.day[1]) + 120) % 10
      // 60갑자 내 순번 보조값
    };
    dayCache.set(iso, info);
    return info;
  }
  function iljinAffinity(saju, iljin) {
    const el2 = elementRelation(iljin.stemElement, saju.dayElement);
    let v3 = el2.type === "\uC0DD" ? 5 : el2.type === "\uBE44" ? 2 : -4;
    const br = branchRelation(iljin.branch, saju.dayBranch);
    v3 += br === "\uC721\uD569" ? 5 : br === "\uC0BC\uD569" ? 5 : br === "\uBC18\uD569" ? 3 : br === "\uCDA9" ? -6 : br === "\uD615" ? -3 : br === "\uD30C" || br === "\uD574" ? -2 : 0;
    return Math.max(-10, Math.min(10, v3));
  }
  function computeFlow(saju, date = /* @__PURE__ */ new Date()) {
    const y2 = date.getFullYear();
    const yearPillar = (0, import_manseryeok.calculateFourPillars)({ year: y2, month: 7, day: 1, hour: 12, minute: 0 }).toObject().year;
    const monthPillar = (0, import_manseryeok.calculateFourPillars)({
      year: y2,
      month: date.getMonth() + 1,
      day: date.getDate(),
      hour: 12,
      minute: 0
    }).toObject().month;
    const piece = (pillar, label) => ({
      label,
      pillar,
      stem: pillar[0],
      branch: pillar[1],
      stemElement: STEM_ELEMENT[STEMS.indexOf(pillar[0])],
      branchElement: BRANCH_ELEMENT[BRANCHES.indexOf(pillar[1])],
      stemGod: tenGod(saju.dayStem, pillar[0]),
      godGroup: TEN_GOD_GROUP[tenGod(saju.dayStem, pillar[0])],
      branchRelation: branchRelation(pillar[1], saju.dayBranch),
      elementRelation: elementRelation(STEM_ELEMENT[STEMS.indexOf(pillar[0])], saju.dayElement)
    });
    return {
      year: piece(yearPillar, `${y2}\uB144 ${yearPillar}\uB144`),
      month: piece(monthPillar, `${date.getMonth() + 1}\uC6D4 ${monthPillar}\uC6D4`)
    };
  }

  // node_modules/@magiof/saju-calendar/dist/index.mjs
  var e = ["hour", "day", "month", "year"];
  function t(e2) {
    return String(e2).padStart(2, "0");
  }
  function n(e2) {
    return "\uC591" === e2 ? "+" : "-";
  }
  function r(e2, t2, r2) {
    let a2 = e2.pillarDetails[t2];
    return "stem" === r2 ? `${a2.stem}(${a2.stemKo})${a2.element.stem}${n(a2.yinYang.stem)}` : `${a2.branch}(${a2.branchKo})${a2.element.branch}${n(a2.yinYang.branch)}`;
  }
  function a(e2, t2) {
    return `${e2} ${t2.join(" | ")}`;
  }
  var o = ["\uBC29\uD569", "\uC0BC\uD569", "\uBC18\uD569", "\uC721\uD569", "\uCDA9", "\uD615", "\uD30C", "\uD574", "\uC6D0\uC9C4", "\uADC0\uBB38"];
  function i(e2) {
    return e2.split(",").map((e3) => e3.trim()).filter(Boolean);
  }
  function l(e2) {
    let t2 = /* @__PURE__ */ new Set();
    for (let n2 of Object.values(e2)) if (n2) for (let e3 of i(n2)) t2.add(e3);
    return Array.from(t2).join(", ");
  }
  var s = "Asia/Seoul";
  var u = [{ start: { year: 1960, month: 5, day: 1, hour: 0, minute: 0 }, end: { year: 1960, month: 9, day: 13, hour: 0, minute: 0 } }, { start: { year: 1987, month: 5, day: 10, hour: 2, minute: 0 }, end: { year: 1987, month: 10, day: 11, hour: 3, minute: 0 } }, { start: { year: 1988, month: 5, day: 8, hour: 2, minute: 0 }, end: { year: 1988, month: 10, day: 9, hour: 3, minute: 0 } }];
  var h = ["\uAC11", "\uC744", "\uBCD1", "\uC815", "\uBB34", "\uAE30", "\uACBD", "\uC2E0", "\uC784", "\uACC4"];
  var m = ["\u7532", "\u4E59", "\u4E19", "\u4E01", "\u620A", "\u5DF1", "\u5E9A", "\u8F9B", "\u58EC", "\u7678"];
  var c = ["\uC790", "\uCD95", "\uC778", "\uBB18", "\uC9C4", "\uC0AC", "\uC624", "\uBBF8", "\uC2E0", "\uC720", "\uC220", "\uD574"];
  var d = ["\u5B50", "\u4E11", "\u5BC5", "\u536F", "\u8FB0", "\u5DF3", "\u5348", "\u672A", "\u7533", "\u9149", "\u620C", "\u4EA5"];
  var y = Object.fromEntries(h.map((e2, t2) => [e2, m[t2]]));
  var f = Object.fromEntries(m.map((e2, t2) => [e2, h[t2]]));
  var g = Object.fromEntries(c.map((e2, t2) => [e2, d[t2]]));
  var b = Object.fromEntries(d.map((e2, t2) => [e2, c[t2]]));
  var p = { \u7532: "\uBAA9", \u4E59: "\uBAA9", \u4E19: "\uD654", \u4E01: "\uD654", \u620A: "\uD1A0", \u5DF1: "\uD1A0", \u5E9A: "\uAE08", \u8F9B: "\uAE08", \u58EC: "\uC218", \u7678: "\uC218" };
  var $ = { \u5B50: "\uC218", \u4E11: "\uD1A0", \u5BC5: "\uBAA9", \u536F: "\uBAA9", \u8FB0: "\uD1A0", \u5DF3: "\uD654", \u5348: "\uD654", \u672A: "\uD1A0", \u7533: "\uAE08", \u9149: "\uAE08", \u620C: "\uD1A0", \u4EA5: "\uC218" };
  var w = { \u7532: "\uC591", \u4E59: "\uC74C", \u4E19: "\uC591", \u4E01: "\uC74C", \u620A: "\uC591", \u5DF1: "\uC74C", \u5E9A: "\uC591", \u8F9B: "\uC74C", \u58EC: "\uC591", \u7678: "\uC74C" };
  var S = { \u5B50: "\uC591", \u4E11: "\uC74C", \u5BC5: "\uC591", \u536F: "\uC74C", \u8FB0: "\uC591", \u5DF3: "\uC74C", \u5348: "\uC591", \u672A: "\uC74C", \u7533: "\uC591", \u9149: "\uC74C", \u620C: "\uC591", \u4EA5: "\uC74C" };
  var T = { \u7532: { \u7532: "\uBE44\uACAC", \u4E59: "\uAC81\uC7AC", \u4E19: "\uC2DD\uC2E0", \u4E01: "\uC0C1\uAD00", \u620A: "\uD3B8\uC7AC", \u5DF1: "\uC815\uC7AC", \u5E9A: "\uD3B8\uAD00", \u8F9B: "\uC815\uAD00", \u58EC: "\uD3B8\uC778", \u7678: "\uC815\uC778" }, \u4E59: { \u7532: "\uAC81\uC7AC", \u4E59: "\uBE44\uACAC", \u4E19: "\uC0C1\uAD00", \u4E01: "\uC2DD\uC2E0", \u620A: "\uC815\uC7AC", \u5DF1: "\uD3B8\uC7AC", \u5E9A: "\uC815\uAD00", \u8F9B: "\uD3B8\uAD00", \u58EC: "\uC815\uC778", \u7678: "\uD3B8\uC778" }, \u4E19: { \u7532: "\uD3B8\uC778", \u4E59: "\uC815\uC778", \u4E19: "\uBE44\uACAC", \u4E01: "\uAC81\uC7AC", \u620A: "\uC2DD\uC2E0", \u5DF1: "\uC0C1\uAD00", \u5E9A: "\uD3B8\uC7AC", \u8F9B: "\uC815\uC7AC", \u58EC: "\uD3B8\uAD00", \u7678: "\uC815\uAD00" }, \u4E01: { \u7532: "\uC815\uC778", \u4E59: "\uD3B8\uC778", \u4E19: "\uAC81\uC7AC", \u4E01: "\uBE44\uACAC", \u620A: "\uC0C1\uAD00", \u5DF1: "\uC2DD\uC2E0", \u5E9A: "\uC815\uC7AC", \u8F9B: "\uD3B8\uC7AC", \u58EC: "\uC815\uAD00", \u7678: "\uD3B8\uAD00" }, \u620A: { \u7532: "\uD3B8\uAD00", \u4E59: "\uC815\uAD00", \u4E19: "\uD3B8\uC778", \u4E01: "\uC815\uC778", \u620A: "\uBE44\uACAC", \u5DF1: "\uAC81\uC7AC", \u5E9A: "\uC2DD\uC2E0", \u8F9B: "\uC0C1\uAD00", \u58EC: "\uD3B8\uC7AC", \u7678: "\uC815\uC7AC" }, \u5DF1: { \u7532: "\uC815\uAD00", \u4E59: "\uD3B8\uAD00", \u4E19: "\uC815\uC778", \u4E01: "\uD3B8\uC778", \u620A: "\uAC81\uC7AC", \u5DF1: "\uBE44\uACAC", \u5E9A: "\uC0C1\uAD00", \u8F9B: "\uC2DD\uC2E0", \u58EC: "\uC815\uC7AC", \u7678: "\uD3B8\uC7AC" }, \u5E9A: { \u7532: "\uD3B8\uC7AC", \u4E59: "\uC815\uC7AC", \u4E19: "\uD3B8\uAD00", \u4E01: "\uC815\uAD00", \u620A: "\uD3B8\uC778", \u5DF1: "\uC815\uC778", \u5E9A: "\uBE44\uACAC", \u8F9B: "\uAC81\uC7AC", \u58EC: "\uC2DD\uC2E0", \u7678: "\uC0C1\uAD00" }, \u8F9B: { \u7532: "\uC815\uC7AC", \u4E59: "\uD3B8\uC7AC", \u4E19: "\uC815\uAD00", \u4E01: "\uD3B8\uAD00", \u620A: "\uC815\uC778", \u5DF1: "\uD3B8\uC778", \u5E9A: "\uAC81\uC7AC", \u8F9B: "\uBE44\uACAC", \u58EC: "\uC0C1\uAD00", \u7678: "\uC2DD\uC2E0" }, \u58EC: { \u7532: "\uC2DD\uC2E0", \u4E59: "\uC0C1\uAD00", \u4E19: "\uD3B8\uC7AC", \u4E01: "\uC815\uC7AC", \u620A: "\uD3B8\uAD00", \u5DF1: "\uC815\uAD00", \u5E9A: "\uD3B8\uC778", \u8F9B: "\uC815\uC778", \u58EC: "\uBE44\uACAC", \u7678: "\uAC81\uC7AC" }, \u7678: { \u7532: "\uC0C1\uAD00", \u4E59: "\uC2DD\uC2E0", \u4E19: "\uC815\uC7AC", \u4E01: "\uD3B8\uC7AC", \u620A: "\uC815\uAD00", \u5DF1: "\uD3B8\uAD00", \u5E9A: "\uC815\uC778", \u8F9B: "\uD3B8\uC778", \u58EC: "\uAC81\uC7AC", \u7678: "\uBE44\uACAC" } };
  var D = { \u5B50: { \uC5EC\uAE30: null, \uC911\uAE30: null, \uC815\uAE30: "\u7678" }, \u4E11: { \uC5EC\uAE30: "\u7678", \uC911\uAE30: "\u8F9B", \uC815\uAE30: "\u5DF1" }, \u5BC5: { \uC5EC\uAE30: "\u620A", \uC911\uAE30: "\u4E19", \uC815\uAE30: "\u7532" }, \u536F: { \uC5EC\uAE30: null, \uC911\uAE30: null, \uC815\uAE30: "\u4E59" }, \u8FB0: { \uC5EC\uAE30: "\u4E59", \uC911\uAE30: "\u7678", \uC815\uAE30: "\u620A" }, \u5DF3: { \uC5EC\uAE30: "\u620A", \uC911\uAE30: "\u5E9A", \uC815\uAE30: "\u4E19" }, \u5348: { \uC5EC\uAE30: null, \uC911\uAE30: "\u5DF1", \uC815\uAE30: "\u4E01" }, \u672A: { \uC5EC\uAE30: "\u4E01", \uC911\uAE30: "\u4E59", \uC815\uAE30: "\u5DF1" }, \u7533: { \uC5EC\uAE30: "\u620A", \uC911\uAE30: "\u58EC", \uC815\uAE30: "\u5E9A" }, \u9149: { \uC5EC\uAE30: null, \uC911\uAE30: null, \uC815\uAE30: "\u8F9B" }, \u620C: { \uC5EC\uAE30: "\u8F9B", \uC911\uAE30: "\u4E01", \uC815\uAE30: "\u620A" }, \u4EA5: { \uC5EC\uAE30: null, \uC911\uAE30: "\u7532", \uC815\uAE30: "\u58EC" } };
  var v = { \u7532: ["\uC7A5\uC0DD", "\uBAA9\uC695", "\uAD00\uB300", "\uAC74\uB85D", "\uC81C\uC655", "\uC1E0", "\uBCD1", "\uC0AC", "\uBB18", "\uC808", "\uD0DC", "\uC591"], \u4E59: ["\uC591", "\uD0DC", "\uC808", "\uBB18", "\uC0AC", "\uBCD1", "\uC1E0", "\uC81C\uC655", "\uAC74\uB85D", "\uAD00\uB300", "\uBAA9\uC695", "\uC7A5\uC0DD"], \u4E19: ["\uD0DC", "\uC591", "\uC7A5\uC0DD", "\uBAA9\uC695", "\uAD00\uB300", "\uAC74\uB85D", "\uC81C\uC655", "\uC1E0", "\uBCD1", "\uC0AC", "\uBB18", "\uC808"], \u4E01: ["\uC808", "\uBB18", "\uC0AC", "\uBCD1", "\uC1E0", "\uC81C\uC655", "\uAC74\uB85D", "\uAD00\uB300", "\uBAA9\uC695", "\uC7A5\uC0DD", "\uC591", "\uD0DC"], \u620A: ["\uD0DC", "\uC591", "\uC7A5\uC0DD", "\uBAA9\uC695", "\uAD00\uB300", "\uAC74\uB85D", "\uC81C\uC655", "\uC1E0", "\uBCD1", "\uC0AC", "\uBB18", "\uC808"], \u5DF1: ["\uC808", "\uBB18", "\uC0AC", "\uBCD1", "\uC1E0", "\uC81C\uC655", "\uAC74\uB85D", "\uAD00\uB300", "\uBAA9\uC695", "\uC7A5\uC0DD", "\uC591", "\uD0DC"], \u5E9A: ["\uC0AC", "\uBCD1", "\uC1E0", "\uC81C\uC655", "\uAC74\uB85D", "\uAD00\uB300", "\uBAA9\uC695", "\uC7A5\uC0DD", "\uC591", "\uD0DC", "\uC808", "\uBB18"], \u8F9B: ["\uC7A5\uC0DD", "\uBAA9\uC695", "\uAD00\uB300", "\uAC74\uB85D", "\uC81C\uC655", "\uC1E0", "\uBCD1", "\uC0AC", "\uBB18", "\uC808", "\uD0DC", "\uC591"], \u58EC: ["\uAC74\uB85D", "\uAD00\uB300", "\uBAA9\uC695", "\uC7A5\uC0DD", "\uC591", "\uD0DC", "\uC808", "\uBB18", "\uC0AC", "\uBCD1", "\uC1E0", "\uC81C\uC655"], \u7678: ["\uAD00\uB300", "\uBAA9\uC695", "\uC7A5\uC0DD", "\uC591", "\uD0DC", "\uC808", "\uBB18", "\uC0AC", "\uBCD1", "\uC1E0", "\uC81C\uC655", "\uAC74\uB85D"] };
  var k = { \u7532: { strong: ["\u5E9A", "\u4E01", "\u7678"], weak: ["\u7678", "\u4E19", "\u5DF1"] }, \u4E59: { strong: ["\u8F9B", "\u4E19", "\u620A"], weak: ["\u7678", "\u4E19", "\u5DF1"] }, \u4E19: { strong: ["\u58EC", "\u5DF1", "\u5E9A"], weak: ["\u7532", "\u5E9A", "\u58EC"] }, \u4E01: { strong: ["\u7678", "\u5E9A", "\u7532"], weak: ["\u7532", "\u5E9A", "\u58EC"] }, \u620A: { strong: ["\u7532", "\u7678", "\u4E19"], weak: ["\u4E19", "\u7678", "\u7532"] }, \u5DF1: { strong: ["\u7532", "\u7678", "\u4E19"], weak: ["\u4E19", "\u7678", "\u7532"] }, \u5E9A: { strong: ["\u4E01", "\u7532", "\u58EC"], weak: ["\u5DF1", "\u4E19", "\u7678"] }, \u8F9B: { strong: ["\u58EC", "\u7532", "\u5DF1"], weak: ["\u620A", "\u58EC", "\u4E19"] }, \u58EC: { strong: ["\u620A", "\u4E19", "\u7532"], weak: ["\u5E9A", "\u4E59", "\u4E01"] }, \u7678: { strong: ["\u620A", "\u4E19", "\u8F9B"], weak: ["\u5E9A", "\u7532", "\u4E01"] } };
  var B = { \uCC9C\uC744\uADC0\uC778: { \u7532\u620A\u5E9A: ["\u4E11", "\u672A"], \u4E59\u5DF1: ["\u5B50", "\u7533"], \u4E19\u4E01: ["\u4EA5", "\u9149"], \u58EC\u7678: ["\u536F", "\u5DF3"], \u8F9B: ["\u5BC5", "\u5348"] }, \uC6D4\uB355\uADC0\uC778: { \u5BC5\u5348\u620C: "\u4E19", \u7533\u5B50\u8FB0: "\u58EC", \u5DF3\u9149\u4E11: "\u5E9A", \u4EA5\u536F\u672A: "\u7532" }, \uCC9C\uB355\uADC0\uC778: { \u6B63\u6708: "\u4E01", \u4E8C\u6708: "\u7533", \u4E09\u6708: "\u58EC", \u56DB\u6708: "\u8F9B", \u4E94\u6708: "\u4EA5", \u516D\u6708: "\u7532", \u4E03\u6708: "\u7678", \u516B\u6708: "\u5BC5", \u4E5D\u6708: "\u4E19", \u5341\u6708: "\u4E59", \u5341\u4E00\u6708: "\u5DF3", \u5341\u4E8C\u6708: "\u5E9A" }, \uC591\uC778: { \u7532: "\u536F", \u4E59: "\u5BC5", \u4E19: "\u5348", \u4E01: "\u5DF3", \u620A: "\u5348", \u5DF1: "\u5DF3", \u5E9A: "\u9149", \u8F9B: "\u7533", \u58EC: "\u5B50", \u7678: "\u4EA5" }, \uAC81\uC0B4: { \u7533\u5B50\u8FB0: "\u5DF3", \u5BC5\u5348\u620C: "\u4EA5", \u5DF3\u9149\u4E11: "\u5BC5", \u4EA5\u536F\u672A: "\u7533" }, \uD654\uAC1C: { \u7533\u5B50\u8FB0: "\u8FB0", \u5BC5\u5348\u620C: "\u620C", \u5DF3\u9149\u4E11: "\u4E11", \u4EA5\u536F\u672A: "\u672A" } };
  var j = { 1: "\u5BC5", 2: "\u536F", 3: "\u8FB0", 4: "\u5DF3", 5: "\u5348", 6: "\u672A", 7: "\u7533", 8: "\u9149", 9: "\u620C", 10: "\u4EA5", 11: "\u5B50", 12: "\u4E11" };
  var M = { 0: 2, 1: 4, 2: 6, 3: 8, 4: 0, 5: 2, 6: 4, 7: 6, 8: 8, 9: 0 };
  var C = ["\uC778\uC6D4(1\uC6D4)", "\uBB18\uC6D4(2\uC6D4)", "\uC9C4\uC6D4(3\uC6D4)", "\uC0AC\uC6D4(4\uC6D4)", "\uC624\uC6D4(5\uC6D4)", "\uBBF8\uC6D4(6\uC6D4)", "\uC2E0\uC6D4(7\uC6D4)", "\uC720\uC6D4(8\uC6D4)", "\uC220\uC6D4(9\uC6D4)", "\uD574\uC6D4(10\uC6D4)", "\uC790\uC6D4(11\uC6D4)", "\uCD95\uC6D4(12\uC6D4)"];
  var E = ["\u6B63\u6708", "\u4E8C\u6708", "\u4E09\u6708", "\u56DB\u6708", "\u4E94\u6708", "\u516D\u6708", "\u4E03\u6708", "\u516B\u6708", "\u4E5D\u6708", "\u5341\u6708", "\u5341\u4E00\u6708", "\u5341\u4E8C\u6708"];
  var x = { \u5BC5: 1, \u536F: 2, \u8FB0: 3, \u5DF3: 4, \u5348: 5, \u672A: 6, \u7533: 7, \u9149: 8, \u620C: 9, \u4EA5: 10, \u5B50: 11, \u4E11: 12 };
  var U = [315, 345, 15, 45, 75, 105, 135, 165, 195, 225, 255, 285];
  var O = { 315: 35.85, 345: 65.5, 15: 95, 45: 125.5, 75: 156, 105: 187, 135: 219, 165: 251, 195: 283, 225: 315, 255: 340, 285: 5 };
  function z(e2, t2) {
    return (e2 % t2 + t2) % t2;
  }
  var A = [19416, 19168, 42352, 21717, 53856, 55632, 91476, 22176, 39632, 21970, 19168, 42422, 42192, 53840, 119381, 46400, 54944, 44450, 38320, 84343, 18800, 42160, 46261, 27216, 27968, 109396, 11104, 38256, 21234, 18800, 25958, 54432, 59984, 28309, 23248, 11104, 100067, 37600, 116951, 51536, 54432, 120998, 46416, 22176, 107956, 9680, 37584, 53938, 43344, 46423, 27808, 46416, 86869, 19872, 42416, 83315, 21168, 43432, 59728, 27296, 44710, 43856, 19296, 43748, 42352, 21088, 62051, 55632, 23383, 22176, 38608, 19925, 19152, 42192, 54484, 53840, 54616, 46400, 46752, 103846, 38320, 18864, 43380, 42160, 45690, 27216, 27968, 44870, 43872, 38256, 19189, 18800, 25776, 29859, 59984, 27480, 21952, 43872, 38613, 37600, 51552, 55636, 54432, 55888, 30034, 22176, 43959, 9680, 37584, 51893, 43344, 46240, 47780, 44368, 21977, 19360, 42416, 86390, 21168, 43312, 31060, 27296, 44368, 23378, 19296, 42726, 42208, 53856, 60005, 54576, 23200, 30371, 38608, 19195, 19152, 42192, 118966, 53840, 54560, 56645, 46496, 22224, 21938, 18864, 42359, 42160, 43600, 111189, 27936, 44448, 84835, 37744, 18936, 18800, 25776, 92326, 59984, 27424, 108228, 43744, 41696, 53987, 51552, 54615, 54432, 55888, 23893, 22176, 42704, 21972, 21200, 43448, 43344, 46240, 46758, 44368, 21920, 43940, 42416, 21168, 45683, 26928, 29495, 27296, 44368, 84821, 19296, 42352, 21732, 53600, 59752, 54560, 55968, 92838, 22224, 19168, 43476, 41680, 53584, 62034, 54560];
  function Y(e2, t2, n2) {
    let r2 = new Date(Date.UTC(e2, t2 - 1, n2));
    return r2.getUTCFullYear() === e2 && r2.getUTCMonth() + 1 === t2 && r2.getUTCDate() === n2;
  }
  var G = { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23", hour12: false };
  var I = /* @__PURE__ */ new Map();
  function N(e2) {
    let t2 = I.get(e2);
    if (t2) return t2;
    let n2 = new Intl.DateTimeFormat("en-CA", { ...G, timeZone: e2 });
    return I.set(e2, n2), n2;
  }
  function P(e2, t2) {
    let n2 = N(t2).formatToParts(e2), r2 = {};
    for (let e3 of n2) "literal" !== e3.type && (r2[e3.type] = parseInt(e3.value, 10));
    if (24 === r2.hour) {
      let e3 = new Date(Date.UTC(r2.year, (r2.month || 1) - 1, r2.day || 1) + 864e5);
      r2.year = e3.getUTCFullYear(), r2.month = e3.getUTCMonth() + 1, r2.day = e3.getUTCDate(), r2.hour = 0;
    }
    return { year: r2.year, month: r2.month, day: r2.day, hour: r2.hour, minute: r2.minute, second: r2.second };
  }
  function K(e2, t2) {
    return P(e2, t2);
  }
  function F(e2, t2) {
    let n2 = P(e2, t2);
    return (Date.UTC(n2.year, (n2.month || 1) - 1, n2.day || 1, n2.hour || 0, n2.minute || 0, n2.second || 0) - e2.getTime()) / 6e4;
  }
  function L(e2) {
    let t2 = 348;
    for (let n2 = 32768; n2 > 8; n2 >>= 1) t2 += A[e2 - 1900] & n2 ? 1 : 0;
    return t2 + _(e2);
  }
  function R(e2) {
    return 15 & A[e2 - 1900];
  }
  function _(e2) {
    return R(e2) ? 65536 & A[e2 - 1900] ? 30 : 29 : 0;
  }
  function X(e2, t2) {
    return A[e2 - 1900] & 65536 >> t2 ? 30 : 29;
  }
  function H(e2, t2, n2, r2) {
    if (e2 < 1900 || e2 > 2099) throw new Error("lunar year must be between 1900 and 2099");
    if (t2 < 1 || t2 > 12) throw new Error("lunar month must be between 1 and 12");
    if (n2 < 1 || n2 > 30) throw new Error("lunar day must be between 1 and 30");
    let a2 = R(e2);
    if (r2 && a2 !== t2) throw new Error(`lunar leap month mismatch: year ${e2} leap month is ${a2 || "none"}`);
    let o2 = r2 ? _(e2) : X(e2, t2);
    if (n2 > o2) throw new Error(`invalid lunar day: ${e2}-${t2}${r2 ? " (leap)" : ""} has at most ${o2} days`);
    let i2 = Date.UTC(1900, 0, 31), l2 = 0;
    for (let t3 = 1900; t3 < e2; t3++) l2 += L(t3);
    let s2 = a2, u2 = false;
    for (let n3 = 1; n3 < t2; n3++) s2 > 0 && n3 === s2 && !u2 ? (l2 += _(e2), u2 = true, n3--) : l2 += X(e2, n3);
    r2 && s2 === t2 && (l2 += X(e2, t2)), l2 += n2 - 1;
    let h2 = new Date(i2 + 864e5 * l2);
    return { year: h2.getUTCFullYear(), month: h2.getUTCMonth() + 1, day: h2.getUTCDate() };
  }
  function q(e2, t2) {
    return e2.year !== t2.year ? e2.year - t2.year : e2.month !== t2.month ? e2.month - t2.month : e2.day !== t2.day ? e2.day - t2.day : e2.hour !== t2.hour ? e2.hour - t2.hour : e2.minute - t2.minute;
  }
  function J(e2, t2, n2, r2, a2) {
    let o2 = (function(e3) {
      return u.some(({ start: t3, end: n3 }) => q(e3, t3) >= 0 && q(e3, n3) < 0);
    })({ year: e2, month: t2, day: n2, hour: r2, minute: a2 }) ? 60 : 0, i2 = 540 + o2, l2 = Date.UTC(e2, t2 - 1, n2, r2, a2) - 60 * i2 * 1e3;
    return new Date(l2);
  }
  function Q(e2) {
    let t2 = ((function(e3) {
      return e3.getTime() / 864e5 + 24405875e-1;
    })(e2) - 2451545) / 36525, n2 = (357.52911 + 35999.05029 * t2 - 1537e-7 * t2 * t2 - 48e-8 * t2 * t2 * t2) * Math.PI / 180;
    return z(280.46646 + 36000.76983 * t2 + 3032e-7 * t2 * t2 + ((1.914602 - 4817e-6 * t2 - 14e-6 * t2 * t2) * Math.sin(n2) + (0.019993 - 101e-6 * t2) * Math.sin(2 * n2) + 289e-6 * Math.sin(3 * n2)) - 569e-5 - 478e-5 * Math.sin((125.04 - 1934.136 * t2) * Math.PI / 180), 360);
  }
  function V(e2) {
    let t2 = e2 % 360;
    return t2 > 180 && (t2 -= 360), t2 < -180 && (t2 += 360), t2;
  }
  var W = /* @__PURE__ */ new Map();
  function ee(e2, t2, n2) {
    let r2 = `${e2}:${t2}`, a2 = W.get(r2);
    if (a2) return new Date(a2.getTime());
    let o2 = Date.UTC(e2, 0, 1), i2 = new Date(o2 + 864e5 * n2);
    for (let e3 = 0; e3 < 15; e3++) {
      let e4 = V(t2 - Q(i2));
      if (Math.abs(e4) < 1e-6) break;
      let n3 = e4 / 360 * 365.2422;
      i2 = new Date(i2.getTime() + 864e5 * n3);
    }
    return W.set(r2, i2), new Date(i2.getTime());
  }
  function te(e2) {
    var _a;
    let t2 = [];
    for (let n2 of U) t2.push(ee(e2, n2, (_a = O[n2]) != null ? _a : 35.85));
    return t2.sort((e3, t3) => e3.getTime() - t3.getTime()), t2;
  }
  var ne = /* @__PURE__ */ new Map();
  function re(e2) {
    let { hour: t2, minute: n2 } = e2, { year: r2, month: a2, day: o2 } = e2, i2 = (function(e3, t3, n3, r3, a3) {
      let o3 = J(e3, t3, n3, r3, a3), i3 = (function(e4) {
        let t4 = ne.get(e4);
        if (t4) return new Date(t4.getTime());
        let n4 = ee(e4, 315, O[315]);
        return ne.set(e4, n4), new Date(n4.getTime());
      })(e3);
      return o3.getTime() < i3.getTime() ? e3 - 1 : e3;
    })(r2, a2, o2, t2, n2), l2 = (function(e3, t3, n3, r3, a3) {
      let o3 = z(Q(J(e3, t3, n3, r3, a3)) - 315, 360);
      return Math.floor(o3 / 30);
    })(r2, a2, o2, t2, n2), s2 = (function(e3) {
      return { heavenlyStem: h[z(e3 - 4, 10)], earthlyBranch: c[z(e3 - 4, 12)] };
    })(i2), u2 = (function(e3, t3) {
      let n3 = z(e3 - 4, 10), r3 = z(M[n3] + t3, 10);
      return { heavenlyStem: h[r3], earthlyBranch: b[j[t3 + 1] || "\u5BC5"] };
    })(i2, l2), m2 = (function(e3, t3, n3) {
      let r3 = Date.UTC(1992, 9, 24), a3 = Date.UTC(e3, t3 - 1, n3), o3 = ((9 + Math.floor((a3 - r3) / 864e5)) % 60 + 60) % 60;
      return { heavenlyStem: h[o3 % 10], earthlyBranch: c[o3 % 12] };
    })(r2, a2, o2), d2 = (function(e3, t3, n3) {
      let r3 = t3;
      23 === t3 && (r3 = 0);
      let a3 = Math.floor((60 * r3 + n3 + 60) / 120) % 12, o3 = (h.indexOf(e3.heavenlyStem) % 5 * 2 + a3) % 10;
      return { heavenlyStem: h[o3], earthlyBranch: c[a3] };
    })(m2, t2, n2);
    return { year: s2, month: u2, day: m2, hour: d2 };
  }
  var ae = { \u7532: ["\u4E11", "\u672A"], \u620A: ["\u4E11", "\u672A"], \u5E9A: ["\u4E11", "\u672A"], \u4E59: ["\u5B50", "\u7533"], \u5DF1: ["\u5B50", "\u7533"], \u4E19: ["\u4EA5", "\u9149"], \u4E01: ["\u4EA5", "\u9149"], \u58EC: ["\u536F", "\u5DF3"], \u7678: ["\u536F", "\u5DF3"], \u8F9B: ["\u5348", "\u5BC5"] };
  var oe = { \u7532: "\u5DF3", \u4E59: "\u5348", \u4E19: "\u7533", \u4E01: "\u9149", \u620A: "\u7533", \u5DF1: "\u9149", \u5E9A: "\u4EA5", \u8F9B: "\u5B50", \u58EC: "\u5BC5", \u7678: "\u536F" };
  var ie = { \u7532: "\u4EA5", \u4E59: "\u5348", \u4E19: "\u5BC5", \u4E01: "\u9149", \u620A: "\u5BC5", \u5DF1: "\u9149", \u5E9A: "\u5DF3", \u8F9B: "\u5B50", \u58EC: "\u7533", \u7678: "\u536F" };
  var le = { \u7532: ["\u5B50", "\u5348"], \u4E59: ["\u5B50", "\u5348"], \u4E19: ["\u536F", "\u9149"], \u4E01: ["\u536F", "\u9149"], \u620A: ["\u8FB0", "\u620C", "\u4E11", "\u672A"], \u5DF1: ["\u8FB0", "\u620C", "\u4E11", "\u672A"], \u5E9A: ["\u5BC5", "\u4EA5"], \u8F9B: ["\u5BC5", "\u4EA5"], \u58EC: ["\u5DF3", "\u7533"], \u7678: ["\u5DF3", "\u7533"] };
  var se = { \u7532: "\u4EA5", \u4E59: "\u620C", \u4E19: "\u7533", \u4E01: "\u672A", \u620A: "\u7533", \u5DF1: "\u672A", \u5E9A: "\u5DF3", \u8F9B: "\u8FB0", \u58EC: "\u5BC5", \u7678: "\u4E11" };
  var ue = { \u5BC5: "\u7533", \u7533: "\u5BC5", \u5DF3: "\u4EA5", \u4EA5: "\u5DF3", \u5B50: "\u5348", \u5348: "\u5B50", \u536F: "\u9149", \u9149: "\u536F", \u8FB0: "\u620C", \u620C: "\u8FB0", \u4E11: "\u672A", \u672A: "\u4E11" };
  var he = { \u5BC5: "\u536F", \u5348: "\u536F", \u620C: "\u536F", \u7533: "\u9149", \u5B50: "\u9149", \u8FB0: "\u9149", \u5DF3: "\u5348", \u9149: "\u5348", \u4E11: "\u5348", \u4EA5: "\u5B50", \u536F: "\u5B50", \u672A: "\u5B50" };
  var me = { \u5BC5: "\u620C", \u5348: "\u620C", \u620C: "\u620C", \u7533: "\u8FB0", \u5B50: "\u8FB0", \u8FB0: "\u8FB0", \u5DF3: "\u4E11", \u9149: "\u4E11", \u4E11: "\u4E11", \u4EA5: "\u672A", \u536F: "\u672A", \u672A: "\u672A" };
  var ce = { \u7532: "\u5348", \u4E59: "\u7533", \u4E19: "\u5BC5", \u4E01: "\u672A", \u620A: "\u8FB0", \u5DF1: "\u8FB0", \u5E9A: "\u620C", \u8F9B: "\u9149", \u58EC: "\u5B50", \u7678: "\u7533" };
  var de = { \u7532: "\u536F", \u4E59: "\u8FB0", \u4E19: "\u5348", \u4E01: "\u672A", \u620A: "\u5348", \u5DF1: "\u672A", \u5E9A: "\u9149", \u8F9B: "\u620C", \u58EC: "\u5B50", \u7678: "\u4E11" };
  var ye = { \u7532: "\u8FB0", \u4E59: "\u5DF3", \u4E19: "\u672A", \u4E01: "\u7533", \u620A: "\u672A", \u5DF1: "\u7533", \u5E9A: "\u620C", \u8F9B: "\u4EA5", \u58EC: "\u4E11", \u7678: "\u5BC5" };
  var fe = { \u4EA5: "\u5BC5", \u5B50: "\u5DF3", \u4E11: "\u7533", \u5BC5: "\u4EA5", \u536F: "\u5B50", \u8FB0: "\u536F", \u5DF3: "\u5348", \u5348: "\u9149", \u672A: "\u620C", \u7533: "\u4E11", \u9149: "\u8FB0", \u620C: "\u672A" };
  var ge = /* @__PURE__ */ new Set(["\u5B50\u536F", "\u536F\u5B50", "\u4E11\u5BC5", "\u5BC5\u4E11", "\u5348\u9149", "\u9149\u5348", "\u672A\u7533", "\u7533\u672A", "\u8FB0\u5DF3", "\u5DF3\u8FB0", "\u620C\u4EA5", "\u4EA5\u620C"]);
  var be = /* @__PURE__ */ new Set(["\u536F", "\u5348", "\u672A", "\u7533"]);
  var pe = /* @__PURE__ */ new Set(["\u8FB0", "\u620C", "\u4E11", "\u672A"]);
  var $e = /* @__PURE__ */ new Set(["\u9149", "\u620C"]);
  var we = /* @__PURE__ */ new Set(["\u5DF3", "\u5348", "\u672A"]);
  var Se = [{ name: "\uCC9C\uC744\uADC0\uC778", tier: "core", match: (e2) => (ae[e2.dayStem] || []).includes(e2.targetBranch) }, { name: "\uBB38\uCC3D\uADC0\uC778", tier: "core", match: (e2) => oe[e2.dayStem] === e2.targetBranch }, { name: "\uD559\uB2F9\uADC0\uC778", tier: "core", match: (e2) => ie[e2.dayStem] === e2.targetBranch }, { name: "\uD0DC\uADF9\uADC0\uC778", tier: "core", match: (e2) => (le[e2.dayStem] || []).includes(e2.targetBranch) }, { name: "\uC554\uB85D", tier: "core", match: (e2) => se[e2.dayStem] === e2.targetBranch }, { name: "\uB3C4\uD654\uC0B4", tier: "core", match: (e2) => he[e2.dayBranch] === e2.targetBranch }, { name: "\uC5ED\uB9C8\uC0B4", tier: "core", match: (e2) => ue[e2.dayBranch] === e2.targetBranch }, { name: "\uD654\uAC1C\uC0B4", tier: "core", match: (e2) => me[e2.dayBranch] === e2.targetBranch }, { name: "\uC591\uC778\uC0B4", tier: "core", match: (e2) => de[e2.dayStem] === e2.targetBranch }, { name: "\uD64D\uC5FC\uC0B4", tier: "secondary", match: (e2) => ce[e2.dayStem] === e2.targetBranch }, { name: "\uD604\uCE68\uC0B4", tier: "secondary", match: (e2) => be.has(e2.targetBranch) }, { name: "\uAE08\uC5EC", tier: "secondary", match: (e2) => ye[e2.dayStem] === e2.targetBranch }, { name: "\uAD34\uAC15", tier: "secondary", match: (e2) => pe.has(e2.targetBranch) }, { name: "\uBC31\uD638", tier: "secondary", match: (e2) => $e.has(e2.targetBranch) }, { name: "\uADC0\uBB38", tier: "secondary", match: (e2) => ge.has(`${e2.dayBranch}${e2.targetBranch}`) }, { name: "\uACE0\uC2E0", tier: "secondary", match: (e2) => fe[e2.dayBranch] === e2.targetBranch }, { name: "\uACFC\uC219", tier: "secondary", match: (e2) => we.has(e2.targetBranch) }];
  function Te(e2) {
    let t2 = [], n2 = [], r2 = [];
    for (let a2 of Se) {
      if (!a2.match(e2)) continue;
      let o2 = "core" === a2.tier ? t2 : "secondary" === a2.tier ? n2 : r2;
      o2.includes(a2.name) || o2.push(a2.name);
    }
    return { core: t2, secondary: n2, hidden: r2, all: [...t2, ...n2, ...r2] };
  }
  function De(e2) {
    return [...e2.core, ...e2.secondary];
  }
  var ve = ["hour", "day", "month", "year"];
  var ke = /* @__PURE__ */ new Set(["\uBE44\uACAC", "\uAC81\uC7AC", "\uC815\uC778", "\uD3B8\uC778"]);
  var Be = /* @__PURE__ */ new Set(["\uC2DD\uC2E0", "\uC0C1\uAD00", "\uC815\uC7AC", "\uD3B8\uC7AC"]);
  var je = /* @__PURE__ */ new Set(["\uC815\uAD00", "\uD3B8\uAD00"]);
  var Me = { \uBAA9: "\uD654", \uD654: "\uD1A0", \uD1A0: "\uAE08", \uAE08: "\uC218", \uC218: "\uBAA9" };
  var Ce = { \uBAA9: "\uD1A0", \uD654: "\uAE08", \uD1A0: "\uC218", \uAE08: "\uBAA9", \uC218: "\uD654" };
  var Ee = /* @__PURE__ */ new Set(["\uC7A5\uC0DD", "\uAC74\uB85D", "\uC81C\uC655", "\uAD00\uB300"]);
  function xe(e2, t2) {
    var _a;
    return ((_a = T[e2]) == null ? void 0 : _a[t2]) || "";
  }
  function Ue(e2) {
    let t2 = D[e2];
    return t2 ? [t2.\uC5EC\uAE30, t2.\uC911\uAE30, t2.\uC815\uAE30].filter((e3) => !!e3) : [];
  }
  function Oe(e2, t2) {
    let n2 = p[e2];
    return Ue(t2).some((t3) => t3 === e2 || p[t3] === n2);
  }
  function ze(e2, t2, n2, r2) {
    let a2 = 0;
    for (let o2 of ve) {
      if ("day" === o2) continue;
      let i2 = n2[o2].branch;
      r2.has(n2[o2].stem) && (a2 += 12), r2.has(i2) && (a2 += 10);
      for (let n3 of Ue(t2[o2].branch)) {
        let t3 = xe(e2, n3);
        r2.has(t3) && (a2 += 4);
      }
    }
    return Math.min(100, a2);
  }
  var Ae = ["\u5BC5", "\u536F", "\u8FB0", "\u5DF3", "\u5348", "\u672A", "\u7533", "\u9149", "\u620C", "\u4EA5", "\u5B50", "\u4E11"];
  var Ye = { \uBAA9: ["\u7532", "\u4E59"], \uD654: ["\u4E19", "\u4E01"], \uD1A0: ["\u620A", "\u5DF1"], \uAE08: ["\u5E9A", "\u8F9B"], \uC218: ["\u58EC", "\u7678"] };
  var Ge = { \uBAA9: "\uD654", \uD654: "\uD1A0", \uD1A0: "\uAE08", \uAE08: "\uC218", \uC218: "\uBAA9" };
  var Ie = { \uBAA9: "\uD1A0", \uD654: "\uAE08", \uD1A0: "\uC218", \uAE08: "\uBAA9", \uC218: "\uD654" };
  function Ne(e2, t2, n2) {
    return { primaryStems: e2, secondaryStems: t2, reason: n2 };
  }
  function Pe(e2, t2) {
    return `${["\u5BC5", "\u536F", "\u8FB0"].includes(e2) ? "\uBD04" : ["\u5DF3", "\u5348", "\u672A"].includes(e2) ? "\uC5EC\uB984" : ["\u7533", "\u9149", "\u620C"].includes(e2) ? "\uAC00\uC744" : "\uACA8\uC6B8"} \uC808\uAE30\uC758 \uD55C\uC11C\xB7\uC870\uC2B5\uC744 \uC870\uC808\uD558\uAE30 \uC704\uD574 ${t2}\uC744(\uB97C) \uC6B0\uC120\uD569\uB2C8\uB2E4.`;
  }
  function Ke(e2, t2) {
    let n2 = p[e2] || "\uBAA9", r2 = {};
    for (let e3 of Ae) r2[e3] = t2[e3] ? t2[e3] : ["\u4EA5", "\u5B50", "\u4E11"].includes(e3) ? Ne("\uD654" === n2 || "\uBAA9" === n2 ? ["\u4E19", "\u7532"] : ["\u4E19", "\u4E01"], "\uC218" === n2 ? ["\u620A"] : ["\u7532"], Pe(e3, "\uD654\uAE30\uC640 \uBAA9\uAE30")) : ["\u5DF3", "\u5348", "\u672A"].includes(e3) ? Ne(["\u58EC", "\u7678"], "\uD654" === n2 ? ["\u5E9A", "\u7532"] : ["\u7532", "\u5E9A"], Pe(e3, "\uC218\uAE30")) : ["\u7533", "\u9149", "\u620C"].includes(e3) ? Ne("\uAE08" === n2 ? ["\u4E01", "\u7532"] : ["\u4E19", "\u7532"], ["\u58EC"], Pe(e3, "\uD654\uAE30\uC640 \uBAA9\uAE30")) : Ne("\uBAA9" === n2 ? ["\u7678", "\u4E19"] : ["\u7532", "\u5E9A"], ["\u7678"], Pe(e3, "\uC870\uC5F4 \uADE0\uD615"));
    return r2;
  }
  var Fe = { \u7532: Ke("\u7532", { \u5B50: Ne(["\u4E19", "\u7678"], ["\u5E9A"], Pe("\u5B50", "\uD654\uAE30\uC640 \uC218\uAE30")), \u4E11: Ne(["\u4E19", "\u7678"], ["\u5E9A"], Pe("\u4E11", "\uD654\uAE30\uC640 \uC218\uAE30")), \u5BC5: Ne(["\u7678", "\u4E19"], ["\u5E9A"], Pe("\u5BC5", "\uC218\uAE30\uC640 \uD654\uAE30")), \u536F: Ne(["\u7678", "\u4E19"], ["\u5E9A"], Pe("\u536F", "\uC218\uAE30\uC640 \uD654\uAE30")), \u8FB0: Ne(["\u7678", "\u5E9A"], ["\u4E19"], Pe("\u8FB0", "\uC218\uAE30\uC640 \uAE08\uAE30")), \u5DF3: Ne(["\u7678", "\u5E9A"], ["\u4E19"], Pe("\u5DF3", "\uC218\uAE30")), \u5348: Ne(["\u7678", "\u5E9A"], ["\u4E19"], Pe("\u5348", "\uC218\uAE30")), \u672A: Ne(["\u7678", "\u5E9A"], ["\u4E19"], Pe("\u672A", "\uC218\uAE30")), \u7533: Ne(["\u4E01", "\u5E9A"], ["\u58EC"], Pe("\u7533", "\uD654\uAE30\uC640 \uAE08\uAE30")), \u9149: Ne(["\u4E01", "\u5E9A"], ["\u58EC"], Pe("\u9149", "\uD654\uAE30\uC640 \uAE08\uAE30")), \u620C: Ne(["\u4E01", "\u5E9A"], ["\u58EC"], Pe("\u620C", "\uD654\uAE30\uC640 \uAE08\uAE30")), \u4EA5: Ne(["\u4E19", "\u7678"], ["\u5E9A"], Pe("\u4EA5", "\uD654\uAE30\uC640 \uC218\uAE30")) }), \u4E59: Ke("\u4E59", { \u5B50: Ne(["\u4E19", "\u7678"], ["\u620A"], Pe("\u5B50", "\uD654\uAE30\uC640 \uC218\uAE30")), \u4E11: Ne(["\u4E19", "\u7678"], ["\u620A"], Pe("\u4E11", "\uD654\uAE30\uC640 \uC218\uAE30")), \u5BC5: Ne(["\u7678", "\u4E19"], ["\u620A"], Pe("\u5BC5", "\uC218\uAE30")), \u536F: Ne(["\u7678", "\u4E19"], ["\u620A"], Pe("\u536F", "\uC218\uAE30")), \u8FB0: Ne(["\u7678", "\u4E19"], ["\u5E9A"], Pe("\u8FB0", "\uC218\uAE30")), \u5DF3: Ne(["\u7678", "\u4E19"], ["\u5E9A"], Pe("\u5DF3", "\uC218\uAE30")), \u5348: Ne(["\u7678", "\u4E19"], ["\u5E9A"], Pe("\u5348", "\uC218\uAE30")), \u672A: Ne(["\u7678", "\u4E19"], ["\u5E9A"], Pe("\u672A", "\uC218\uAE30")), \u7533: Ne(["\u4E19", "\u7678"], ["\u5E9A"], Pe("\u7533", "\uD654\uAE30")), \u9149: Ne(["\u4E19", "\u7678"], ["\u5E9A"], Pe("\u9149", "\uD654\uAE30")), \u620C: Ne(["\u4E19", "\u7678"], ["\u5E9A"], Pe("\u620C", "\uD654\uAE30")), \u4EA5: Ne(["\u4E19", "\u7678"], ["\u620A"], Pe("\u4EA5", "\uD654\uAE30")) }), \u4E19: Ke("\u4E19", { \u5B50: Ne(["\u58EC", "\u7532"], ["\u620A"], Pe("\u5B50", "\uC218\uAE30\uC640 \uBAA9\uAE30")), \u4E11: Ne(["\u58EC", "\u7532"], ["\u620A"], Pe("\u4E11", "\uC218\uAE30\uC640 \uBAA9\uAE30")), \u5BC5: Ne(["\u58EC", "\u5E9A"], ["\u7532"], Pe("\u5BC5", "\uC218\uAE30")), \u536F: Ne(["\u58EC", "\u5E9A"], ["\u7532"], Pe("\u536F", "\uC218\uAE30")), \u8FB0: Ne(["\u58EC", "\u7532"], ["\u5E9A"], Pe("\u8FB0", "\uC218\uAE30")), \u5DF3: Ne(["\u58EC", "\u5E9A"], ["\u7532"], Pe("\u5DF3", "\uC218\uAE30")), \u5348: Ne(["\u58EC", "\u5E9A"], ["\u7532"], Pe("\u5348", "\uC218\uAE30")), \u672A: Ne(["\u58EC", "\u5E9A"], ["\u7532"], Pe("\u672A", "\uC218\uAE30")), \u7533: Ne(["\u58EC", "\u7532"], ["\u5E9A"], Pe("\u7533", "\uC218\uAE30")), \u9149: Ne(["\u58EC", "\u7532"], ["\u5E9A"], Pe("\u9149", "\uC218\uAE30")), \u620C: Ne(["\u58EC", "\u7532"], ["\u5E9A"], Pe("\u620C", "\uC218\uAE30")), \u4EA5: Ne(["\u7532", "\u5E9A"], ["\u58EC"], Pe("\u4EA5", "\uBAA9\uAE30\uC640 \uAE08\uAE30")) }), \u4E01: Ke("\u4E01", { \u5B50: Ne(["\u7532", "\u5E9A"], ["\u4E19"], Pe("\u5B50", "\uBAA9\uAE30\uC640 \uAE08\uAE30")), \u4E11: Ne(["\u7532", "\u5E9A"], ["\u4E19"], Pe("\u4E11", "\uBAA9\uAE30\uC640 \uAE08\uAE30")), \u5BC5: Ne(["\u5E9A", "\u7532"], ["\u7678"], Pe("\u5BC5", "\uAE08\uAE30\uC640 \uBAA9\uAE30")), \u536F: Ne(["\u5E9A", "\u7532"], ["\u7678"], Pe("\u536F", "\uAE08\uAE30\uC640 \uBAA9\uAE30")), \u8FB0: Ne(["\u7532", "\u5E9A"], ["\u7678"], Pe("\u8FB0", "\uBAA9\uAE30\uC640 \uAE08\uAE30")), \u5DF3: Ne(["\u58EC", "\u5E9A"], ["\u7678"], Pe("\u5DF3", "\uC218\uAE30")), \u5348: Ne(["\u58EC", "\u5E9A"], ["\u7678"], Pe("\u5348", "\uC218\uAE30")), \u672A: Ne(["\u58EC", "\u7532"], ["\u5E9A"], Pe("\u672A", "\uC218\uAE30\uC640 \uBAA9\uAE30")), \u7533: Ne(["\u7532", "\u5E9A"], ["\u58EC"], Pe("\u7533", "\uBAA9\uAE30\uC640 \uAE08\uAE30")), \u9149: Ne(["\u7532", "\u4E19"], ["\u58EC"], Pe("\u9149", "\uBAA9\uAE30\uC640 \uD654\uAE30")), \u620C: Ne(["\u7532", "\u5E9A"], ["\u4E19"], Pe("\u620C", "\uBAA9\uAE30\uC640 \uAE08\uAE30")), \u4EA5: Ne(["\u7532", "\u5E9A"], ["\u4E19"], Pe("\u4EA5", "\uBAA9\uAE30\uC640 \uAE08\uAE30")) }), \u620A: Ke("\u620A", { \u5B50: Ne(["\u4E19", "\u7532"], ["\u7678"], Pe("\u5B50", "\uD654\uAE30\uC640 \uBAA9\uAE30")), \u4E11: Ne(["\u4E19", "\u7532"], ["\u7678"], Pe("\u4E11", "\uD654\uAE30\uC640 \uBAA9\uAE30")), \u5BC5: Ne(["\u4E19", "\u7532"], ["\u7678"], Pe("\u5BC5", "\uD654\uAE30")), \u536F: Ne(["\u4E19", "\u7532"], ["\u7678"], Pe("\u536F", "\uD654\uAE30")), \u8FB0: Ne(["\u7532", "\u4E19"], ["\u7678"], Pe("\u8FB0", "\uBAA9\uAE30")), \u5DF3: Ne(["\u7678", "\u4E19"], ["\u7532"], Pe("\u5DF3", "\uC218\uAE30")), \u5348: Ne(["\u7678", "\u4E19"], ["\u7532"], Pe("\u5348", "\uC218\uAE30")), \u672A: Ne(["\u7678", "\u4E19"], ["\u7532"], Pe("\u672A", "\uC218\uAE30")), \u7533: Ne(["\u4E19", "\u7678"], ["\u7532"], Pe("\u7533", "\uD654\uAE30")), \u9149: Ne(["\u4E19", "\u7678"], ["\u7532"], Pe("\u9149", "\uD654\uAE30")), \u620C: Ne(["\u7532", "\u4E19"], ["\u7678"], Pe("\u620C", "\uBAA9\uAE30")), \u4EA5: Ne(["\u4E19", "\u7532"], ["\u7678"], Pe("\u4EA5", "\uD654\uAE30")) }), \u5DF1: Ke("\u5DF1", { \u5B50: Ne(["\u4E19", "\u7532"], ["\u7678"], Pe("\u5B50", "\uD654\uAE30")), \u4E11: Ne(["\u4E19", "\u7532"], ["\u7678"], Pe("\u4E11", "\uD654\uAE30")), \u5BC5: Ne(["\u4E19", "\u7678"], ["\u7532"], Pe("\u5BC5", "\uD654\uAE30")), \u536F: Ne(["\u4E19", "\u7678"], ["\u7532"], Pe("\u536F", "\uD654\uAE30")), \u8FB0: Ne(["\u4E19", "\u7678"], ["\u7532"], Pe("\u8FB0", "\uD654\uAE30")), \u5DF3: Ne(["\u7678", "\u4E19"], ["\u7532"], Pe("\u5DF3", "\uC218\uAE30")), \u5348: Ne(["\u7678", "\u4E19"], ["\u7532"], Pe("\u5348", "\uC218\uAE30")), \u672A: Ne(["\u7678", "\u4E19"], ["\u7532"], Pe("\u672A", "\uC218\uAE30")), \u7533: Ne(["\u4E19", "\u7678"], ["\u7532"], Pe("\u7533", "\uD654\uAE30")), \u9149: Ne(["\u4E19", "\u7678"], ["\u7532"], Pe("\u9149", "\uD654\uAE30")), \u620C: Ne(["\u4E19", "\u7532"], ["\u7678"], Pe("\u620C", "\uD654\uAE30")), \u4EA5: Ne(["\u4E19", "\u7532"], ["\u7678"], Pe("\u4EA5", "\uD654\uAE30")) }), \u5E9A: Ke("\u5E9A", { \u5B50: Ne(["\u4E01", "\u7532"], ["\u4E19"], Pe("\u5B50", "\uD654\uAE30\uC640 \uBAA9\uAE30")), \u4E11: Ne(["\u4E01", "\u7532"], ["\u4E19"], Pe("\u4E11", "\uD654\uAE30\uC640 \uBAA9\uAE30")), \u5BC5: Ne(["\u4E19", "\u58EC"], ["\u7532"], Pe("\u5BC5", "\uD654\uAE30\uC640 \uC218\uAE30")), \u536F: Ne(["\u4E01", "\u7532"], ["\u58EC"], Pe("\u536F", "\uD654\uAE30")), \u8FB0: Ne(["\u7532", "\u58EC"], ["\u4E01"], Pe("\u8FB0", "\uBAA9\uAE30\uC640 \uC218\uAE30")), \u5DF3: Ne(["\u58EC", "\u620A"], ["\u4E01"], Pe("\u5DF3", "\uC218\uAE30")), \u5348: Ne(["\u58EC", "\u7678"], ["\u4E01"], Pe("\u5348", "\uC218\uAE30")), \u672A: Ne(["\u58EC", "\u7678"], ["\u4E01"], Pe("\u672A", "\uC218\uAE30")), \u7533: Ne(["\u4E01", "\u7532"], ["\u58EC"], Pe("\u7533", "\uD654\uAE30")), \u9149: Ne(["\u4E01", "\u7532"], ["\u58EC"], Pe("\u9149", "\uD654\uAE30")), \u620C: Ne(["\u7532", "\u58EC"], ["\u4E01"], Pe("\u620C", "\uBAA9\uAE30")), \u4EA5: Ne(["\u4E01", "\u7532"], ["\u4E19"], Pe("\u4EA5", "\uD654\uAE30")) }), \u8F9B: Ke("\u8F9B", { \u5B50: Ne(["\u4E19", "\u58EC"], ["\u7532"], Pe("\u5B50", "\uD654\uAE30\uC640 \uC218\uAE30")), \u4E11: Ne(["\u4E19", "\u58EC"], ["\u7532"], Pe("\u4E11", "\uD654\uAE30\uC640 \uC218\uAE30")), \u5BC5: Ne(["\u58EC", "\u7532"], ["\u4E19"], Pe("\u5BC5", "\uC218\uAE30")), \u536F: Ne(["\u58EC", "\u7532"], ["\u4E19"], Pe("\u536F", "\uC218\uAE30")), \u8FB0: Ne(["\u58EC", "\u7532"], ["\u4E19"], Pe("\u8FB0", "\uC218\uAE30")), \u5DF3: Ne(["\u58EC", "\u7678"], ["\u7532"], Pe("\u5DF3", "\uC218\uAE30")), \u5348: Ne(["\u58EC", "\u7678"], ["\u7532"], Pe("\u5348", "\uC218\uAE30")), \u672A: Ne(["\u58EC", "\u7678"], ["\u7532"], Pe("\u672A", "\uC218\uAE30")), \u7533: Ne(["\u58EC", "\u7532"], ["\u4E19"], Pe("\u7533", "\uC218\uAE30")), \u9149: Ne(["\u58EC", "\u7532"], ["\u4E19"], Pe("\u9149", "\uC218\uAE30")), \u620C: Ne(["\u58EC", "\u7532"], ["\u4E19"], Pe("\u620C", "\uC218\uAE30")), \u4EA5: Ne(["\u4E19", "\u58EC"], ["\u7532"], Pe("\u4EA5", "\uD654\uAE30")) }), \u58EC: Ke("\u58EC", { \u5B50: Ne(["\u620A", "\u4E19"], ["\u7532"], Pe("\u5B50", "\uD1A0\uAE30\uC640 \uD654\uAE30")), \u4E11: Ne(["\u4E19", "\u7532"], ["\u620A"], Pe("\u4E11", "\uD654\uAE30")), \u5BC5: Ne(["\u5E9A", "\u4E19"], ["\u7532"], Pe("\u5BC5", "\uAE08\uAE30")), \u536F: Ne(["\u5E9A", "\u620A"], ["\u4E19"], Pe("\u536F", "\uAE08\uAE30")), \u8FB0: Ne(["\u7532", "\u5E9A"], ["\u4E19"], Pe("\u8FB0", "\uBAA9\uAE30")), \u5DF3: Ne(["\u5E9A", "\u8F9B"], ["\u7678"], Pe("\u5DF3", "\uAE08\uAE30")), \u5348: Ne(["\u5E9A", "\u7678"], ["\u8F9B"], Pe("\u5348", "\uAE08\uAE30")), \u672A: Ne(["\u8F9B", "\u7532"], ["\u5E9A"], Pe("\u672A", "\uAE08\uAE30")), \u7533: Ne(["\u620A", "\u4E01"], ["\u7532"], Pe("\u7533", "\uD1A0\uAE30")), \u9149: Ne(["\u7532", "\u620A"], ["\u4E19"], Pe("\u9149", "\uBAA9\uAE30")), \u620C: Ne(["\u7532", "\u4E19"], ["\u620A"], Pe("\u620C", "\uBAA9\uAE30")), \u4EA5: Ne(["\u620A", "\u4E19"], ["\u7532"], Pe("\u4EA5", "\uD1A0\uAE30")) }), \u7678: Ke("\u7678", { \u5B50: Ne(["\u4E19", "\u620A"], ["\u7532"], Pe("\u5B50", "\uD654\uAE30")), \u4E11: Ne(["\u4E19", "\u7532"], ["\u620A"], Pe("\u4E11", "\uD654\uAE30")), \u5BC5: Ne(["\u8F9B", "\u4E19"], ["\u7532"], Pe("\u5BC5", "\uAE08\uAE30")), \u536F: Ne(["\u5E9A", "\u8F9B"], ["\u4E19"], Pe("\u536F", "\uAE08\uAE30")), \u8FB0: Ne(["\u4E19", "\u7532"], ["\u5E9A"], Pe("\u8FB0", "\uD654\uAE30")), \u5DF3: Ne(["\u8F9B", "\u5E9A"], ["\u7678"], Pe("\u5DF3", "\uAE08\uAE30")), \u5348: Ne(["\u5E9A", "\u8F9B"], ["\u7678"], Pe("\u5348", "\uAE08\uAE30")), \u672A: Ne(["\u5E9A", "\u8F9B"], ["\u7678"], Pe("\u672A", "\uAE08\uAE30")), \u7533: Ne(["\u4E01", "\u7532"], ["\u5E9A"], Pe("\u7533", "\uD654\uAE30")), \u9149: Ne(["\u4E19", "\u4E01"], ["\u7532"], Pe("\u9149", "\uD654\uAE30")), \u620C: Ne(["\u7532", "\u4E19"], ["\u5E9A"], Pe("\u620C", "\uBAA9\uAE30")), \u4EA5: Ne(["\u620A", "\u4E19"], ["\u7532"], Pe("\u4EA5", "\uD1A0\uAE30")) }) };
  function Le(e2, t2) {
    let n2 = Ye[e2] || [], r2 = t2.filter((t3) => p[t3] === e2);
    return r2.length ? r2 : n2;
  }
  function Re(e2, t2, n2, r2) {
    return { element: e2, stems: t2, reason: n2, priority: r2, source: "\uAD81\uD1B5\uBCF4\uAC10" };
  }
  function _e(e2) {
    var _a;
    let t2 = (_a = Fe[e2.dayStem]) == null ? void 0 : _a[e2.monthBranch];
    if (!t2) return null;
    let n2 = p[t2.primaryStems[0]] || "\uBAA9", r2 = Le(n2, e2.baseYongsin), a2 = r2.length ? r2 : t2.primaryStems.filter((e3) => p[e3] === n2);
    return Re(n2, a2.length ? a2 : Le(n2, e2.baseYongsin), t2.reason, "primary");
  }
  function Xe(e2) {
    var _a, _b;
    let t2 = p[e2.dayStem], n2 = ((_a = Object.entries(Ge).find(([, e3]) => e3 === t2)) == null ? void 0 : _a[0]) || t2, r2 = Ge[t2] || t2, a2 = Ie[t2] || t2, o2 = n2, i2 = "\uC57D\uD55C \uC77C\uAC04\uC744 \uC0DD\uC870\uD558\uB294 \uC624\uD589\uC73C\uB85C \uBCF4\uC644\uD569\uB2C8\uB2E4.";
    if ("strong" === e2.dayStrengthDetail.jonggyeokCandidate) o2 = e2.dayStrengthDetail.drainPressure <= e2.dayStrengthDetail.controlPressure ? r2 : a2, i2 = "\uC885\uAC15 \uD6C4\uBCF4 \uBA85\uC2DD\uC73C\uB85C \uC124\uAE30\xB7\uADF9\uC81C \uC624\uD589\uC744 \uC6B0\uC120\uD569\uB2C8\uB2E4.";
    else if ("strong" === e2.dayStrength) o2 = (e2.fiveElements[r2] || 0) <= (e2.fiveElements[a2] || 0) ? r2 : a2, i2 = "\uAC15\uD55C \uC77C\uAC04\uC758 \uAE30\uC6B4\uC744 \uC2DD\uC0C1\xB7\uC7AC\uC131 \uB610\uB294 \uAD00\uC131\uC73C\uB85C \uC870\uC808\uD569\uB2C8\uB2E4.";
    else if ("weak" === e2.dayStrength || !e2.dayStrengthDetail.deukryeong && !e2.dayStrengthDetail.deukji) (e2.fiveElements[n2] || 0) <= (e2.fiveElements[t2] || 0) ? (o2 = n2, i2 = "\uB4DD\uB839\xB7\uB4DD\uC9C0\uAC00 \uBD80\uC871\uD574 \uC778\uC131\xB7\uBE44\uAC81 \uC0DD\uC870 \uC624\uD589\uC744 \uBCF4\uC644\uD569\uB2C8\uB2E4.") : (o2 = t2, i2 = "\uD1B5\uADFC\uC740 \uC788\uC73C\uB098 \uC138\uB825\uC774 \uC57D\uD574 \uBE44\uAC81 \uC624\uD589\uC744 \uBCF4\uC644\uD569\uB2C8\uB2E4.");
    else if ("neutral" === e2.dayStrength) {
      let r3 = (_b = Object.entries(e2.fiveElements).sort((e3, t3) => e3[1] - t3[1])[0]) == null ? void 0 : _b[0];
      o2 = r3 && r3 !== t2 ? r3 : n2, i2 = "\uC911\uD654\uAD8C \uBA85\uC2DD\uC5D0\uC11C \uBD80\uC871\uD558\uAC70\uB098 \uBCD1\uC774 \uB418\uB294 \uC624\uD589\uC744 \uBCF4\uC644\uD569\uB2C8\uB2E4.";
    }
    return Re(o2, Le(o2, e2.baseYongsin), i2, "primary");
  }
  var He = ["hour", "day", "month", "year"];
  function Ze(e2, t2) {
    var _a, _b, _c, _d, _e2, _f;
    let n2 = y[e2] || e2, r2 = g[t2] || t2;
    return { stem: n2, branch: r2, stemKo: e2, branchKo: t2, stemIdx: m.indexOf(n2), branchIdx: d.indexOf(r2), element: { stem: p[n2], branch: $[r2] }, yinYang: { stem: w[n2], branch: S[r2] }, hiddenStems: { \uC5EC\uAE30: ((_a = D[r2]) == null ? void 0 : _a.\uC5EC\uAE30) || null, \uC911\uAE30: ((_b = D[r2]) == null ? void 0 : _b.\uC911\uAE30) || null, \uC815\uAE30: ((_c = D[r2]) == null ? void 0 : _c.\uC815\uAE30) || null }, hiddenStemsKo: { \uC5EC\uAE30: f[((_d = D[r2]) == null ? void 0 : _d.\uC5EC\uAE30) || ""] || null, \uC911\uAE30: f[((_e2 = D[r2]) == null ? void 0 : _e2.\uC911\uAE30) || ""] || null, \uC815\uAE30: f[((_f = D[r2]) == null ? void 0 : _f.\uC815\uAE30) || ""] || null } };
  }
  function qe(e2, t2) {
    var _a;
    return ((_a = T[e2]) == null ? void 0 : _a[t2]) || "";
  }
  function Je(e2) {
    let t2 = {};
    for (let n2 of He) t2[n2] = e2(n2);
    return t2;
  }
  var Qe = ["\uC7A5\uC0DD", "\uBAA9\uC695", "\uAD00\uB300", "\uAC74\uB85D", "\uC81C\uC655", "\uC1E0", "\uBCD1", "\uC0AC", "\uBB18", "\uC808", "\uD0DC", "\uC591"];
  var Ve = { \u7532: "\u4EA5", \u4E59: "\u5348", \u4E19: "\u5BC5", \u4E01: "\u9149", \u620A: "\u5BC5", \u5DF1: "\u9149", \u5E9A: "\u5DF3", \u8F9B: "\u5B50", \u58EC: "\u7533", \u7678: "\u536F" };
  function We(e2, t2, n2 = "bong") {
    var _a;
    let r2 = d.indexOf(t2);
    if (r2 < 0) return "";
    if ("bong" === n2) {
      let t3 = d.indexOf(Ve[e2]);
      if (t3 < 0) return "";
      let n3 = z("\uC591" === w[e2] ? r2 - t3 : t3 - r2, 12);
      return Qe[n3] || "";
    }
    return ((_a = v[e2]) == null ? void 0 : _a[r2]) || "";
  }
  var et = ["\uD654\uAC1C\uC0B4", "\uAC81\uC0B4", "\uC7AC\uC0B4", "\uCC9C\uC0B4", "\uC9C0\uC0B4", "\uB144\uC0B4", "\uC6D4\uC0B4", "\uB9DD\uC2E0\uC0B4", "\uC7A5\uC131\uC0B4", "\uBC18\uC548\uC0B4", "\uC5ED\uB9C8\uC0B4", "\uC721\uD574\uC0B4"];
  var tt = [{ branches: ["\u7533", "\u5B50", "\u8FB0"], start: "\u8FB0" }, { branches: ["\u5BC5", "\u5348", "\u620C"], start: "\u620C" }, { branches: ["\u4EA5", "\u536F", "\u672A"], start: "\u672A" }, { branches: ["\u5DF3", "\u9149", "\u4E11"], start: "\u4E11" }];
  function nt(e2, t2) {
    let n2 = d.indexOf(t2);
    if (n2 < 0) return "";
    let r2 = tt.find(({ branches: t3 }) => t3.includes(e2));
    if (!r2) return "";
    let a2 = d.indexOf(r2.start);
    return a2 < 0 ? "" : et[z(n2 - a2, 12)] || "";
  }
  function rt(e2, t2, n2) {
    return De(Te({ dayStem: e2, dayBranch: t2, targetBranch: n2, yearBranch: "" }));
  }
  function at(e2, t2, n2) {
    e2[t2] = e2[t2] ? `${e2[t2]}, ${n2}` : n2;
  }
  var ot = [{ key: "\uC721\uD569", suffix: "\uC721\uD569", pairs: [["\u5B50", "\u4E11"], ["\u5BC5", "\u4EA5"], ["\u536F", "\u620C"], ["\u8FB0", "\u9149"], ["\u5DF3", "\u7533"], ["\u5348", "\u672A"]] }, { key: "\uCDA9", suffix: "\uCDA9", pairs: [["\u5B50", "\u5348"], ["\u4E11", "\u672A"], ["\u5BC5", "\u7533"], ["\u536F", "\u9149"], ["\u8FB0", "\u620C"], ["\u5DF3", "\u4EA5"]] }, { key: "\uD615", suffix: "\uD615", pairs: [["\u5B50", "\u536F"], ["\u5BC5", "\u5DF3"], ["\u5DF3", "\u7533"], ["\u7533", "\u5BC5"], ["\u4E11", "\u620C"], ["\u620C", "\u672A"], ["\u672A", "\u4E11"]] }, { key: "\uD30C", suffix: "\uD30C", pairs: [["\u5B50", "\u9149"], ["\u4E11", "\u8FB0"], ["\u5BC5", "\u4EA5"], ["\u536F", "\u5348"], ["\u5DF3", "\u7533"], ["\u672A", "\u620C"]] }, { key: "\uD574", suffix: "\uD574", pairs: [["\u5B50", "\u672A"], ["\u4E11", "\u5348"], ["\u5BC5", "\u5DF3"], ["\u536F", "\u8FB0"], ["\u7533", "\u4EA5"], ["\u9149", "\u620C"]] }, { key: "\uC6D0\uC9C4", suffix: "\uC6D0\uC9C4", pairs: [["\u5B50", "\u672A"], ["\u4E11", "\u5348"], ["\u5BC5", "\u9149"], ["\u536F", "\u7533"], ["\u8FB0", "\u4EA5"], ["\u5DF3", "\u620C"]] }, { key: "\uADC0\uBB38", suffix: "\uADC0\uBB38", pairs: [["\u5B50", "\u536F"], ["\u4E11", "\u5BC5"], ["\u5348", "\u9149"], ["\u672A", "\u7533"], ["\u8FB0", "\u5DF3"], ["\u620C", "\u4EA5"]] }];
  var it = [{ branches: ["\u7533", "\u5B50", "\u8FB0"], element: "\uC218\uAD6D" }, { branches: ["\u5BC5", "\u5348", "\u620C"], element: "\uD654\uAD6D" }, { branches: ["\u5DF3", "\u9149", "\u4E11"], element: "\uAE08\uAD6D" }, { branches: ["\u4EA5", "\u536F", "\u672A"], element: "\uBAA9\uAD6D" }];
  var lt = [{ branches: ["\u5BC5", "\u536F", "\u8FB0"], name: "\uB3D9\uBC29\uBAA9\uAD6D" }, { branches: ["\u5DF3", "\u5348", "\u672A"], name: "\uB0A8\uBC29\uD654\uAD6D" }, { branches: ["\u7533", "\u9149", "\u620C"], name: "\uC11C\uBC29\uAE08\uAD6D" }, { branches: ["\u4EA5", "\u5B50", "\u4E11"], name: "\uBD81\uBC29\uC218\uAD6D" }];
  function st(e2, t2, n2) {
    return e2 === n2[0] && t2 === n2[1] || e2 === n2[1] && t2 === n2[0];
  }
  function ut(i2) {
    let u2 = (function(e2) {
      var _a, _b, _c, _d, _e2, _f, _g;
      let t2 = void 0 === e2.now ? void 0 : new Date(e2.now);
      return { year: e2.year, month: e2.month, day: e2.day, hour: (_a = e2.hour) != null ? _a : 12, minute: (_b = e2.minute) != null ? _b : 0, gender: (_c = e2.gender) != null ? _c : "\uC5EC", calendar: (_d = e2.calendar) != null ? _d : "solar", leap: (_e2 = e2.leap) != null ? _e2 : false, timezone: (_f = e2.timezone) != null ? _f : s, longitude: e2.longitude, applyLocalMeanTime: (_g = e2.applyLocalMeanTime) != null ? _g : false, now: t2 };
    })(i2);
    !(function(e2) {
      if ("\uB0A8" !== e2.gender && "\uC5EC" !== e2.gender) throw new Error("gender must be '\uB0A8' or '\uC5EC'");
      if ("solar" !== e2.calendar && "lunar" !== e2.calendar) throw new Error("calendar must be 'solar' or 'lunar'");
      if (!(function(e3) {
        try {
          return N(e3), true;
        } catch {
          return false;
        }
      })(e2.timezone)) throw new Error("timezone must be a valid IANA timezone string");
      if (e2.now && Number.isNaN(e2.now.getTime())) throw new Error("now must be a valid Date");
      if (!Number.isInteger(e2.year) || e2.year < 1900 || e2.year > 2099) throw new Error("year must be an integer between 1900 and 2099");
      if (!Number.isInteger(e2.month) || e2.month < 1 || e2.month > 12) throw new Error("month must be an integer between 1 and 12");
      if (!Number.isInteger(e2.day) || e2.day < 1 || e2.day > 31) throw new Error("day must be an integer between 1 and 31");
      if (!Number.isInteger(e2.hour) || e2.hour < 0 || e2.hour > 23) throw new Error("hour must be an integer between 0 and 23");
      if (!Number.isInteger(e2.minute) || e2.minute < 0 || e2.minute > 59) throw new Error("minute must be an integer between 0 and 59");
      if ("number" == typeof e2.longitude && (Number.isNaN(e2.longitude) || e2.longitude < -180 || e2.longitude > 180)) throw new Error("longitude must be between -180 and 180");
      if ("solar" === e2.calendar && !Y(e2.year, e2.month, e2.day)) throw new Error("invalid solar date");
    })(u2);
    let h2 = (function(e2) {
      let { calendar: t2, leap: n2, timezone: r2, year: a2, month: o2, day: i3, hour: l2, minute: u3, longitude: h3, applyLocalMeanTime: m2 } = e2, c3 = { year: a2, month: o2, day: i3 };
      "lunar" === t2 && (c3 = H(a2, o2, i3, n2));
      let d2 = (function(e3, t3) {
        let n3 = Date.UTC(e3.year, e3.month - 1, e3.day, e3.hour, e3.minute, 0), r3 = new Date(n3);
        for (let e4 = 0; e4 < 5; e4++) {
          let e5 = F(r3, t3), a3 = new Date(n3 - 60 * e5 * 1e3);
          if (Math.abs(a3.getTime() - r3.getTime()) < 1e3) {
            r3 = a3;
            break;
          }
          r3 = a3;
        }
        return r3;
      })({ year: c3.year, month: c3.month, day: c3.day, hour: l2, minute: u3 }, r2), y2 = K(d2, s), f2 = (function(e3, t3) {
        if (e3 === s) return 135;
        let n3 = t3.getUTCFullYear(), r3 = new Date(Date.UTC(n3, 0, 1)), a3 = new Date(Date.UTC(n3, 6, 1)), o3 = F(r3, e3), i4 = F(a3, e3);
        return Math.min(o3, i4) / 4;
      })(r2, d2), g2 = "number" != typeof h3 || Number.isNaN(h3) ? r2 === s ? 126.9784 : f2 : h3, b2 = m2 ? (function(e3, t3, n3) {
        let r3 = 4 * (t3 - n3), a3 = 324e5, o3 = Date.UTC(e3.year, e3.month - 1, e3.day, e3.hour, e3.minute) - a3, i4 = new Date(o3 + 60 * r3 * 1e3 + a3);
        return { year: i4.getUTCFullYear(), month: i4.getUTCMonth() + 1, day: i4.getUTCDate(), hour: i4.getUTCHours(), minute: i4.getUTCMinutes() };
      })({ year: y2.year, month: y2.month, day: y2.day, hour: y2.hour, minute: y2.minute }, g2, f2) : void 0;
      return { solar: c3, kst: { year: y2.year, month: y2.month, day: y2.day, hour: y2.hour, minute: y2.minute }, calculation: b2 ? { year: b2.year, month: b2.month, day: b2.day, hour: b2.hour, minute: b2.minute } : { year: y2.year, month: y2.month, day: y2.day, hour: y2.hour, minute: y2.minute }, localMeanTime: b2 ? { year: b2.year, month: b2.month, day: b2.day, hour: b2.hour, minute: b2.minute, longitude: g2, offsetMinutes: 4 * (g2 - f2), standardLongitude: f2 } : void 0 };
    })({ calendar: u2.calendar, leap: u2.leap, timezone: u2.timezone, longitude: u2.longitude, year: u2.year, month: u2.month, day: u2.day, hour: u2.hour, minute: u2.minute, applyLocalMeanTime: u2.applyLocalMeanTime }), c2 = h2.calculation, w2 = re({ year: c2.year, month: c2.month, day: c2.day, hour: c2.hour, minute: c2.minute }), S2 = u2.now ? new Date(u2.now) : /* @__PURE__ */ new Date(), T2 = (function(e2) {
      let t2 = K(e2 ? new Date(e2) : /* @__PURE__ */ new Date(), s);
      return { year: t2.year, month: t2.month, day: t2.day };
    })(S2), v3 = (function(e2) {
      let { fourPillars: t2, normalizedBirth: n2, normalizedInput: r2, currentDate: a2 } = e2, o2 = a2.year, i3 = Ze(t2.year.heavenlyStem, t2.year.earthlyBranch), l2 = Ze(t2.month.heavenlyStem, t2.month.earthlyBranch), s2 = Ze(t2.day.heavenlyStem, t2.day.earthlyBranch), u3 = Ze(t2.hour.heavenlyStem, t2.hour.earthlyBranch), h3 = { year: i3.stem + i3.branch, month: l2.stem + l2.branch, day: s2.stem + s2.branch, hour: u3.stem + u3.branch }, c3 = { year: i3, month: l2, day: s2, hour: u3 }, y2 = s2.stem, g2 = s2.branch, w3 = (function(e3, t3) {
        let n3 = z(t3 - e3, 12), r3 = z(n3 + 10, 12), a3 = z(n3 + 11, 12);
        return { branches: [d[r3], d[a3]], branchesKo: [b[d[r3]], b[d[a3]]] };
      })(s2.stemIdx, s2.branchIdx), S3 = { year: { stem: qe(y2, i3.stem), branch: qe(y2, i3.hiddenStems.\uC815\uAE30 || "") }, month: { stem: qe(y2, l2.stem), branch: qe(y2, l2.hiddenStems.\uC815\uAE30 || "") }, day: { stem: "(\uC77C\uAC04)", branch: qe(y2, s2.hiddenStems.\uC815\uAE30 || "") }, hour: { stem: qe(y2, u3.stem), branch: qe(y2, u3.hiddenStems.\uC815\uAE30 || "") } }, T3 = { bong: Je((e3) => We(y2, c3[e3].branch, "bong")), geo: Je((e3) => We(y2, c3[e3].branch, "geo")) }, v4 = [u3.branch, s2.branch, l2.branch, i3.branch], j3 = (function(e3) {
        let t3 = [], n3 = [["\u7532", "\u5DF1"], ["\u4E59", "\u5E9A"], ["\u4E19", "\u8F9B"], ["\u4E01", "\u58EC"], ["\u620A", "\u7678"]], r3 = ["\uD1A0", "\uAE08", "\uC218", "\uBAA9", "\uD654"], a3 = [["\u7532", "\u5E9A"], ["\u4E59", "\u8F9B"], ["\u4E19", "\u58EC"], ["\u4E01", "\u7678"], ["\u620A", "\u7532"], ["\u5DF1", "\u4E59"]], o3 = ["hour", "day", "month", "year"];
        for (let i4 = 0; i4 < e3.length; i4++) for (let l3 = i4 + 1; l3 < e3.length; l3++) {
          for (let a4 = 0; a4 < n3.length; a4++) {
            let s3 = n3[a4];
            (e3[i4] === s3[0] && e3[l3] === s3[1] || e3[i4] === s3[1] && e3[l3] === s3[0]) && t3.push({ type: "\uD569", pillars: [o3[i4], o3[l3]], desc: `${e3[i4]}${e3[l3]} \uD569 \u2192 ${r3[a4]}`, stems: [e3[i4], e3[l3]] });
          }
          for (let n4 of a3) (e3[i4] === n4[0] && e3[l3] === n4[1] || e3[i4] === n4[1] && e3[l3] === n4[0]) && t3.push({ type: "\uCDA9", pillars: [o3[i4], o3[l3]], desc: `${e3[i4]}${e3[l3]} \uCDA9`, stems: [e3[i4], e3[l3]] });
        }
        return t3;
      })([u3.stem, s2.stem, l2.stem, i3.stem]), U3 = (function(e3) {
        let t3 = { \uC9C0\uC7A5\uAC04: {}, \uC9C0\uC7A5\uAC04Ko: {}, \uBC29\uD569: {}, \uC0BC\uD569: {}, \uBC18\uD569: {}, \uC721\uD569: {}, \uCDA9: {}, \uD615: {}, \uD30C: {}, \uD574: {}, \uC6D0\uC9C4: {}, \uADC0\uBB38: {} }, n3 = ["hour", "day", "month", "year"];
        for (let r3 = 0; r3 < n3.length; r3++) {
          let a3 = D[e3[r3]];
          if (!a3) continue;
          let o3 = [];
          a3.\uC5EC\uAE30 && o3.push(`\uC5EC\uAE30:${a3.\uC5EC\uAE30}`), a3.\uC911\uAE30 && o3.push(`\uC911\uAE30:${a3.\uC911\uAE30}`), a3.\uC815\uAE30 && o3.push(`\uC815\uAE30:${a3.\uC815\uAE30}`), t3.\uC9C0\uC7A5\uAC04[n3[r3]] = o3.join(" ");
          let i4 = [];
          a3.\uC5EC\uAE30 && i4.push(`\uC5EC\uAE30:${f[a3.\uC5EC\uAE30]}`), a3.\uC911\uAE30 && i4.push(`\uC911\uAE30:${f[a3.\uC911\uAE30]}`), a3.\uC815\uAE30 && i4.push(`\uC815\uAE30:${f[a3.\uC815\uAE30]}`), t3.\uC9C0\uC7A5\uAC04Ko[n3[r3]] = i4.join(" ");
        }
        for (let r3 = 0; r3 < e3.length; r3++) for (let a3 = r3 + 1; a3 < e3.length; a3++) {
          let o3 = e3[r3], i4 = e3[a3], l3 = n3[r3], s3 = n3[a3];
          for (let e4 of ot) for (let n4 of e4.pairs) {
            if (!st(o3, i4, n4)) continue;
            let r4 = `${o3}${i4} ${e4.suffix}`;
            at(t3[e4.key], l3, r4), at(t3[e4.key], s3, r4);
            break;
          }
        }
        for (let r3 of it) {
          let a3 = e3.map((e4, t4) => r3.branches.includes(e4) ? t4 : -1).filter((e4) => e4 >= 0), o3 = new Set(a3.map((t4) => e3[t4])), i4 = r3.branches.filter((e4) => o3.has(e4));
          if (i4.length >= 3) {
            let e4 = `${i4.join("")} \uC0BC\uD569 ${r3.element}`;
            for (let r4 of a3) {
              let a4 = n3[r4];
              a4 && at(t3.\uC0BC\uD569, a4, e4);
            }
          } else if (2 === i4.length) {
            let e4 = `${i4.join("")} \uBC18\uD569 \u2192 ${r3.element}`;
            for (let r4 of a3) {
              let a4 = n3[r4];
              a4 && at(t3.\uBC18\uD569, a4, e4);
            }
          }
        }
        for (let r3 of lt) {
          let a3 = e3.map((e4, t4) => r3.branches.includes(e4) ? t4 : -1).filter((e4) => e4 >= 0), o3 = new Set(a3.map((t4) => e3[t4])), i4 = r3.branches.filter((e4) => o3.has(e4));
          if (i4.length >= 3) {
            let e4 = `${i4.join("")} \uBC29\uD569 ${r3.name}`;
            for (let r4 of a3) {
              let a4 = n3[r4];
              a4 && at(t3.\uBC29\uD569, a4, e4);
            }
          }
        }
        return t3;
      })(v4), O2 = Je((e3) => {
        let t3 = Te({ dayStem: s2.stem, dayBranch: s2.branch, targetBranch: c3[e3].branch, yearBranch: i3.branch });
        return { twelveSal: nt(i3.branch, c3[e3].branch), specialSals: De(t3), sinsalTiers: { core: t3.core, secondary: t3.secondary, hidden: t3.hidden } };
      }), A2 = (function(e3) {
        let t3 = { \uBAA9: 0, \uD654: 0, \uD1A0: 0, \uAE08: 0, \uC218: 0 }, n3 = [e3.year.stem, e3.month.stem, e3.day.stem, e3.hour.stem], r3 = [e3.year.branch, e3.month.branch, e3.day.branch, e3.hour.branch];
        for (let e4 of n3) {
          let n4 = p[e4];
          n4 && t3[n4]++;
        }
        for (let e4 of r3) {
          let n4 = $[e4];
          n4 && t3[n4]++;
        }
        return t3;
      })({ year: { stem: i3.stem, branch: i3.branch }, month: { stem: l2.stem, branch: l2.branch }, day: { stem: s2.stem, branch: s2.branch }, hour: { stem: u3.stem, branch: u3.branch } }), Y2 = (function(e3, t3) {
        let n3 = t3.year - e3.year;
        return t3.month > e3.month || t3.month === e3.month && t3.day >= e3.day || n3--, n3;
      })(n2.solar, a2), G2 = (function(e3) {
        var _a;
        let t3 = m.indexOf(e3.yearStem), n3 = (t3 >= 0 ? t3 : 0) % 2 == 0, r3 = "\uB0A8" === e3.gender, a3 = n3 && r3 || !n3 && !r3, o3 = J(e3.birthCalculation.year, e3.birthCalculation.month, e3.birthCalculation.day, e3.birthCalculation.hour, e3.birthCalculation.minute), i4 = (function(e4, t4) {
          var _a2;
          let n4 = e4.getUTCFullYear(), r4 = [];
          for (let e5 = n4 - 1; e5 <= n4 + 2; e5++) r4.push(...te(e5));
          if (r4.sort((e5, t5) => e5.getTime() - t5.getTime()), t4) {
            for (let t5 of r4) if (t5.getTime() > e4.getTime()) return t5;
          } else for (let t5 = r4.length - 1; t5 >= 0; t5--) if (r4[t5].getTime() <= e4.getTime()) return r4[t5];
          return (_a2 = r4[Math.floor(r4.length / 2)]) != null ? _a2 : new Date(e4);
        })(o3, a3), l3 = Math.abs((i4.getTime() - o3.getTime()) / 864e5), s3 = Math.round(l3 / 3);
        s3 < 1 && (s3 = 1), s3 > 10 && (s3 = 10);
        let u4 = m.indexOf(e3.monthStem), h4 = d.indexOf(e3.monthBranch), c4 = [];
        for (let t4 = 0; t4 < 10; t4++) {
          let n4 = a3 ? t4 + 1 : -(t4 + 1), r4 = z(u4 + n4, 10), o4 = z(h4 + n4, 12), i5 = m[r4], l4 = d[o4], y4 = s3 + 10 * t4, f2 = We(e3.dayStem, l4, "bong");
          c4.push({ age_range: `${y4}`, startAge: y4, endAge: y4 + 9, ganzhi: i5 + l4, stem: i5, branch: l4, stemIdx: r4, branchIdx: o4, startYear: e3.birthSolar.year + y4, stemTenGod: qe(e3.dayStem, i5), branchTenGod: qe(e3.dayStem, ((_a = D[l4]) == null ? void 0 : _a.\uC815\uAE30) || ""), stage12: f2, "12unsung": f2, sal: rt(e3.dayStem, e3.dayBranch, l4) });
        }
        let y3 = null;
        for (let t4 of c4) if (e3.currentAge >= t4.startAge && e3.currentAge <= t4.endAge) {
          y3 = t4;
          break;
        }
        return { startAge: s3, startAgePrecise: Number((l3 / 3).toFixed(4)), list: c4, current: y3, basis: { direction: a3 ? "forward" : "backward", birthUtc: o3.toISOString(), targetTermUtc: i4.toISOString(), diffDays: Number(l3.toFixed(6)) } };
      })({ yearStem: i3.stem, monthStem: l2.stem, monthBranch: l2.branch, gender: r2.gender, birthSolar: n2.solar, birthCalculation: n2.calculation, dayStem: y2, dayBranch: g2, currentAge: Y2 }), I2 = (function(e3, t3, n3 = 10) {
        var _a;
        let r3 = [], a3 = Math.floor(n3 / 2);
        for (let o3 = 0; o3 < n3; o3++) {
          let n4 = e3 - a3 + o3, i4 = z(n4 - 4, 10), l3 = z(n4 - 4, 12), s3 = m[i4], u4 = d[l3];
          r3.push({ year: n4, ganzhi: s3 + u4, stem: s3, branch: u4, tenGodStem: qe(t3, s3), tenGodBranch: qe(t3, ((_a = D[u4]) == null ? void 0 : _a.\uC815\uAE30) || ""), stage12: We(t3, u4, "bong") });
        }
        return r3;
      })(o2, y2), N2 = (function(e3, t3) {
        var _a;
        let n3 = z(e3 - 4, 10), r3 = M[n3], a3 = [];
        for (let e4 = 0; e4 < 12; e4++) {
          let n4 = m[(r3 + e4) % 10], o3 = d[(2 + e4) % 12], i4 = C[e4], l3 = qe(t3, n4), s3 = qe(t3, ((_a = D[o3]) == null ? void 0 : _a.\uC815\uAE30) || ""), u4 = We(t3, o3, "bong");
          a3.push({ month: e4 + 1, monthName: i4, month_name: i4, ganzhi: n4 + o3, stem: n4, branch: o3, stemTenGod: l3, stem_tengod: l3, branchTenGod: s3, branch_tengod: s3, stage12: u4, "12unsung": u4 });
        }
        return a3;
      })(o2, y2), P2 = (function(e3) {
        var _a;
        let t3 = p[e3.dayStem];
        if (!t3) return { strength: "neutral", score: 50, detail: { deukryeong: false, deukji: false, deukse: false, deuksi: false, rootStrength: 0, drainPressure: 0, controlPressure: 0, supportPressure: 0, jonggyeokCandidate: null } };
        let n3 = e3.get12Stage(e3.dayStem, e3.monthBranch), r3 = e3.get12Stage(e3.dayStem, e3.pillarDetails.day.branch), a3 = (function(e4, t4, n4) {
          var _a2;
          let r4 = $[t4], a4 = (_a2 = Object.entries(Me).find(([, t5]) => t5 === e4)) == null ? void 0 : _a2[0];
          return !!(r4 === e4 || a4 && r4 === a4) || Ee.has(n4);
        })(t3, e3.monthBranch, n3), o3 = (function(e4, t4, n4) {
          return !!Oe(e4, t4) || Ee.has(n4);
        })(e3.dayStem, e3.pillarDetails.day.branch, r3), i4 = (function(e4, t4, n4) {
          let r4 = 0;
          for (let e5 of ve) {
            if ("day" === e5) continue;
            let t5 = n4[e5].branch;
            ke.has(n4[e5].stem) && (r4 += 1), ke.has(t5) && (r4 += 1);
          }
          return r4 >= 2;
        })(0, 0, e3.tenGods), l3 = (function(e4, t4, n4) {
          let r4 = n4(e4, t4);
          return !!Oe(e4, t4) || Ee.has(r4);
        })(e3.dayStem, e3.hourBranch, e3.get12Stage), s3 = (function(e4, t4) {
          let n4 = 0;
          for (let r4 of ve) {
            let a4 = t4[r4];
            Oe(e4, a4.branch) && (n4 += "day" === r4 ? 18 : "month" === r4 ? 14 : 10), a4.stem === e4 && (n4 += 8);
          }
          return Math.min(100, n4);
        })(e3.dayStem, e3.pillarDetails), u4 = ze(e3.dayStem, e3.pillarDetails, e3.tenGods, Be), h4 = ze(e3.dayStem, e3.pillarDetails, e3.tenGods, je), m2 = ze(e3.dayStem, e3.pillarDetails, e3.tenGods, ke), c4 = (_a = Object.entries(Me).find(([, e4]) => e4 === t3)) == null ? void 0 : _a[0], d2 = Ce[t3], y3 = 50;
        $[e3.monthBranch] === t3 && (y3 += 20), y3 += 10 * (e3.fiveElements[t3] || 0), c4 && (y3 += 8 * (e3.fiveElements[c4] || 0)), d2 && (y3 -= 8 * (e3.fiveElements[d2] || 0)), ("\uAC74\uB85D" === n3 || "\uC81C\uC655" === n3) && (y3 += 15), ("\uC0AC" === n3 || "\uC808" === n3 || "\uBB18" === n3) && (y3 -= 15), a3 && (y3 += 4), o3 && (y3 += 3), i4 && (y3 += 3), l3 && (y3 += 2), s3 >= 50 && (y3 += 4), u4 >= 55 && (y3 -= 4), h4 >= 55 && (y3 -= 4), m2 >= 55 && (y3 += 4), y3 = Math.max(0, Math.min(100, y3));
        let f2 = "neutral";
        y3 >= 70 ? f2 = "strong" : y3 <= 30 && (f2 = "weak");
        let g3 = null;
        return y3 >= 88 && u4 + h4 < 30 && a3 && i4 && (g3 = "strong"), y3 <= 15 && m2 < 20 && !a3 && !o3 && (g3 = "weak"), { strength: f2, score: y3, detail: { deukryeong: a3, deukji: o3, deukse: i4, deuksi: l3, rootStrength: s3, drainPressure: u4, controlPressure: h4, supportPressure: m2, jonggyeokCandidate: g3 } };
      })({ dayStem: s2.stem, monthBranch: l2.branch, hourBranch: u3.branch, pillarDetails: c3, tenGods: S3, fiveElements: A2, get12Stage: (e3, t3) => We(e3, t3, "bong") }), K2 = { strength: P2.strength, score: P2.score }, F3 = (function(e3, t3, n3) {
        return "strong" === n3 || t3 >= 85 ? "\uC885\uC655\uACA9" : "weak" === n3 || t3 <= 15 ? "\uC885\uC57D\uACA9" : ["\uC815\uAD00", "\uD3B8\uAD00"].includes(e3) ? "\uAD00\uACA9" : ["\uC815\uC7AC", "\uD3B8\uC7AC"].includes(e3) ? "\uC7AC\uACA9" : ["\uC815\uC778", "\uD3B8\uC778"].includes(e3) ? "\uC778\uC218\uACA9" : ["\uC2DD\uC2E0", "\uC0C1\uAD00"].includes(e3) ? "\uC2DD\uC0C1\uACA9" : ["\uBE44\uACAC", "\uAC81\uC7AC"].includes(e3) ? "\uBE44\uAC81\uACA9" : "\uAE30\uD0C0";
      })(S3.month.stem, K2.score, P2.detail.jonggyeokCandidate), L2 = (function(e3, t3, n3) {
        let r3 = k[e3];
        return r3 ? "\uC885\uC655\uACA9" === n3 ? r3.weak : "\uC885\uC57D\uACA9" === n3 ? r3.strong : "strong" === t3 ? r3.weak : r3.strong : [];
      })(y2, K2.strength, F3), R2 = (function(e3) {
        return { johu: _e({ dayStem: e3.dayStem, monthBranch: e3.monthBranch, baseYongsin: e3.baseYongsin }), eokbu: Xe(e3) };
      })({ dayStem: y2, monthBranch: l2.branch, dayStrength: K2.strength, dayStrengthDetail: P2.detail, fiveElements: A2, baseYongsin: L2 }), _2 = (function(e3, t3, n3, r3, a3) {
        let o3, i4 = /* @__PURE__ */ new Set(), l3 = /* @__PURE__ */ new Set(), s3 = [e3, t3, n3, r3], u4 = (e4) => {
          i4.add(e4);
        }, h4 = (e4) => {
          l3.add(e4);
        };
        if (["\u7532", "\u620A", "\u5E9A"].includes(a3) ? o3 = B.\uCC9C\uC744\uADC0\uC778.\u7532\u620A\u5E9A : ["\u4E59", "\u5DF1"].includes(a3) ? o3 = B.\uCC9C\uC744\uADC0\uC778.\u4E59\u5DF1 : ["\u4E19", "\u4E01"].includes(a3) ? o3 = B.\uCC9C\uC744\uADC0\uC778.\u4E19\u4E01 : ["\u58EC", "\u7678"].includes(a3) ? o3 = B.\uCC9C\uC744\uADC0\uC778.\u58EC\u7678 : "\u8F9B" === a3 && (o3 = B.\uCC9C\uC744\uADC0\uC778.\u8F9B), o3) for (let e4 of s3) o3.includes(e4) && u4("\uCC9C\uC744\uADC0\uC778");
        for (let [e4, n4] of Object.entries(B.\uC6D4\uB355\uADC0\uC778)) e4.includes(t3) && n4 === a3 && h4("\uC6D4\uB355\uADC0\uC778");
        let m2 = x[t3];
        if (m2) {
          let e4 = B.\uCC9C\uB355\uADC0\uC778[E[m2 - 1]];
          e4 && e4 === a3 && h4("\uCC9C\uB355\uADC0\uC778");
        }
        for (let t4 of s3) {
          let r4 = Te({ dayStem: a3, dayBranch: n3, targetBranch: t4, yearBranch: e3 });
          for (let e4 of r4.core) u4(e4);
          for (let e4 of r4.secondary) h4(e4);
        }
        for (let [e4, t4] of Object.entries(B.\uD654\uAC1C)) e4.includes(n3) && s3.includes(t4) && u4("\uD654\uAC1C");
        for (let [e4, t4] of Object.entries(B.\uAC81\uC0B4)) e4.includes(n3) && s3.includes(t4) && h4("\uAC81\uC0B4");
        let c4 = { core: [...i4], secondary: [...l3] };
        return { sinsal: { names: [.../* @__PURE__ */ new Set([...c4.core, ...c4.secondary])] }, sinsalDetail: c4 };
      })(i3.branch, l2.branch, s2.branch, u3.branch, s2.stem), X2 = (function(e3) {
        let t3 = "";
        switch (e3.geukguk) {
          case "\uAD00\uACA9":
            t3 += "\uAD00\uACA9\uC73C\uB85C \uBD84\uB958\uB429\uB2C8\uB2E4. \uACF5\uC801 \uCC45\uC784\uACFC \uC6D0\uCE59\uC744 \uC0B4\uB9B4\uC218\uB85D \uC6B4\uC774 \uC5F4\uB9BD\uB2C8\uB2E4.\n";
            break;
          case "\uC7AC\uACA9":
            t3 += "\uC7AC\uACA9 \uAD6C\uC870\uC785\uB2C8\uB2E4. \uD604\uC2E4 \uAC10\uAC01\uACFC \uC790\uC6D0 \uC6B4\uC6A9\uB825\uC774 \uD575\uC2EC \uAC15\uC810\uC785\uB2C8\uB2E4.\n";
            break;
          case "\uC778\uC218\uACA9":
            t3 += "\uC778\uC218\uACA9 \uAD6C\uC870\uC785\uB2C8\uB2E4. \uD559\uC2B5, \uC5F0\uAD6C, \uBB38\uC11C, \uC0C1\uB2F4 \uC601\uC5ED\uC5D0\uC11C \uC7A5\uC810\uC774 \uD07D\uB2C8\uB2E4.\n";
            break;
          case "\uC2DD\uC0C1\uACA9":
            t3 += "\uC2DD\uC0C1\uACA9 \uAD6C\uC870\uC785\uB2C8\uB2E4. \uD45C\uD604\uB825\uACFC \uCC3D\uC758\uC131\uC758 \uBC1C\uD604\uC774 \uC911\uC694\uD569\uB2C8\uB2E4.\n";
            break;
          case "\uBE44\uAC81\uACA9":
            t3 += "\uBE44\uAC81\uACA9 \uAD6C\uC870\uC785\uB2C8\uB2E4. \uCD94\uC9C4\uB825\uC740 \uAC15\uD558\uC9C0\uB9CC \uD611\uC5C5 \uADE0\uD615 \uAD00\uB9AC\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4.\n";
            break;
          case "\uC885\uC655\uACA9":
            t3 += "\uC77C\uAC04\uC774 \uB9E4\uC6B0 \uAC15\uD55C \uC885\uC655\uACA9\uC785\uB2C8\uB2E4. \uAE30\uC6B4\uC758 \uBC29\uCD9C\uACFC \uC808\uC81C\uC758 \uADE0\uD615\uC774 \uD575\uC2EC\uC785\uB2C8\uB2E4.\n";
            break;
          case "\uC885\uC57D\uACA9":
            t3 += "\uC77C\uAC04\uC774 \uC57D\uD55C \uC885\uC57D\uACA9\uC785\uB2C8\uB2E4. \uBCF4\uC644 \uC790\uC6D0 \uD655\uBCF4\uC640 \uD658\uACBD \uC120\uD0DD\uC774 \uC911\uC694\uD569\uB2C8\uB2E4.\n";
            break;
          default:
            t3 += "\uBCF5\uD569 \uAD6C\uC870\uC785\uB2C8\uB2E4. \uD2B9\uC815 \uB2E8\uC77C \uACA9\uAD6D\uBCF4\uB2E4 \uC804\uCCB4 \uADE0\uD615 \uD574\uC11D\uC774 \uC911\uC694\uD569\uB2C8\uB2E4.\n";
        }
        let n3 = Object.keys(e3.fiveElements).reduce((t4, n4) => e3.fiveElements[t4] >= e3.fiveElements[n4] ? t4 : n4);
        return t3 += `
\uAC00\uC7A5 \uAC15\uD55C \uC624\uD589\uC740 ${n3}(${e3.fiveElements[n3]}\uAC1C)\uC774\uBA70, ${{ \uBAA9: "\uC131\uC7A5\xB7\uD655\uC7A5 \uC9C0\uD5A5", \uD654: "\uD45C\uD604\xB7\uCD94\uC9C4 \uC9C0\uD5A5", \uD1A0: "\uC548\uC815\xB7\uC911\uC7AC \uC9C0\uD5A5", \uAE08: "\uC6D0\uCE59\xB7\uACB0\uB2E8 \uC9C0\uD5A5", \uC218: "\uD1B5\uCC30\xB7\uC720\uC5F0 \uC9C0\uD5A5" }[n3]} \uC131\uD5A5\uC774 \uB450\uB4DC\uB7EC\uC9D1\uB2C8\uB2E4.`, e3.sinsal.names.length && (t3 += `
\uC2E0\uC0B4: ${e3.sinsal.names.join(", ")}`), t3;
      })({ geukguk: F3, fiveElements: A2, sinsal: _2.sinsal });
      return { pillars: h3, pillarDetails: c3, dayStem: y2, dayBranch: g2, gongmang: w3, fiveElements: A2, tenGods: S3, stages12: T3, stemRelations: j3, branchRelations: U3, sals: O2, currentAge: Y2, currentYear: o2, daeun: G2, seyun: I2, wolun: N2, advanced: { dayStrength: K2, dayStrengthDetail: P2.detail, geukguk: F3, yongsin: L2, yongsinDetail: R2, sinsal: _2.sinsal, sinsalDetail: _2.sinsalDetail, interpretation: X2 } };
    })({ fourPillars: w2, normalizedBirth: h2, normalizedInput: u2, currentDate: T2 }), j2 = (function(e2) {
      let t2 = K(e2, s), n2 = new Date(e2.getTime() + 31968e6), r2 = new Date(e2.getTime() + 27648e5), a2 = new Date(e2.getTime() + 864e5), o2 = K(n2, s), i3 = K(r2, s), l2 = K(a2, s), u3 = re({ year: t2.year, month: t2.month, day: t2.day, hour: t2.hour, minute: t2.minute }), h3 = re({ year: o2.year, month: o2.month, day: o2.day, hour: o2.hour, minute: o2.minute }), m2 = re({ year: i3.year, month: i3.month, day: i3.day, hour: i3.hour, minute: i3.minute }), c3 = re({ year: l2.year, month: l2.month, day: l2.day, hour: l2.hour, minute: l2.minute });
      return { now: `${t2.year}-${String(t2.month).padStart(2, "0")}-${String(t2.day).padStart(2, "0")} ${String(t2.hour).padStart(2, "0")}:${String(t2.minute).padStart(2, "0")} KST`, codes: { thisYear: `${y[u3.year.heavenlyStem]}${g[u3.year.earthlyBranch]}`, nextYear: `${y[h3.year.heavenlyStem]}${g[h3.year.earthlyBranch]}`, thisMonth: `${y[u3.month.heavenlyStem]}${g[u3.month.earthlyBranch]}`, nextMonth: `${y[m2.month.heavenlyStem]}${g[m2.month.earthlyBranch]}`, today: `${y[u3.day.heavenlyStem]}${g[u3.day.earthlyBranch]}`, tomorrow: `${y[c3.day.heavenlyStem]}${g[c3.day.earthlyBranch]}` } };
    })(S2), U2 = { input: { year: u2.year, month: u2.month, day: u2.day, hour: u2.hour, minute: u2.minute, gender: u2.gender, calendar: u2.calendar, leap: u2.leap, timezone: u2.timezone, applyLocalMeanTime: u2.applyLocalMeanTime }, normalized: h2, solar: { ...h2.solar }, pillars: v3.pillars, pillarDetails: v3.pillarDetails, dayStem: v3.dayStem, dayBranch: v3.dayBranch, gongmang: v3.gongmang, fiveElements: v3.fiveElements, tenGods: v3.tenGods, stages12: v3.stages12, stemRelations: v3.stemRelations, branchRelations: v3.branchRelations, sals: v3.sals, currentAge: v3.currentAge, currentYear: v3.currentYear, daeun: v3.daeun, seyun: v3.seyun, wolun: v3.wolun, advanced: v3.advanced, reference: j2, toCompact: () => (function(i3) {
      let s2 = [], u3 = i3.currentYear, h3 = i3.pillarDetails.day, m2 = e, c3 = "strong" === i3.advanced.dayStrength.strength ? "\uAC15" : "weak" === i3.advanced.dayStrength.strength ? "\uC57D" : "\uC911", d2 = "solar" === i3.input.calendar ? "\uC591\uB825" : "\uC74C\uB825";
      s2.push("## \uAE30\uBCF8"), s2.push(`${i3.input.year}.${t(i3.input.month)}.${t(i3.input.day)} ${t(i3.input.hour)}:${t(i3.input.minute)} ${i3.input.gender} ${d2} ${i3.input.timezone} \uB9CC ${i3.currentAge}\uC138`);
      let y2 = i3.advanced.yongsinDetail.johu, f2 = i3.advanced.yongsinDetail.eokbu, g2 = [`\uC6A9\uC2E0: ${i3.advanced.yongsin.join(", ") || "-"}`, y2 ? `\uC870\uD6C4 ${y2.element}(${y2.stems.join(",")})` : "", f2 ? `\uC5B5\uBD80 ${f2.element}(${f2.stems.join(",")})` : ""].filter(Boolean);
      if (s2.push(`\uC77C\uAC04 ${i3.dayStem}(${h3.stemKo})${h3.element.stem}${n(h3.yinYang.stem)} \uAC15\uC57D: ${c3}(${i3.advanced.dayStrength.score}) \uACA9: ${i3.advanced.geukguk} ${g2.join(" ")}`), i3.normalized.localMeanTime) {
        let e2 = i3.normalized.localMeanTime;
        s2.push(`LMT ${e2.year}-${t(e2.month)}-${t(e2.day)} ${t(e2.hour)}:${t(e2.minute)} (\uACBD\uB3C4 ${e2.longitude.toFixed(3)}\xB0 ${e2.offsetMinutes >= 0 ? "+" : ""}${e2.offsetMinutes.toFixed(1)}\uBD84)`);
      }
      s2.push(`\uC77C\uAC04\uC9C0\uD45C ${(function(e2) {
        let t2 = e2.advanced.dayStrengthDetail;
        return ["\uB4DD\uB839" + (t2.deukryeong ? "O" : "X"), "\uB4DD\uC9C0" + (t2.deukji ? "O" : "X"), "\uB4DD\uC138" + (t2.deukse ? "O" : "X"), "\uB4DD\uC2DC" + (t2.deuksi ? "O" : "X"), `\uD1B5\uADFC${t2.rootStrength}`, `\uC124\uAE30${t2.drainPressure}`, `\uADF9\uC81C${t2.controlPressure}`, `\uBD80\uB825${t2.supportPressure}`, "strong" === t2.jonggyeokCandidate ? "\uC885\uC655\uD6C4\uBCF4" : "weak" === t2.jonggyeokCandidate ? "\uC885\uC57D\uD6C4\uBCF4" : "\uC885\uACA9\uC5C6\uC74C"].join(" ");
      })(i3)}`), s2.push(""), s2.push("## \uC6D0\uAD6D"), s2.push(a("", ["\uC2DC", "\uC77C", "\uC6D4", "\uC5F0"])), s2.push(a("\u5E72", m2.map((e2) => r(i3, e2, "stem")))), s2.push(a("\u652F", m2.map((e2) => r(i3, e2, "branch")))), s2.push(a("\uC7A5\uAC04", m2.map((e2) => (function(e3, t2) {
        let n2 = e3.pillarDetails[t2].hiddenStems, r2 = e3.pillarDetails[t2].hiddenStemsKo;
        return ["\uC5EC\uAE30", "\uC911\uAE30", "\uC815\uAE30"].map((e4) => n2[e4] ? `${n2[e4]}(${r2[e4]})` : "-").join(",");
      })(i3, e2)))), s2.push(a("\u5E72\uC131", m2.map((e2) => i3.tenGods[e2].stem))), s2.push(a("\u652F\uC131", m2.map((e2) => i3.tenGods[e2].branch))), s2.push(a("\uBD0912", m2.map((e2) => i3.stages12.bong[e2]))), s2.push(a("\uAC7012", m2.map((e2) => i3.stages12.geo[e2]))), s2.push(a("12\uC0B4", m2.map((e2) => i3.sals[e2].twelveSal))), s2.push(a("\uC2E0\uC0B4", m2.map((e2) => i3.sals[e2].specialSals.join(",") || "-")));
      let b2 = (function(t2) {
        let n2 = { \uBAA9: 0, \uD654: 0, \uD1A0: 0, \uAE08: 0, \uC218: 0 }, r2 = { \uBAA9: 0, \uD654: 0, \uD1A0: 0, \uAE08: 0, \uC218: 0 };
        for (let a2 of e) {
          let e2 = t2.pillarDetails[a2];
          e2.element.stem && n2[e2.element.stem]++, e2.element.branch && r2[e2.element.branch]++;
        }
        return { stem: n2, branch: r2 };
      })(i3), p3 = (e2) => `\uBAA9${e2.\uBAA9} \uD654${e2.\uD654} \uD1A0${e2.\uD1A0} \uAE08${e2.\uAE08} \uC218${e2.\uC218}`;
      s2.push(""), s2.push("## \uC624\uD589"), s2.push(`\u5E72: ${p3(b2.stem)} | \u652F: ${p3(b2.branch)} | \uACC4: ${p3(i3.fiveElements)}`), s2.push(`\uACF5\uB9DD ${i3.gongmang.branches[0]}(${i3.gongmang.branchesKo[0]}) ${i3.gongmang.branches[1]}(${i3.gongmang.branchesKo[1]})`), i3.advanced.sinsal.names.length && s2.push(`\uC2E0\uC0B4 ${i3.advanced.sinsal.names.join(", ")}`);
      let $3 = [];
      i3.advanced.sinsalDetail.core.length && $3.push(`core ${i3.advanced.sinsalDetail.core.join(",")}`), i3.advanced.sinsalDetail.secondary.length && $3.push(`secondary ${i3.advanced.sinsalDetail.secondary.join(",")}`), $3.length && s2.push(`\uC2E0\uC0B4\uC911\uC694\uB3C4 ${$3.join(" | ")}`);
      let w3 = [], S3 = i3.stemRelations.filter((e2) => "\uD569" === e2.type), T3 = i3.stemRelations.filter((e2) => "\uCDA9" === e2.type);
      S3.length && w3.push(`\u5E72\uD569: ${S3.map((e2) => e2.desc.replace(/ 합/, "")).join("; ")}`), T3.length && w3.push(`\u5E72\uCDA9: ${T3.map((e2) => e2.desc.replace(/ 충/, "")).join("; ")}`);
      for (let e2 of o) {
        let t2 = l(i3.branchRelations[e2]);
        t2 && w3.push(`${e2}: ${t2.replaceAll(` ${e2}`, "")}`);
      }
      s2.push(""), s2.push("## \uAD00\uACC4"), s2.push(w3.join(" | ") || "\uC5C6\uC74C"), s2.push("");
      let D2 = `## \uB300\uC6B4 ${"forward" === i3.daeun.basis.direction ? "\uC21C\uD589" : "\uC5ED\uD589"} \uC2DC\uC791 ${i3.daeun.startAge}\uC138`;
      i3.daeun.current && (D2 += ` \uD604\uC7AC \u2605${i3.daeun.current.ganzhi}(${i3.daeun.current.startAge}~${i3.daeun.current.endAge} \uC794\uC5EC ${i3.daeun.current.endAge - i3.currentAge}\uB144)`), s2.push(D2);
      for (let e2 of i3.daeun.list) {
        let t2 = i3.daeun.current && e2.age_range === i3.daeun.current.age_range ? "\u2605" : " ", n2 = e2.sal.length ? e2.sal.join(",") : "-";
        s2.push(`${t2}${e2.startAge}(${e2.startYear}) ${e2.ganzhi} ${e2.stemTenGod}/${e2.branchTenGod} ${e2.stage12} ${n2}`);
      }
      s2.push(""), s2.push(`## \uC138\uC6B4 ${u3} \uAE30\uC900`);
      for (let e2 of i3.seyun) s2.push(`${e2.year === u3 ? "\u2605" : " "}${e2.year} ${e2.ganzhi} ${e2.tenGodStem}/${e2.tenGodBranch} ${e2.stage12}`);
      s2.push(""), s2.push(`## \uC6D4\uC6B4 ${u3}`);
      for (let e2 of i3.wolun) s2.push(`${e2.month}\uC6D4 ${e2.ganzhi} ${e2.stemTenGod}/${e2.branchTenGod} ${e2.stage12}`);
      let v4 = i3.reference.codes;
      return s2.push(""), s2.push("## \uB9CC\uC138\uB825"), s2.push(`\uC774\uB2EC ${v4.thisMonth} \uB2E4\uC74C ${v4.nextMonth} \uC624\uB298 ${v4.today} \uB0B4\uC77C ${v4.tomorrow} (${i3.reference.now.split(" ")[0]})`), s2.join("\n");
    })(U2) };
    return U2;
  }

  // src/core/sajuEngine.js
  var HANJA = "\u7532\u4E59\u4E19\u4E01\u620A\u5DF1\u5E9A\u8F9B\u58EC\u7678\u5B50\u4E11\u5BC5\u536F\u8FB0\u5DF3\u5348\u672A\u7533\u9149\u620C\u4EA5";
  var HANGUL = "\uAC11\uC744\uBCD1\uC815\uBB34\uAE30\uACBD\uC2E0\uC784\uACC4\uC790\uCD95\uC778\uBB18\uC9C4\uC0AC\uC624\uBBF8\uC2E0\uC720\uC220\uD574";
  function toKo(hanja = "") {
    return Array.from(String(hanja)).map((c2) => {
      const i2 = HANJA.indexOf(c2);
      return i2 >= 0 ? HANGUL[i2] : c2;
    }).join("");
  }
  var PILLAR_KEYS = ["year", "month", "day", "hour"];
  var GEUKGUK_KEYS = ["\uC885\uC655\uACA9", "\uC885\uC57D\uACA9", "\uAD00\uACA9", "\uC7AC\uACA9", "\uC778\uC218\uACA9", "\uC2DD\uC0C1\uACA9", "\uBE44\uAC81\uACA9"];
  function hiddenOf(detail) {
    const ko = (detail == null ? void 0 : detail.hiddenStemsKo) || {};
    const order = [["\uC815\uAE30", "\uAC00\uC7A5 \uAE4A\uC740 \uBCF8\uC2EC"], ["\uC911\uAE30", "\uC911\uAC04\uC5D0 \uC11E\uC778 \uACB0"], ["\uC5EC\uAE30", "\uB9E8 \uC704\uC5D0 \uC2A4\uCE58\uB294 \uACB0"]];
    return order.filter(([k2]) => ko[k2]).map(([k2, tag]) => ({ key: k2, tag, stem: ko[k2], element: STEM_ELEMENT[STEMS.indexOf(ko[k2])] || "" }));
  }
  function computeAdvanced({ birth, time, gender = "F" }) {
    var _a, _b, _c, _d, _e2, _f, _g, _h, _i, _j, _k, _l, _m, _n;
    const [y2, m2, d2] = String(birth).split("-").map(Number);
    const hasTime = Boolean(time);
    const [hh, mm] = hasTime ? time.split(":").map(Number) : [12, 0];
    const empty = { ok: false };
    if (!(y2 >= 1900 && y2 <= 2099) || !m2 || !d2) return empty;
    let res;
    try {
      res = ut({
        year: y2,
        month: m2,
        day: d2,
        hour: hh,
        minute: mm,
        gender: gender === "M" ? "\uB0A8" : "\uC5EC",
        calendar: "solar",
        applyLocalMeanTime: false
        // 생일·시간을 아는 그대로 계산한다. 진태양시 보정은 쓰지 않는다.
      });
    } catch (e2) {
      return empty;
    }
    if (!res || !res.pillars) return empty;
    const dayStem = toKo(res.dayStem || res.pillars.day[0]);
    const adv = res.advanced || {};
    const rawStrength = ((_a = adv.dayStrength) == null ? void 0 : _a.strength) || "neutral";
    const strength = ["strong", "weak", "neutral"].includes(rawStrength) ? rawStrength : "neutral";
    const strengthScore = Math.max(0, Math.min(100, Math.round((_c = (_b = adv.dayStrength) == null ? void 0 : _b.score) != null ? _c : 50)));
    const geukgukRaw = String(adv.geukguk || "").trim();
    const geukgukKey = GEUKGUK_KEYS.find((k2) => geukgukRaw === k2) || "\uAE30\uD0C0";
    const geukguk = geukgukRaw || "\uAE30\uD0C0";
    const yongsinStems = (adv.yongsin || []).map(toKo).filter(Boolean);
    const primaryStem = yongsinStems[0] || "";
    const primaryElement = primaryStem ? STEM_ELEMENT[STEMS.indexOf(primaryStem)] || "" : "";
    const johuEl = ((_e2 = (_d = adv.yongsinDetail) == null ? void 0 : _d.johu) == null ? void 0 : _e2.element) || "";
    const eokbuEl = ((_g = (_f = adv.yongsinDetail) == null ? void 0 : _f.eokbu) == null ? void 0 : _g.element) || "";
    const yongsinElement = primaryElement || johuEl || eokbuEl || "";
    const stages = {};
    PILLAR_KEYS.forEach((k2) => {
      var _a2, _b2;
      const v3 = (_b2 = (_a2 = res.stages12) == null ? void 0 : _a2.bong) == null ? void 0 : _b2[k2];
      if (v3) stages[k2] = v3;
    });
    const hidden = {};
    PILLAR_KEYS.forEach((k2) => {
      var _a2;
      const list2 = hiddenOf((_a2 = res.pillarDetails) == null ? void 0 : _a2[k2]);
      if (list2.length) {
        hidden[k2] = list2.map((h2) => ({
          ...h2,
          god: dayStem && h2.stem ? tenGod(dayStem, h2.stem) : "",
          group: dayStem && h2.stem ? TEN_GOD_GROUP[tenGod(dayStem, h2.stem)] || "" : ""
        }));
      }
    });
    const coreSals = [...new Set(((_h = adv.sinsalDetail) == null ? void 0 : _h.core) || [])];
    const secondSals = [...new Set(((_i = adv.sinsalDetail) == null ? void 0 : _i.secondary) || [])].filter((s2) => !coreSals.includes(s2));
    const salByPillar = {};
    PILLAR_KEYS.forEach((k2) => {
      var _a2, _b2;
      const tiers = (_b2 = (_a2 = res.sals) == null ? void 0 : _a2[k2]) == null ? void 0 : _b2.sinsalTiers;
      if (tiers) salByPillar[k2] = { core: tiers.core || [], secondary: tiers.secondary || [] };
    });
    const daeunList = (((_j = res.daeun) == null ? void 0 : _j.list) || []).map((item2) => {
      const gz = toKo(item2.ganzhi || "");
      return {
        ageRange: item2.age_range,
        startAge: item2.startAge,
        endAge: item2.endAge,
        startYear: item2.startYear,
        ganzhi: gz,
        stem: gz[0] || "",
        branch: gz[1] || "",
        stemGod: item2.stemTenGod || "",
        branchGod: item2.branchTenGod || "",
        stage: item2.stage12 || item2["12unsung"] || "",
        sal: item2.sal || []
      };
    });
    const currentDaeun = ((_k = res.daeun) == null ? void 0 : _k.current) ? daeunList.find((x2) => x2.startAge === res.daeun.current.startAge) || null : null;
    const gongmang = (((_l = res.gongmang) == null ? void 0 : _l.branchesKo) || []).map((b2) => ({
      branch: b2,
      element: BRANCH_ELEMENT[BRANCHES.indexOf(b2)] || ""
    }));
    const five = res.fiveElements || null;
    return {
      ok: true,
      enginePillars: {
        year: toKo(res.pillars.year),
        month: toKo(res.pillars.month),
        day: toKo(res.pillars.day),
        hour: toKo(res.pillars.hour)
      },
      hasTime,
      dayStem,
      strength,
      strengthScore,
      strengthDetail: adv.dayStrengthDetail || null,
      geukguk,
      geukgukKey,
      yongsin: {
        stems: yongsinStems,
        primary: primaryStem,
        element: yongsinElement,
        johuElement: johuEl,
        eokbuElement: eokbuEl
      },
      stages,
      hidden,
      sinsal: { core: coreSals, secondary: secondSals },
      salByPillar,
      daeun: {
        startAge: (_n = (_m = res.daeun) == null ? void 0 : _m.startAge) != null ? _n : null,
        list: daeunList,
        current: currentDaeun
      },
      gongmang,
      fiveElements: five
    };
  }

  // src/content/archetype.js
  var SITUATIONS = [
    { key: "usual", label: "\uD3C9\uC18C" },
    { key: "fight", label: "\uC2F8\uC6E0\uC744 \uB54C" },
    { key: "closer", label: "\uCE5C\uD574\uC9C0\uACE0 \uC2F6\uC744 \uB54C" }
  ];
  var ARCHETYPES = {
    bond: {
      key: "bond",
      nickname: "\uC6B4\uBA85 \uCC39\uC300\uB5A1",
      tag: "\uC228\uB9CC \uC26C\uC5B4\uB3C4 \uD1B5\uD558\uB294",
      fit: [
        "\uB9D0\uC744 \uC548 \uD574\uB3C4 \uD1B5\uD558\uB294 \uAC8C \uC774 \uC0AC\uC774\uC758 \uC81C\uC77C \uD070 \uC7A5\uC810\uC774\uC5D0\uC694. \uAC19\uC774 \uC788\uC73C\uBA74 \uC124\uBA85\uC774 \uC904\uC5B4\uC694.",
        "\uD55C \uC0AC\uB78C\uC774 \uD798\uB4E4 \uB54C \uB2E4\uB978 \uC0AC\uB78C\uC774 \uBA3C\uC800 \uC54C\uC544\uCC44\uB294 \uD3B8\uC774\uB77C, \uC704\uB85C\uB97C \uB9D0\uB85C \uC548 \uD574\uB3C4 \uD1B5\uD574\uC694."
      ],
      factBomb: [
        "\uB458\uC740 \uB9D0\uD558\uC9C0 \uC54A\uC544\uB3C4 \uD1B5\uD558\uB294\uB370, \uADF8\uAC8C \uB3C5\uC774 \uB420 \uB54C\uAC00 \uC788\uC5B4\uC694. \uC11C\uC6B4\uD55C \uAC78 \uCC38\uB294 \uCABD\uC774 \uB298 \uD55C \uC0AC\uB78C\uC774\uB77C \uACB0\uAD6D \uADF8 \uC0AC\uB78C\uC774 \uD130\uC9C0\uAC70\uB4E0\uC694.",
        "\uC774 \uC0AC\uC774\uB294 \uC548 \uC2F8\uC6B0\uB294 \uAC8C \uC544\uB2C8\uB77C \uC548 \uB9D0\uD558\uB294 \uAC70\uC608\uC694. \uC870\uC6A9\uD55C \uAC8C \uD3C9\uD654\uB294 \uC544\uB2C8\uC5D0\uC694.",
        "\uC606\uC5D0\uC11C \uBCF4\uBA74 \uC774\uBBF8 \uC624\uB798\uB41C \uCEE4\uD50C \uAC19\uC740\uB370, \uC815\uC791 \uB458\uC740 \uADF8\uAC78 \uC778\uC815\uD558\uC9C0 \uC54A\uC544\uC694."
      ],
      lens: {
        myLens: ["\uB098\uB294 \uC774 \uC0AC\uB78C\uC774 \uB0B4 \uB9D0\uC744 \uB2E4 \uC54C\uC544\uB4E3\uB294\uB2E4\uACE0 \uC0DD\uAC01\uD574\uC11C \uC124\uBA85\uC744 \uC0DD\uB7B5\uD574\uC694. \uADF8\uB798\uC11C \uAC00\uB054 \uC5C9\uB6B1\uD55C \uB370\uC11C \uC11C\uC6B4\uD568\uC774 \uD130\uC838\uC694."],
        theirLens: ["\uC774 \uC0AC\uB78C\uC740 \uB098\uD55C\uD14C \uD3B8\uD574\uC11C \uC544\uBB34 \uB9D0\uC774\uB098 \uD574\uC694. \uADF8\uAC8C \uD3B8\uD55C \uAC74\uC9C0 \uBB34\uC2DC\uC778 \uAC74\uC9C0 \uAC00\uB054 \uD5F7\uAC08\uB824 \uD574\uC694."],
        translated: ['"\uB9D0 \uC548 \uD574\uB3C4 \uC54C \uAC70\uB77C\uACE0 \uC0DD\uAC01\uD588\uC5B4\uC694. \uB2E4\uC74C\uC5D4 \uB0B4\uAC00 \uBA3C\uC800 \uB9D0\uD560\uAC8C\uC694."'],
        experiment: ['\uC774\uBC88 \uC8FC\uC5D0 \uD55C \uBC88, \uC544\uBB34 \uC774\uC720 \uC5C6\uC774 "\uB108\uB791 \uC788\uC73C\uBA74 \uD3B8\uD574\uC694"\uB77C\uACE0 \uB9D0\uD574\uBCF4\uC138\uC694. \uC774 \uC0AC\uC774\uB294 \uD655\uC778\uC744 \uC548 \uD574\uC11C \uB9C8\uB974\uB294 \uD3B8\uC774\uC5D0\uC694.']
      },
      usual: {
        point: [
          "\uB9D0 \uAEBC\uB0B4\uAE30 \uC804\uC5D0 \uC774\uBBF8 \uD1B5\uD558\uB294 \uAC8C \uC788\uC5B4\uC11C, \uB458\uC774 \uB9CC\uB098\uBA74 \uCE74\uD1A1 \uB2F5\uC7A5\uC774 \uC774\uC0C1\uD558\uAC8C \uBE68\uB77C\uC838\uC694.",
          "\uAC19\uC774 \uC788\uC73C\uBA74\uC11C \uAD73\uC774 \uB300\uD654\uB97C \uC548 \uD574\uB3C4 \uC5B4\uC0C9\uD558\uC9C0 \uC54A\uC544\uC694. \uAC01\uC790 \uD3F0 \uBCF4\uB2E4\uAC00 \uD55C\uB9C8\uB514\uC529 \uB358\uC838\uB3C4 \uC6C3\uACA8\uC694."
        ],
        ban: [
          '"\uB108\uB294 \uC6D0\uB798 \uADF8\uB798"\uB77C\uACE0 \uB2E8\uC815\uD558\uB294 \uC21C\uAC04\uBD80\uD130 \uC870\uC6A9\uD574\uC838\uC694. \uC774 \uC0AC\uC774\uB294 \uC124\uBA85\uBCF4\uB2E4 \uB9AC\uC561\uC158\uC774 \uC798 \uBA39\uD600\uC694.',
          '"\uC694\uC998 \uC65C \uC5F0\uB77D \uC5C6\uC5B4"\uB97C \uC11C\uC6B4\uD55C \uD1A4\uC73C\uB85C \uAEBC\uB0B4\uBA74 \uBD84\uC704\uAE30\uAC00 \uD655 \uAC00\uB77C\uC549\uC544\uC694. \uAD81\uAE08\uD558\uBA74 \uB9DB\uC788\uB294 \uAC78 \uBCF4\uB0B4\uBCF4\uC138\uC694.'
        ],
        cheat: [
          "\uC798\uD558\uACE0 \uC2F6\uC740 \uAC8C \uC5C6\uB2E4\uACE0, \uADF8\uB0E5 \uAC19\uC774 \uC788\uACE0 \uC2F6\uB2E4\uACE0 \uB9D0\uD574\uC8FC\uBA74 3\uCD08 \uB9CC\uC5D0 \uD480\uB824\uC694.",
          "\uB458\uB9CC \uC544\uB294 \uB18D\uB2F4 \uD558\uB098\uBA74 \uCDA9\uBD84\uD574\uC694. \uC774 \uC0AC\uC774\uB294 \uADF8 \uD55C \uC904\uB85C \uB9AC\uC14B\uB3FC\uC694."
        ],
        doTogether: ["\uC544\uBB34 \uACC4\uD68D \uC5C6\uC774 \uADFC\uCC98 \uCE74\uD398 \uB450 \uACF3\uB9CC \uB3C4\uB294 \uCF54\uC2A4", "\uC0C8\uBCBD\uC5D0 \uBC30\uB2EC \uC2DC\uD0A4\uACE0 \uC544\uBB34 \uC601\uC0C1\uC774\uB098 \uD2C0\uC5B4\uB193\uAE30"],
        fightTogether: ["\uAC19\uC740 \uAC78 \uB3D9\uC2DC\uC5D0 \uC900\uBE44\uD558\uB294 \uC77C(\uC5EC\uD589 \uC9D0 \uC2F8\uAE30, \uC694\uB9AC)\uC740 \uC624\uD788\uB824 \uC190\uBC1C\uC774 \uB9DE\uC544\uC11C \uC548 \uC2F8\uC6CC\uC694. \uC9C4\uC9DC \uD2C0\uC5B4\uC9C0\uB294 \uAC74 \uC11C\uB85C \uC544\uB07C\uB2E4\uAC00 \uB9D0\uC744 \uC544\uB084 \uB54C\uC608\uC694."]
      },
      fight: {
        point: [
          "\uB458 \uB2E4 \uC11C\uC6B4\uD55C \uAC78 \uB9D0 \uC548 \uD558\uACE0 \uCC38\uB294 \uCABD\uC774\uB77C \uC2F8\uC6C0\uC774 \uC870\uC6A9\uD788 \uC2DC\uC791\uB418\uACE0 \uAE38\uAC8C \uAC00\uC694.",
          "\uC774 \uC0AC\uC774\uB294 \uD654\uB0B4\uB294 \uCABD\uBCF4\uB2E4 \uBA3C\uC800 \uC785 \uB2EB\uB294 \uCABD\uC774 \uB354 \uC704\uD5D8\uD574\uC694. \uC870\uC6A9\uD574\uC9C0\uBA74 \uAC70\uC758 \uB05D\uB09C \uAC70\uB098 \uB9C8\uCC2C\uAC00\uC9C0\uC608\uC694."
        ],
        ban: [
          '"\uB410\uC5B4, \uB0B4\uAC00 \uC798\uBABB\uD588\uC9C0" \uC774 \uD55C\uB9C8\uB514\uAC00 \uC81C\uC77C \uC624\uB798 \uB0A8\uC544\uC694. \uACB0\uB860\uBCF4\uB2E4 \uB0B4\uAC00 \uC11C\uC6B4\uD588\uB358 \uC9C0\uC810\uC744 \uB9D0\uD574\uC57C \uB05D\uB098\uC694.',
          '"\uB124\uAC00 \uC54C\uC544\uC11C \uD574"\uB294 \uC774 \uC0AC\uC774\uC5D0\uC11C \uC81C\uC77C \uC138\uAC8C \uB54C\uB9AC\uB294 \uB9D0\uC774\uC5D0\uC694. \uB9D0\uD22C\uB294 \uB2F4\uBC31\uD55C\uB370 \uC81C\uC77C \uC544\uD504\uAC70\uB4E0\uC694.'
        ],
        cheat: [
          '\uBBF8\uC548\uD558\uB2E4\uB294 \uB9D0 \uB300\uC2E0 "\uC544\uAE4C \uADF8 \uB9D0 \uB54C\uBB38\uC5D0 \uC7A0\uC774 \uC548 \uC654\uC5B4\uC694"\uCC98\uB7FC \uAD6C\uCCB4\uC801\uC73C\uB85C \uB9D0\uD558\uBA74 \uBC14\uB85C \uD480\uB824\uC694.',
          '\uBA3C\uC800 \uC5F0\uB77D\uD560 \uB54C \uC774\uC720\uB97C \uB9CC\uB4E4\uC9C0 \uB9D0\uACE0 "\uADF8\uB0E5 \uBCF4\uACE0 \uC2F6\uC5C8\uC5B4\uC694"\uB9CC \uBCF4\uB0B4\uBCF4\uC138\uC694. \uC774 \uC0AC\uC774\uB294 \uD551\uACC4\uAC00 \uC624\uD788\uB824 \uC758\uC2EC\uC744 \uB9CC\uB4E4\uC5B4\uC694.'
        ],
        doTogether: ["\uC2F8\uC6B4 \uB0A0\uC5D4 \uAC19\uC774 \uC544\uBB34\uAC83\uB3C4 \uC548 \uD558\uAE30. \uC606\uC5D0 \uC549\uC544\uC11C \uAC01\uC790 \uD3F0 \uBCF4\uB294 \uAC83\uB9CC\uC73C\uB85C\uB3C4 \uC815\uB9AC\uB3FC\uC694."],
        fightTogether: ["\uC2F8\uC6C0 \uC9C1\uD6C4\uC5D0 \uADF8 \uC598\uAE30\uB97C \uB610 \uAEBC\uB0B4\uB294 \uAC83\uC774\uC694. \uC774 \uC0AC\uC774\uB294 \uD55C \uBC88 \uC815\uB9AC\uD55C \uAC78 \uB2E4\uC2DC \uC5F4\uBA74 \uAC10\uC815\uC774 \uB450 \uBC30\uB85C \uB0A8\uC544\uC694."]
      },
      closer: {
        point: [
          "\uC774 \uC0AC\uC774\uB294 \uAC19\uC774 \uBB58 \uD558\uBA74\uC11C \uAC00\uAE4C\uC6CC\uC9C0\uB294 \uAC8C \uC544\uB2C8\uB77C, \uC791\uC740 \uBE44\uBC00 \uD558\uB098\uB97C \uACF5\uC720\uD560 \uB54C \uD655 \uAC00\uAE4C\uC6CC\uC838\uC694.",
          "\uD3B8\uD55C \uC0AC\uB78C\uC778\uB370 \uC544\uC9C1 \uC548\uCABD\uC740 \uBAA8\uB974\uB294 \uC0AC\uC774\uC608\uC694. \uADF8 \uC548\uCABD \uBB38\uC774 \uD55C \uBC88 \uC5F4\uB9AC\uBA74 \uC9C4\uC9DC \uCE5C\uD55C \uC0AC\uC774\uAC00 \uB3FC\uC694."
        ],
        ban: [
          "\uCC98\uC74C\uBD80\uD130 \uAE4A\uC740 \uC598\uAE30\uB97C \uAEBC\uB0B4\uBA74 \uBD80\uB2F4\uC2A4\uB7EC\uC6CC\uC694. \uC774 \uC0AC\uC774\uB294 \uC7A1\uB2F4\uC73C\uB85C \uBB38\uC744 \uC5F4\uC5B4\uC57C \uD574\uC694.",
          '"\uC6B0\uB9AC \uC6D0\uB798 \uC548 \uCE5C\uD588\uC796\uC544" \uAC19\uC740 \uB18D\uB2F4\uC740 \uC6C3\uC73C\uBA74\uC11C\uB3C4 \uB9C8\uC74C\uC5D0 \uB0A8\uC544\uC694. \uC774 \uC0AC\uC774\uC5D4 \uADF8\uB7F0 \uB18D\uB2F4\uC774 \uAE08\uC9C0\uC608\uC694.'
        ],
        cheat: [
          '\uC791\uC740 \uBD80\uD0C1 \uD558\uB098\uAC00 \uC81C\uC77C \uBE68\uB77C\uC694("\uC774\uAC70 \uACE8\uB77C\uC904\uB798\uC694?"). \uB3C4\uC6C0\uC744 \uC8FC\uACE0\uBC1B\uC73C\uBA74\uC11C \uD655 \uBD99\uB294 \uC0AC\uC774\uC608\uC694.',
          "\uB0B4\uAC00 \uC2E4\uC218\uD55C \uC598\uAE30\uB97C \uBA3C\uC800 \uAEBC\uB0B4\uBA74 \uC0C1\uB300\uB3C4 \uBB38\uC744 \uC5F4\uC5B4\uC694. \uC644\uBCBD\uD55C \uC0AC\uB78C\uBCF4\uB2E4 \uC0AC\uB78C \uB0C4\uC0C8 \uB098\uB294 \uCABD\uC774 \uC798 \uBA39\uD600\uC694."
        ],
        doTogether: ["\uAC19\uC774 \uBB50 \uD558\uB098 \uC0AC\uB7EC \uAC00\uB294 \uC9E7\uC740 \uB3D9\uC120(\uBB38\uAD6C\uC810, \uD3B8\uC758\uC810, \uB2E4\uC774\uC18C)\uC774 \uC624\uD788\uB824 \uB300\uD654\uB97C \uB9CC\uB4E4\uC5B4\uC694"],
        fightTogether: ["\uCC98\uC74C \uB9CC\uB09C \uC790\uB9AC\uC5D0\uC11C \uACC4\uD68D\uC744 \uBE61\uC138\uAC8C \uC9DC\uB294 \uAC83\uC774\uC694. \uC774 \uC0AC\uC774\uB294 \uBE48 \uC2DC\uAC04\uC774 \uC788\uC5B4\uC57C \uB9D0\uC774 \uB098\uC640\uC694."]
      }
    },
    magnet: {
      key: "magnet",
      nickname: "\uC124\uB818 \uC628\uB3C4\uCC28",
      tag: "\uD55C\uCABD\uC774 \uB298 \uBC18 \uBC1C \uBA3C\uC800",
      fit: [
        "\uD55C\uCABD\uC774 \uBA3C\uC800 \uB2E4\uAC00\uAC00\uACE0 \uD55C\uCABD\uC774 \uBC1B\uC544\uC8FC\uB294 \uACB0\uC774\uB77C, \uB9CC\uB098\uB294 \uC21C\uAC04 \uC628\uB3C4\uAC00 \uD655 \uC62C\uB77C\uAC00\uC694.",
        "\uC11C\uB85C\uAC00 \uC11C\uB85C\uC5D0\uAC8C \uC624\uB298 \uBB50 \uD588\uB294\uC9C0 \uAD81\uAE08\uD574\uC9C0\uB294 \uC0AC\uC774\uC608\uC694. \uADF8 \uAD81\uAE08\uD568\uC774 \uC624\uB798 \uAC00\uC694."
      ],
      factBomb: [
        "\uB458\uC740 \uD55C\uCABD\uC774 \uACC4\uC18D \uBC18 \uBC1C \uBA3C\uC800 \uB098\uAC00 \uC788\uB294 \uC0AC\uC774\uC608\uC694. \uBB38\uC81C\uB294 \uBA3C\uC800 \uB098\uAC04 \uCABD\uC774 \uC9C0\uCE5C\uB2E4\uB294 \uAC70\uC608\uC694.",
        "\uB04C\uB9AC\uB294 \uAC74 \uD655\uC2E4\uD55C\uB370 \uD150\uC158\uC774 \uC548 \uB9DE\uC544\uC11C, \uC88B\uC740 \uB0A0\uC5D4 \uCD5C\uACE0\uACE0 \uC544\uB2CC \uB0A0\uC5D4 \uAC11\uC790\uAE30 \uC11C\uC6B4\uD574\uC838\uC694.",
        "\uC774 \uC0AC\uC774\uB294 \uC560\uC815\uC774 \uC5C6\uC5B4\uC11C \uD754\uB4E4\uB9AC\uB294 \uAC8C \uC544\uB2C8\uB77C \uC628\uB3C4\uAC00 \uB2EC\uB77C\uC11C \uD754\uB4E4\uB824\uC694."
      ],
      lens: {
        myLens: ["\uB098\uB294 \uC774\uBBF8 \uD45C\uD604\uC744 \uD558\uACE0 \uC788\uB2E4\uACE0 \uC0DD\uAC01\uD574\uC694. \uADF8\uB7F0\uB370 \uC774 \uC0AC\uB78C \uB208\uC5D0\uB294 \uC544\uC9C1 \uBD80\uC871\uD574 \uBCF4\uC774\uB098 \uBD10\uC694."],
        theirLens: ["\uC774 \uC0AC\uB78C\uC740 \uC88B\uB2E4\uACE0 \uD558\uBA74\uC11C\uB3C4 \uD55C \uBC1C \uBE7C\uB294 \uAC83 \uAC19\uC544\uC11C, \uB098\uB9CC \uC88B\uC544\uD558\uB294 \uAC74\uAC00 \uC2F6\uC744 \uB54C\uAC00 \uC788\uC5B4\uC694."],
        translated: ['"\uB124\uAC00 \uC88B\uC544\uD558\uB294 \uB9CC\uD07C\uC740 \uC544\uB2C8\uC5B4\uB3C4, \uB098 \uB098\uB984\uB300\uB85C \uD45C\uD604\uD558\uACE0 \uC788\uC5B4\uC694."'],
        experiment: ["\uC774\uBC88 \uC8FC\uC5D0 \uD55C \uBC88\uB9CC, \uC0C1\uB300\uAC00 \uC88B\uC544\uD558\uB294 \uBC29\uC2DD\uC73C\uB85C \uD45C\uD604\uD574\uBCF4\uC138\uC694(\uB9D0\xB7\uC120\uBB3C\xB7\uC2DC\uAC04). \uB0B4 \uBC29\uC2DD\uB9CC \uBC18\uBCF5\uD558\uBA74 \uC628\uB3C4\uCC28\uB294 \uC904\uC9C0 \uC54A\uC544\uC694."]
      },
      usual: {
        point: [
          "\uD55C \uC0AC\uB78C\uC774 \uB9D0\uC744 \uAC78\uBA74 \uD55C \uC0AC\uB78C\uC774 \uBC1B\uC544\uC8FC\uB294 \uAD6C\uB3C4\uAC00 \uACC4\uC18D \uBC18\uBCF5\uB3FC\uC694. \uADF8\uB798\uC11C \uB300\uD654\uAC00 \uB04A\uAE30\uC9C4 \uC54A\uB294\uB370 \uB298 \uAC19\uC740 \uC0AC\uB78C\uC774 \uC2DC\uC791\uD574\uC694.",
          '\uAC19\uC774 \uC788\uC73C\uBA74 \uC6C3\uC744 \uC77C\uC774 \uB9CE\uC740\uB370, \uC9D1\uC5D0 \uC624\uBA74 \uD55C\uCABD\uB9CC "\uC624\uB298 \uC880 \uC5B4\uB560\uC5B4?"\uB97C \uD63C\uC790 \uC0DD\uAC01\uD574\uC694.'
        ],
        ban: [
          '"\uB098\uB9CC \uC88B\uC544\uD558\uB294 \uAC83 \uAC19\uC544"\uB97C \uD655\uC778\uCC98\uB7FC \uAEBC\uB0B4\uBA74 \uC0C1\uB300\uB294 \uBC29\uC5B4\uBD80\uD130 \uD574\uC694. \uC774 \uC0AC\uC774\uB294 \uD655\uC778\uBCF4\uB2E4 \uC5EC\uC720\uAC00 \uC798 \uBA39\uD600\uC694.',
          '"\uB108\uB294 \uD56D\uC0C1 \uB0B4\uAC00 \uBA3C\uC800\uC796\uC544"\uB294 \uC0AC\uC2E4\uC774\uC5B4\uB3C4 \uB9D0\uD558\uB294 \uC21C\uAC04 \uACC4\uC0B0 \uC2F8\uC6C0\uC774 \uB3FC\uC694.'
        ],
        cheat: [
          "\uBA3C\uC800 \uB098\uAC00\uB294 \uCABD\uC774 \uC7A0\uAE50 \uBA48\uCD94\uBA74 \uC0C1\uB300\uAC00 \uBA3C\uC800 \uC640\uC694. \uC774 \uC0AC\uC774\uB294 \uD55C \uBC1C \uBE7C\uB294 \uAC8C \uC81C\uC77C \uC13C \uAE30\uC220\uC774\uC5D0\uC694.",
          '"\uC624\uB298 \uB124\uAC00 \uBA3C\uC800 \uB9D0 \uAC78\uC5B4\uC11C \uC88B\uC558\uC5B4" \uC774\uB807\uAC8C \uD55C \uC904\uB9CC \uB9D0\uD574\uC8FC\uBA74 \uC0C1\uB300\uB294 \uB2E4\uC74C\uC5D0\uB3C4 \uBA3C\uC800 \uAC78\uC5B4\uC694.'
        ],
        doTogether: ["\uAC19\uC774 \uBB54\uAC00 \uB9CC\uB4E4\uC5B4\uBCF4\uB294 \uAC83(\uC694\uB9AC, \uB808\uACE0, \uC0AC\uC9C4 \uCC0D\uAE30) \u2014 \uC190\uC774 \uBC14\uBE60\uC57C \uC628\uB3C4\uCC28\uAC00 \uC798 \uC548 \uBCF4\uC5EC\uC694"],
        fightTogether: ["\uC11C\uB85C \uCDE8\uD5A5\uC774 \uB2E4\uB978 \uAC78 \uAC19\uC774 \uACE0\uB974\uB294 \uC77C(\uBA54\uB274, \uC601\uD654)\uC774\uC694. \uC774 \uC0AC\uC774\uB294 \uACE0\uB974\uB294 \uB370\uC11C \uC81C\uC77C \uB9CE\uC774 \uD2C0\uC5B4\uC838\uC694."]
      },
      fight: {
        point: [
          "\uC2F8\uC6B0\uBA74 \uD55C \uC0AC\uB78C\uC740 \uAE38\uAC8C \uB9D0\uD558\uACE0 \uD55C \uC0AC\uB78C\uC740 \uC9E7\uAC8C \uB04A\uC5B4\uC694. \uADF8\uB798\uC11C \uB9D0\uC774 \uC624\uAC04 \uAC83 \uAC19\uC740\uB370 \uC544\uBB34\uAC83\uB3C4 \uC815\uB9AC\uB418\uC9C0 \uC54A\uC544\uC694.",
          '\uC774 \uC0AC\uC774\uC758 \uC2F8\uC6C0\uC740 \uC560\uC815 \uC2F8\uC6C0\uC774\uB77C, \uC0AC\uC2E4 \uACB0\uB860\uC740 "\uADF8\uB798\uB3C4 \uC88B\uC544\uD574\uC694"\uC778\uB370 \uADF8 \uB9D0\uC744 \uC544\uBB34\uB3C4 \uC548 \uD574\uC694.'
        ],
        ban: [
          '"\uADF8\uB7FC \uC6B0\uB9AC \uADF8\uB9CC\uD558\uC790"\uB97C \uC2B5\uAD00\uCC98\uB7FC \uAEBC\uB0B4\uBA74 \uC9C4\uC9DC\uB85C \uADF8\uB807\uAC8C \uB3FC\uC694. \uC774 \uC0AC\uC774\uB294 \uBC00\uB2F9\uC778 \uCC99\uD558\uB294 \uD611\uBC15\uC774 \uC81C\uC77C \uC704\uD5D8\uD574\uC694.',
          '"\uB124\uAC00 \uBB58 \uC88B\uC544\uD558\uB294\uC9C0 \uB098\uB294 \uBAA8\uB974\uACA0\uC5B4"\uB294 \uC0C1\uB300\uB97C \uB2E4\uADF8\uCE58\uB294 \uB9D0\uB85C \uB4E4\uB824\uC694.'
        ],
        cheat: [
          '\uC2F8\uC6C0 \uC911\uAC04\uC5D0 "\uB098 \uC9C0\uAE08 \uD654\uB09C \uAC8C \uC544\uB2C8\uB77C \uC11C\uC6B4\uD55C \uAC70\uC608\uC694"\uB77C\uACE0 \uD55C \uBC88\uB9CC \uC815\uB9AC\uD574\uC8FC\uBA74 \uD310\uC774 \uBC14\uB00C\uC5B4\uC694.',
          '\uBA3C\uC800 \uC5F0\uB77D\uD560 \uB54C \uC544\uBB34 \uC77C \uC5C6\uB358 \uAC83\uCC98\uB7FC \uD558\uC9C0 \uB9D0\uACE0 "\uC544\uAE4C\uB294 \uB0B4\uAC00 \uC2EC\uD588\uC5B4\uC694"\uB97C \uBA3C\uC800 \uAEBC\uB0B4\uBCF4\uC138\uC694. \uC0C1\uB300\uB294 \uADF8 \uB9D0\uB9CC \uAE30\uB2E4\uB824\uC694.'
        ],
        doTogether: ["\uC2F8\uC6B4 \uB2E4\uC74C \uB0A0 \uC544\uBB34 \uACC4\uD68D \uC5C6\uC774 \uB9CC\uB098\uC11C \uAC77\uAE30. \uC774 \uC0AC\uC774\uB294 \uB9D0\uBCF4\uB2E4 \uAC19\uC774 \uC788\uB294 \uC2DC\uAC04\uC774 \uC815\uB9AC\uD574\uC918\uC694."],
        fightTogether: ["\uCE74\uD1A1\uC73C\uB85C \uAE38\uAC8C \uC2F8\uC6B0\uB294 \uAC83\uC774\uC694. \uC774 \uC0AC\uC774\uB294 \uAE00\uC790\uB85C \uD558\uBA74 \uC624\uD574\uAC00 \uB450 \uBC30\uB85C \uB298\uC5B4\uC694."]
      },
      closer: {
        point: [
          "\uC774\uBBF8 \uB04C\uB9BC\uC740 \uC788\uB294\uB370 \uC11C\uB85C \uD655\uC2E0\uC774 \uC5C6\uC5B4\uC11C \uD55C \uBC1C\uC529 \uC7AC\uB294 \uC0AC\uC774\uC608\uC694. \uD55C \uC0AC\uB78C\uC774 \uD655\uC2E4\uD574\uC9C0\uBA74 \uBC14\uB85C \uBD99\uC5B4\uC694.",
          "\uB300\uD654\uB294 \uC7AC\uBC0C\uB294\uB370 \uC544\uC9C1 \uC11C\uB85C\uC758 \uC77C\uC0C1\uC744 \uBAB0\uB77C\uC694. \uADF8\uB798\uC11C \uB9CC\uB0A0 \uB54C\uB9CC \uBC18\uC9DD\uD558\uACE0 \uB05D\uB098\uC694."
        ],
        ban: [
          "\uB108\uBB34 \uC624\uB798 \uC7AC\uAE30\uB9CC \uD558\uBA74 \uC0C1\uB300\uAC00 \uBA3C\uC800 \uC815\uB9AC\uD574\uC694. \uC774 \uC0AC\uC774\uB294 \uD0C0\uC774\uBC0D\uC774 \uC804\uBD80\uC608\uC694.",
          '"\uC6B0\uB9AC \uBB50\uC57C?"\uB97C \uCD08\uBC18\uC5D0 \uAEBC\uB0B4\uBA74 \uD655\uC2E4\uD788 \uBA40\uC5B4\uC838\uC694. \uBA3C\uC800 \uC77C\uC0C1\uC5D0 \uB07C\uC5B4\uB4DC\uB294 \uAC8C \uC21C\uC11C\uC608\uC694.'
        ],
        cheat: [
          '\uB0B4 \uC77C\uC0C1 \uC598\uAE30\uB97C \uBA3C\uC800 \uAEBC\uB0B4\uBCF4\uC138\uC694("\uC624\uB298 \uD68C\uC0AC\uC5D0\uC11C \uC774\uB7F0 \uC77C\uC774 \uC788\uC5C8\uC5B4\uC694"). \uC774 \uC0AC\uC774\uB294 \uC815\uBCF4\uB97C \uC8FC\uB294 \uCABD\uC774 \uAC00\uAE4C\uC6CC\uC838\uC694.',
          '\uB9CC\uB0A8\uC744 \uB2E4\uC74C\uC73C\uB85C \uC787\uB294 \uD55C\uB9C8\uB514 \u2014 "\uB2E4\uC74C\uC5D4 \uC774\uAC70 \uAC19\uC774 \uD574\uC694"\uAC00 \uC774 \uC0AC\uC774\uB97C \uAD74\uB7EC\uAC00\uAC8C \uD574\uC694.'
        ],
        doTogether: ["\uAC19\uC774 \uC624\uB798 \uAC78\uC5B4\uC57C \uD558\uB294 \uACF3(\uC804\uC2DC, \uC0B0\uCC45 \uCF54\uC2A4). \uC774 \uC0AC\uC774\uB294 \uC2DC\uAC04\uC774 \uAE38\uC5B4\uC57C \uB9D0\uC774 \uB098\uC640\uC694"],
        fightTogether: ["\uB458\uC774 \uC870\uC6A9\uD55C \uACF3\uC5D0\uC11C \uB9C8\uC8FC \uC549\uB294 \uAC83\uC774\uC694. \uC5B4\uC0C9\uD568\uC774 \uAE38\uC5B4\uC9C0\uBA74 \uD150\uC158\uC774 \uAEBE\uC5EC\uC694."]
      }
    },
    spark: {
      key: "spark",
      nickname: "\uC790\uC11D \uAC19\uC740 \uC0AC\uC774",
      tag: "\uB04C\uB9AC\uB294\uB370 \uBD80\uB52A\uD788\uB294",
      fit: [
        "\uBD80\uB52A\uD600\uB3C4 \uAE08\uBC29 \uC6C3\uC74C\uC774 \uB098\uC624\uB294 \uACB0\uC774\uB77C, \uAC19\uC774 \uC788\uC73C\uBA74 \uC9C0\uB8E8\uD560 \uD2C8\uC774 \uC5C6\uC5B4\uC694.",
        "\uC11C\uB85C \uB2E4\uB978 \uB370\uC11C \uB04C\uB9AC\uB294 \uC0AC\uC774\uC608\uC694. \uD2F0\uACA9\uD0DC\uACA9\uD558\uB2E4\uAC00\uB3C4 \uC190\uBC1C\uC774 \uB9DE\uC744 \uB54C \uD655 \uB9DE\uC544\uC694."
      ],
      factBomb: [
        "\uB458\uC740 \uD655 \uB04C\uB9AC\uB294\uB370 \uB300\uD654\uAC00 \uC790\uAFB8 \uC5B4\uAE0B\uB098\uC694. \uC88B\uC544\uC11C \uB9CC\uB098\uB294\uB370 \uB9CC\uB098\uBA74 \uD55C \uBC88\uC529 \uB2E4\uD248\uC694.",
        "\uC774 \uC0AC\uC774\uB294 \uD3B8\uD574\uC11C \uB9CC\uB098\uB294 \uAC8C \uC544\uB2C8\uB77C \uC790\uADF9\uC774 \uC788\uC5B4\uC11C \uB9CC\uB098\uC694. \uADF8\uB798\uC11C \uC870\uC6A9\uD55C \uB0A0\uC774 \uC81C\uC77C \uC2EC\uC2EC\uD574\uC694.",
        "\uC11C\uB85C\uAC00 \uC11C\uB85C\uB97C \uC790\uADF9\uD558\uB294\uB370, \uADF8\uAC8C \uC560\uC815\uC778\uC9C0 \uACBD\uC7C1\uC778\uC9C0 \uC544\uBB34\uB3C4 \uBAA8\uB974\uACA0\uB300\uC694."
      ],
      lens: {
        myLens: ["\uB098\uB294 \uC774 \uC0AC\uB78C\uACFC \uB9D0\uC774 \uD1B5\uD55C\uB2E4\uACE0 \uB290\uB07C\uB294\uB370, \uC790\uAFB8 \uB2E4\uB978 \uBC29\uD5A5\uC5D0\uC11C \uBC1B\uC544\uC11C \uB2F9\uD669\uC2A4\uB7EC\uC6CC\uC694."],
        theirLens: ["\uC774 \uC0AC\uB78C\uC740 \uB098\uB97C \uD3B8\uD558\uAC8C \uB300\uD558\uB294 \uAC83 \uAC19\uC740\uB370, \uAC00\uB054 \uD1A1 \uC3D8\uB294 \uB9D0\uC5D0 \uD63C\uC790 \uC0C1\uCC98\uBC1B\uC544\uC694."],
        translated: ['"\uB098 \uC9C0\uAE08 \uC7A5\uB09C\uCE5C \uAC70\uC608\uC694. \uAE30\uBD84 \uC0C1\uD588\uC73C\uBA74 \uB9D0\uD574\uC918\uC694. \uB098\uB294 \uB208\uCE58\uB85C\uB294 \uBABB \uC7A1\uC544\uC694."'],
        experiment: ["\uC774\uBC88 \uC8FC\uC5D0 \uD55C \uBC88, \uC0C1\uB300 \uB9D0\uC5D0 \uBC18\uBC15\uD558\uAE30 \uC804\uC5D0 3\uCD08\uB97C \uC138\uC5B4\uBCF4\uC138\uC694. \uC774 \uC0AC\uC774\uB294 \uBC18\uBC15 \uC18D\uB3C4\uAC00 \uBB38\uC81C\uC608\uC694."]
      },
      usual: {
        point: [
          "\uB458\uC774 \uC788\uC73C\uBA74 \uD150\uC158\uC774 \uC62C\uB77C\uAC00\uC11C \uC2DC\uAC04\uC774 \uBE68\uB9AC \uAC00\uC694. \uC6C3\uAE34 \uC598\uAE30, \uC2F8\uC6B0\uB294 \uCC99\uD558\uB294 \uC598\uAE30\uAC00 \uACC4\uC18D \uB098\uC640\uC694.",
          "\uCDE8\uD5A5\uC774 \uBE44\uC2B7\uD55C \uB370\uAC00 \uC788\uC5B4\uC11C \uAC19\uC774 \uBB58 \uACE0\uB974\uBA74 \uBE68\uB9AC \uC815\uD574\uC838\uC694. \uB300\uC2E0 \uADF8 \uACFC\uC815\uC5D0\uC11C \uAF2D \uD55C \uBC88 \uBD80\uB52A\uD600\uC694."
        ],
        ban: [
          '"\uADF8\uAC74 \uC880 \uC544\uB2CC \uAC83 \uAC19\uC740\uB370"\uB97C \uD1A4 \uC5C6\uC774 \uB358\uC9C0\uBA74 \uBC14\uB85C \uC804\uD22C \uBAA8\uB4DC\uC608\uC694. \uC774 \uC0AC\uC774\uB294 \uBC18\uB300 \uC758\uACAC\uC5D0 \uD3EC\uC7A5\uC774 \uD544\uC694\uD574\uC694.',
          "\uB180\uB9AC\uB2E4\uAC00 \uC9C4\uC9DC \uC544\uD508 \uB370\uB97C \uCC0C\uB974\uBA74 \uD68C\uBCF5\uC774 \uC624\uB798 \uAC78\uB824\uC694. \uC774 \uC0AC\uC774\uB294 \uC6C3\uAE34 \uB180\uB9BC\uACFC \uC0C1\uCC98\uAC00 \uD55C \uB057 \uCC28\uC774\uC608\uC694."
        ],
        cheat: [
          '\uC0C1\uB300 \uC544\uC774\uB514\uC5B4\uC5D0 "\uC624, \uADF8\uAC70 \uC88B\uC740\uB370?"\uB97C \uBA3C\uC800 \uBD99\uC774\uACE0 \uB0B4 \uC758\uACAC\uC744 \uB4A4\uC5D0 \uBD99\uC774\uBA74 \uD310\uC774 \uC644\uC804\uD788 \uB2EC\uB77C\uC838\uC694.',
          "\uAC19\uC774 \uC6C3\uC744 \uC218 \uC788\uB294 \uC598\uAE30\uB97C \uD558\uB098 \uB9CC\uB4E4\uC5B4\uB450\uBA74, \uC5B4\uAE0B\uB098\uB294 \uC21C\uAC04\uC5D0\uB3C4 \uADF8\uAC78\uB85C \uAE08\uBC29 \uB3CC\uC544\uC640\uC694."
        ],
        doTogether: ["\uAC19\uC774 \uBB54\uAC00 \uB300\uACB0\uD558\uB294 \uAC83(\uBCF4\uB4DC\uAC8C\uC784, \uC624\uB77D\uC2E4, \uB178\uB798\uBC29 \uC810\uC218) \u2014 \uC774 \uC0AC\uC774\uB294 \uACBD\uC7C1\uC774 \uACE7 \uC560\uC815\uC774\uC5D0\uC694"],
        fightTogether: ["\uAC19\uC774 \uC624\uB798 \uAE30\uB2E4\uB824\uC57C \uD558\uB294 \uC77C(\uC6E8\uC774\uD305, \uAD50\uD1B5\uCCB4\uC99D)\uC774\uC694. \uC774 \uC0AC\uC774\uB294 \uAE30\uB2E4\uB9AC\uB294 \uB3D9\uC548 \uC81C\uC77C \uB9CE\uC774 \uD2C0\uC5B4\uC838\uC694."]
      },
      fight: {
        point: [
          "\uC2F8\uC6B0\uBA74 \uB9D0\uC774 \uBE68\uB77C\uC9C0\uACE0 \uBAA9\uC18C\uB9AC\uAC00 \uCEE4\uC838\uC694. \uB458 \uB2E4 \uC774\uAE30\uB294 \uAC8C \uBAA9\uC801\uC774 \uB418\uBA74 \uADF8\uB0A0\uC740 \uB05D\uAE4C\uC9C0 \uC548 \uD480\uB824\uC694.",
          "\uC774 \uC0AC\uC774\uB294 \uAC10\uC815\uC774 \uBA3C\uC800 \uC62C\uB77C\uC624\uACE0 \uB098\uC11C\uC57C \uC0C1\uB300 \uB9D0\uC774 \uB4E4\uB824\uC694. \uADF8\uB798\uC11C \uC2F8\uC6C0\uC774 \uB298 \uACFC\uC5F4\uB3FC\uC694."
        ],
        ban: [
          '"\uB108\uB791 \uB9D0\uD574\uB3C4 \uB611\uAC19\uC544" \uC774 \uB9D0\uC740 \uC774 \uC0AC\uC774\uC5D0\uC11C \uACB0\uC815\uD0C0\uC608\uC694. \uB9D0\uC774 \uC548 \uD1B5\uD55C\uB2E4\uB294 \uB9D0\uC774 \uC81C\uC77C \uC138\uAC8C \uB54C\uB9AC\uAC70\uB4E0\uC694.',
          "\uC2F8\uC6B0\uB2E4\uAC00 \uB2E4\uB978 \uC0AC\uB78C \uC598\uAE30\uB97C \uAEBC\uB0B4\uBA74 \uD68C\uBCF5\uC774 \uC5B4\uB824\uC6CC\uC694. \uC774 \uC0AC\uC774\uB294 \uBE44\uAD50\uD558\uB294 \uC21C\uAC04 \uC120\uC774 \uB118\uC5B4\uAC00\uC694."
        ],
        cheat: [
          '\uC2F8\uC6B0\uB2E4\uAC00 "\uB098 \uC9C0\uAE08 \uD654\uB098\uC11C \uB9D0\uC774 \uC138\uAC8C \uB098\uAC00\uC694"\uB77C\uACE0 \uBA3C\uC800 \uB9D0\uD558\uBA74 \uC0C1\uB300\uB3C4 \uD1A4\uC744 \uB0AE\uCDB0\uC694.',
          '\uACB0\uB860\uC744 \uB0B4\uB824\uACE0 \uD558\uC9C0 \uB9D0\uACE0 "\uC77C\uB2E8 \uBB3C \uD55C \uC794 \uB9C8\uC2DC\uACE0 \uB2E4\uC2DC \uB9D0\uD574\uC694"\uB85C \uB04A\uC5B4\uBCF4\uC138\uC694. \uC774 \uC0AC\uC774\uB294 \uB04A\uB294 \uAE30\uC220\uC774 \uC81C\uC77C \uC911\uC694\uD574\uC694.'
        ],
        doTogether: ["\uC2F8\uC6B4 \uB0A0\uC5D4 \uAC19\uC774 \uBAB8\uC744 \uC4F0\uB294 \uAC78 \uD558\uAE30(\uC0B0\uCC45, \uBCFC\uB9C1, \uCCAD\uC18C). \uB9D0\uB85C \uD478\uB294 \uAC83\uBCF4\uB2E4 \uD6E8\uC52C \uBE68\uB9AC \uD480\uB824\uC694."],
        fightTogether: ["\uC2F8\uC6B4 \uC0C1\uD0DC\uB85C \uAC19\uC740 \uACF5\uAC04\uC5D0\uC11C \uC870\uC6A9\uD788 \uC788\uB294 \uAC83\uC774\uC694. \uC774 \uC0AC\uC774\uB294 \uCE68\uBB35\uC774 \uC81C\uC77C \uD070 \uC790\uADF9\uC774\uC5D0\uC694."]
      },
      closer: {
        point: [
          "\uC774\uBBF8 \uB208\uC740 \uB9C8\uC8FC\uCE58\uB294\uB370 \uC11C\uB85C \uC120\uC744 \uAE0B\uACE0 \uC788\uB294 \uC0AC\uC774\uC608\uC694. \uD55C \uBC88 \uC6C3\uC73C\uBA74 \uBC14\uB85C \uB118\uC5B4\uAC00\uC694.",
          "\uB300\uD654\uB294 \uC7AC\uBC0C\uB294\uB370 \uC11C\uB85C \uD638\uAC10\uC778\uC9C0 \uACBD\uC7C1\uC778\uC9C0 \uD655\uC778\uC774 \uC548 \uB41C \uC0C1\uD0DC\uC608\uC694. \uC774\uAC8C \uC81C\uC77C \uC7AC\uBC0C\uB294 \uAD6C\uAC04\uC774\uC5D0\uC694."
        ],
        ban: [
          "\uD55C \uBC88\uC5D0 \uB108\uBB34 \uAE4A\uAC8C \uB4E4\uC5B4\uAC00\uBA74 \uC0C1\uB300\uAC00 \uBB3C\uB7EC\uB098\uC694. \uC774 \uC0AC\uC774\uB294 \uD150\uC158 \uC720\uC9C0\uAC00 \uBA3C\uC800\uC608\uC694.",
          '"\uB108 \uB098 \uC2EB\uC5B4\uD558\uC9C0?"\uB97C \uB18D\uB2F4\uCC98\uB7FC \uAEBC\uB0B4\uBA74 \uC9C4\uC9DC\uB85C \uC11C\uC6B4\uD574\uD574\uC694. \uC774 \uC0AC\uC774\uB294 \uD655\uC778 \uC9C8\uBB38\uC5D0 \uC57D\uD574\uC694.'
        ],
        cheat: [
          "\uC0C1\uB300\uAC00 \uC798\uD55C \uAC78 \uCF55 \uC9D1\uC5B4\uC11C \uCE6D\uCC2C\uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uBC14\uB85C \uB179\uC544\uC694. \uCD94\uC0C1\uC801\uC778 \uCE6D\uCC2C\uC740 \uC548 \uBA39\uD600\uC694.",
          '"\uB108\uB791 \uC788\uC73C\uBA74 \uC7AC\uBC0C\uC5B4"\uB97C \uC544\uBB34 \uB9E5\uB77D \uC5C6\uC774 \uD55C \uBC88 \uB358\uC838\uBCF4\uC138\uC694. \uC774 \uC0AC\uC774\uB294 \uC774 \uD55C\uB9C8\uB514\uB85C \uBC29\uD5A5\uC774 \uC815\uD574\uC838\uC694.'
        ],
        doTogether: ["\uAC19\uC774 \uCC98\uC74C \uD574\uBCF4\uB294 \uAC78 \uD558\uAE30(\uD074\uB77C\uC774\uBC0D, \uBC29\uD0C8\uCD9C, \uC0C8 \uBA54\uB274). \uC774 \uC0AC\uC774\uB294 \uC0C8\uB85C\uC6C0\uC774 \uC5F0\uB8CC\uC608\uC694"],
        fightTogether: ["\uC870\uC6A9\uD55C \uCE74\uD398\uC5D0\uC11C \uB9C8\uC8FC \uC549\uC544 \uC788\uB294 \uAC83\uC774\uC694. \uC774 \uC0AC\uC774\uB294 \uC870\uC6A9\uD558\uBA74 \uAE08\uBC29 \uC5B4\uC0C9\uD574\uC838\uC694."]
      }
    },
    mirror: {
      key: "mirror",
      nickname: "\uAC70\uC6B8 \uBCF4\uB294 \uC0AC\uC774",
      tag: "\uB2EE\uC544\uC11C \uD3B8\uD558\uACE0 \uB2EE\uC544\uC11C \uC544\uD508",
      fit: [
        "\uCDE8\uD5A5\uC774 \uACB9\uCCD0\uC11C \uAC19\uC774 \uBB58 \uACE0\uB974\uBA74 \uBE68\uB9AC \uC815\uD574\uC838\uC694. \uACB0\uC815\uC774 \uBE60\uB978 \uAC8C \uC774 \uC0AC\uC774\uC758 \uBB34\uAE30\uC608\uC694.",
        "\uB9D0\uC774 \uC798 \uD1B5\uD558\uB294 \uACB0\uC774\uB77C, \uC124\uBA85\uC744 \uAE38\uAC8C \uC548 \uD574\uB3C4 \uC54C\uC544\uB4E4\uC5B4\uC694."
      ],
      factBomb: [
        "\uB458\uC740 \uB108\uBB34 \uB2EE\uC544\uC11C \uC0C1\uB300\uAC00 \uC2EB\uC740 \uAC8C \uB0B4\uAC00 \uC2EB\uC740 \uAC70\uB791 \uAC19\uC544\uC694. \uADF8\uB798\uC11C \uC0C1\uB300\uB97C \uBABB \uB193\uC544\uC694.",
        '\uC774 \uC0AC\uC774\uB294 \uC774\uD574\uAC00 \uBE68\uB77C\uC11C \uC88B\uC740\uB370, \uC704\uB85C\uAC00 \uD544\uC694\uD560 \uB54C "\uB098\uB3C4 \uADF8\uB798"\uB9CC \uB098\uC640\uC11C \uC11C\uC6B4\uD574\uC838\uC694.',
        "\uB458\uC774 \uB2EE\uC544\uC11C \uAC19\uC774 \uC788\uC73C\uBA74 \uD3B8\uD55C\uB370, \uAC19\uC774 \uC788\uC73C\uBA74 \uC544\uBB34\uAC83\uB3C4 \uC548 \uD558\uAC8C \uB3FC\uC694."
      ],
      lens: {
        myLens: ["\uB098\uB294 \uC774 \uC0AC\uB78C\uC744 \uB0B4 \uAC70\uC6B8\uC774\uB77C\uACE0 \uC0DD\uAC01\uD574\uC694. \uADF8\uB798\uC11C \uC774 \uC0AC\uB78C\uC774 \uC090\uCE58\uBA74 \uB0B4\uAC00 \uBB58 \uC798\uBABB\uD55C \uAE30\uBD84\uC774 \uB4E4\uC5B4\uC694."],
        theirLens: ["\uC774 \uC0AC\uB78C\uC740 \uB098\uB97C \uB2E4 \uC548\uB2E4\uACE0 \uC0DD\uAC01\uD558\uB294\uB370, \uB098\uB294 \uC544\uC9C1 \uB9D0\uD558\uC9C0 \uC54A\uC740 \uAC8C \uC788\uC5B4\uC694."],
        translated: ['"\uB124\uAC00 \uB098 \uAC19\uB2E4\uACE0 \uC0DD\uAC01\uD558\uC9C0 \uB9D0\uACE0, \uC774\uBC88\uC5D4 \uB0B4 \uC598\uAE30\uB9CC \uB4E4\uC5B4\uC904\uB798\uC694."'],
        experiment: ['\uC774\uBC88 \uC8FC\uC5D0 \uD55C \uBC88\uC740 \uC704\uB85C\uB97C \uC548 \uD558\uACE0 \uC9C8\uBB38\uB9CC \uD574\uBCF4\uC138\uC694("\uADF8\uB798\uC11C \uC5B4\uB5BB\uAC8C \uD558\uACE0 \uC2F6\uC5B4\uC694?"). \uC11C\uB85C \uC704\uB85C\uB9CC \uD558\uBA74 \uC544\uBB34\uAC83\uB3C4 \uC6C0\uC9C1\uC774\uC9C0 \uC54A\uC544\uC694.']
      },
      usual: {
        point: [
          "\uCDE8\uD5A5\uB3C4 \uB9D0\uD22C\uB3C4 \uD654\uB098\uB294 \uC9C0\uC810\uAE4C\uC9C0 \uBE44\uC2B7\uD574\uC11C \uB300\uD654 \uC18D\uB3C4\uAC00 \uC544\uC8FC \uBE68\uB77C\uC694. \uB458\uC774 \uC788\uC73C\uBA74 \uC815\uBCF4\uAC00 \uB0A8\uB4E4\uBCF4\uB2E4 \uBE68\uB9AC \uB3CC\uC544\uC694.",
          "\uAC19\uC774 \uC788\uC73C\uBA74 \uC11C\uB85C\uC758 \uC598\uAE30\uB97C \uACC4\uC18D \uC774\uC5B4\uBC1B\uC544\uC11C \uB300\uD654\uAC00 \uB04A\uAE30\uC9C0 \uC54A\uC544\uC694. \uC606\uC5D0\uC11C \uB4E4\uC73C\uBA74 \uD63C\uC7A3\uB9D0 \uAC19\uC544\uC694."
        ],
        ban: [
          '"\uB098\uB3C4 \uADF8\uAC70 \uC54C\uC544"\uB85C \uC2DC\uC791\uD558\uB294 \uB9D0\uC740 \uC704\uB85C\uAC00 \uC544\uB2C8\uC5D0\uC694. \uC774 \uC0AC\uC774\uB294 \uACF5\uAC10\uACFC \uC790\uAE30 \uC598\uAE30\uAC00 \uC790\uC8FC \uB4A4\uC11E\uC5EC\uC694.',
          "\uB458 \uB2E4 \uC544\uB294 \uC0AC\uB78C \uC598\uAE30\uB97C \uD558\uBA74 \uC21C\uC2DD\uAC04\uC5D0 \uBD84\uC704\uAE30\uAC00 \uB0B4\uB824\uAC00\uC694. \uC774 \uC0AC\uC774\uB294 \uACF5\uD1B5 \uAD00\uC2EC\uC0AC\uAC00 \uB3C5\uC774 \uB420 \uB54C\uAC00 \uC788\uC5B4\uC694."
        ],
        cheat: [
          '\uB0B4 \uC598\uAE30\uB97C \uC7A0\uAE50 \uC811\uACE0 "\uADF8\uB798\uC11C \uB108\uB294 \uC9C0\uAE08 \uC5B4\uB5A4 \uAE30\uBD84\uC774\uC57C?"\uB77C\uACE0 \uBB3C\uC73C\uBA74 \uC774 \uC0AC\uC774\uB294 \uD655 \uAE4A\uC5B4\uC838\uC694.',
          "\uAC19\uC774 \uBB54\uAC00 \uACB0\uB860\uC744 \uB0B4\uC8FC\uB294 \uAC8C \uC81C\uC77C \uB3C4\uC6C0\uC774 \uB3FC\uC694. \uC774 \uC0AC\uC774\uB294 \uAC10\uC815 \uC815\uB9AC\uBCF4\uB2E4 \uAC19\uC774 \uC815\uB9AC\uD574\uC8FC\uB294 \uAC78 \uC88B\uC544\uD574\uC694."
        ],
        doTogether: ["\uAC19\uC774 \uACC4\uD68D \uC138\uC6CC\uC11C \uBB50 \uD558\uB098 \uB05D\uB0B4\uAE30(\uC815\uB9AC, \uC6B4\uB3D9 \uC778\uC99D, \uB2E4\uC774\uC5B4\uD2B8) \u2014 \uC11C\uB85C \uCCB4\uD06C\uD574\uC8FC\uBA74 \uC798 \uB3FC\uC694"],
        fightTogether: ["\uAC19\uC774 \uC1FC\uD551\uD558\uB294 \uAC83\uC774\uC694. \uCDE8\uD5A5\uC774 \uAC19\uC544\uC11C \uBB3C\uAC74\uC740 \uC798 \uACE0\uB974\uB294\uB370 \uC2DC\uAC04\uC774 \uB450 \uBC30\uB85C \uAC78\uB824\uC694."]
      },
      fight: {
        point: [
          "\uC2F8\uC6B0\uBA74 \uB458 \uB2E4 \uC544\uB294 \uBC29\uC2DD\uC73C\uB85C \uB54C\uB824\uC694. \uADF8\uB798\uC11C \uB9D0\uC774 \uC815\uD655\uD558\uAC8C \uC544\uD508 \uB370\uB85C \uAC00\uC694.",
          "\uC774 \uC0AC\uC774\uB294 \uC2F8\uC6C0\uBCF4\uB2E4 \uC11C\uB85C \uC870\uC6A9\uD788 \uC9C0\uCE58\uB294 \uCABD\uC774 \uBB38\uC81C\uC608\uC694. \uB2EE\uC544\uC11C \uC0C1\uB300\uAC00 \uC548 \uBCC0\uD558\uBA74 \uB098\uB3C4 \uBABB \uBCC0\uD574\uC694."
        ],
        ban: [
          '"\uB108\uB294 \uD56D\uC0C1 \uC774\uB798"\uB294 \uC774 \uC0AC\uC774\uC5D0\uC11C \uC81C\uC77C \uC544\uD508 \uB9D0\uC774\uC5D0\uC694. \uC11C\uB85C \uC81C\uC77C \uC798 \uC54C\uAE30 \uB54C\uBB38\uC5D0 \uC815\uD655\uD788 \uCC14\uB7EC\uC694.',
          '"\uB098\uB3C4 \uD798\uB4E4\uC5B4"\uB97C \uC0C1\uB300 \uC598\uAE30 \uC911\uAC04\uC5D0 \uAEBC\uB0B4\uBA74 \uC704\uB85C\uAC00 \uC0AC\uB77C\uC838\uC694. \uC774 \uC0AC\uC774\uB294 \uC21C\uC11C\uAC00 \uC608\uBBFC\uD574\uC694.'
        ],
        cheat: [
          '"\uB0B4\uAC00 \uC544\uAE4C \uB108\uD55C\uD14C \uD55C \uB9D0\uC774 \uB098\uB3C4 \uC544\uD320\uC5B4" \uC774\uB807\uAC8C \uB9D0\uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uBC14\uB85C \uD480\uB824\uC694.',
          '\uC0C1\uB300\uAC00 \uB098\uB791 \uAC19\uC740 \uBC29\uC2DD\uC73C\uB85C \uD654\uB0B4\uB294 \uAC78 \uC54C\uC544\uCC44\uACE0 "\uB108 \uC9C0\uAE08 \uB098\uB791 \uB611\uAC19\uC740 \uAC70 \uC54C\uC544?"\uB77C\uACE0 \uC6C3\uC73C\uBA74 \uC815\uB9AC\uB3FC\uC694.'
        ],
        doTogether: ["\uC2F8\uC6B4 \uB4A4\uC5D0 \uAC19\uC774 \uADF8 \uC598\uAE30\uB97C \uC815\uB9AC\uD574\uC11C \uC801\uC5B4\uBCF4\uAE30. \uB9D0\uB85C \uD558\uBA74 \uAC10\uC815\uC774 \uB07C\uB294\uB370 \uAE00\uB85C \uD558\uBA74 \uC815\uB9AC\uB3FC\uC694."],
        fightTogether: ["\uB204\uAC00 \uB354 \uD798\uB4E0\uC9C0 \uBE44\uAD50\uD558\uB294 \uAC83\uC774\uC694. \uC774 \uC0AC\uC774\uB294 \uBE44\uAD50\uAC00 \uC2DC\uC791\uB418\uBA74 \uC704\uB85C\uAC00 \uB05D\uB098\uC694."]
      },
      closer: {
        point: [
          "\uBE44\uC2B7\uD55C \uAC78 \uC88B\uC544\uD574\uC11C \uB9D0 \uBD99\uC774\uAE30 \uC26C\uC6B4 \uC0AC\uC774\uC608\uC694. \uCCAB \uB300\uD654\uAC00 \uAC00\uC7A5 \uD3B8\uD55C \uC720\uD615\uC774\uC5D0\uC694.",
          "\uAC19\uC774 \uC788\uC73C\uBA74 \uAE08\uBC29 \uCE5C\uD574\uC9C0\uB294\uB370 \uAE4A\uC5B4\uC9C0\uB294 \uB370\uB294 \uC2DC\uAC04\uC774 \uAC78\uB824\uC694. \uC544\uB294 \uAC8C \uB9CE\uC544\uB3C4 \uBE44\uBC00\uC774 \uC5C6\uC5B4\uC11C\uC608\uC694."
        ],
        ban: [
          "\uACF5\uD1B5\uC810\uB9CC \uC598\uAE30\uD558\uBA74 \uAE08\uBC29 \uC9C0\uB8E8\uD574\uC838\uC694. \uC774 \uC0AC\uC774\uB294 \uC11C\uB85C \uB2E4\uB978 \uC810\uC744 \uAEBC\uB0B4\uC57C \uAE4A\uC5B4\uC838\uC694.",
          "\uC0C1\uB300\uB97C \uB098\uCC98\uB7FC \uB300\uD558\uBA74 \uC120\uC744 \uB118\uC744 \uC218 \uC788\uC5B4\uC694. \uC774 \uC0AC\uC774\uB294 \uD3B8\uD558\uB2E4\uB294 \uC774\uC720\uB85C \uC120\uC744 \uB118\uAE30 \uC26C\uC6CC\uC694."
        ],
        cheat: [
          "\uB0B4\uAC00 \uB098\uB97C \uC5B4\uB5BB\uAC8C \uBCF4\uB294\uC9C0 \uC194\uC9C1\uD558\uAC8C \uC598\uAE30\uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uD655 \uAC00\uAE4C\uC6CC\uC838\uC694. \uB2EE\uC740 \uC0AC\uB78C\uB07C\uB9AC\uB294 \uADF8 \uC598\uAE30\uAC00 \uC798 \uD1B5\uD574\uC694.",
          '\uC11C\uB85C \uB2E4\uB978 \uC810 \uD558\uB098\uB97C \uBB3C\uC5B4\uBCF4\uC138\uC694("\uB098\uB294 \uC774\uAC8C \uC548 \uB418\uB294\uB370 \uB108\uB294 \uC5B4\uB54C?"). \uC774 \uC0AC\uC774\uB294 \uCC28\uC774\uC5D0\uC11C \uB300\uD654\uAC00 \uC0DD\uACA8\uC694.'
        ],
        doTogether: ["\uAC19\uC774 \uC88B\uC544\uD558\uB294 \uAC78 \uAE4A\uAC8C \uD30C\uAE30(\uD55C \uC7A5\uB974, \uD55C \uCDE8\uBBF8) \u2014 \uC774 \uC0AC\uC774\uB294 \uCDE8\uD5A5 \uB300\uD654\uB85C \uBD99\uC5B4\uC694"],
        fightTogether: ["\uCC98\uC74C\uBD80\uD130 \uC624\uB798\uB41C \uCE5C\uAD6C\uCC98\uB7FC \uB300\uD558\uB294 \uAC83\uC774\uC694. \uC774 \uC0AC\uC774\uB294 \uC18D\uB3C4\uAC00 \uBE60\uB974\uBA74 \uC624\uD788\uB824 \uBD80\uB2F4\uC774\uC5D0\uC694."]
      }
    },
    comfy: {
      key: "comfy",
      nickname: "\uC624\uB798\uB41C \uB2E8\uC9DD",
      tag: "\uD3B8\uD55C\uB370 \uAC00\uB054 \uC2EC\uC2EC\uD574\uC694",
      fit: [
        "\uD3B8\uD574\uC11C \uC544\uBB34\uAC83\uB3C4 \uC548 \uD574\uB3C4 \uB418\uB294 \uC0AC\uC774\uC608\uC694. \uADF8 \uD3B8\uD568\uC774 \uC624\uB798 \uAC00\uB294 \uD798\uC774\uC5D0\uC694.",
        "\uAC01\uC790 \uD560 \uC77C \uD558\uBA74\uC11C\uB3C4 \uC606\uC5D0 \uC788\uC73C\uBA74 \uC548\uC815\uB418\uB294 \uACB0\uC774\uC5D0\uC694."
      ],
      factBomb: [
        "\uB458\uC740 \uD3B8\uD574\uC11C \uC624\uB798 \uAC00\uB294\uB370, \uD3B8\uD55C \uAC8C \uC124\uB818\uC744 \uB300\uC2E0\uD558\uC9C0\uB294 \uC54A\uC544\uC694. \uADF8\uB798\uC11C \uAC00\uB054 \uB458 \uB2E4 \uC2EC\uC2EC\uD574\uD574\uC694.",
        "\uC774 \uC0AC\uC774\uB294 \uC2F8\uC6B8 \uC77C\uC774 \uBCC4\uB85C \uC5C6\uC5B4\uC694. \uB300\uC2E0 \uC11C\uB85C\uC5D0\uAC8C \uAE30\uB300\uB294 \uAC78 \uC78A\uC5B4\uC11C \uAD00\uACC4\uAC00 \uB290\uC2A8\uD574\uC838\uC694.",
        "\uC606\uC5D0\uC11C \uBCF4\uBA74 \uC81C\uC77C \uC548\uC815\uC801\uC778\uB370, \uB2F9\uC0AC\uC790\uB4E4\uC740 \uC774\uAC8C \uC560\uC815\uC778\uC9C0 \uC2B5\uAD00\uC778\uC9C0 \uAC00\uB054 \uD5F7\uAC08\uB824\uC694."
      ],
      lens: {
        myLens: ["\uB098\uB294 \uC774 \uC0AC\uB78C\uACFC \uC788\uC73C\uBA74 \uD3B8\uD574\uC11C \uB178\uB825\uC744 \uC548 \uD574\uC694. \uADF8\uAC8C \uC774 \uC0AC\uB78C\uD55C\uD14C\uB294 \uAD00\uC2EC \uC5C6\uC5B4 \uBCF4\uC774\uB294 \uBAA8\uC591\uC774\uC5D0\uC694."],
        theirLens: ["\uC774 \uC0AC\uB78C\uC740 \uB098\uD55C\uD14C \uB108\uBB34 \uD3B8\uD574\uC11C, \uC88B\uC544\uD558\uB294 \uAC74\uC9C0 \uADF8\uB0E5 \uC775\uC219\uD55C \uAC74\uC9C0 \uBAA8\uB974\uACA0\uB300\uC694."],
        translated: ['"\uD3B8\uD55C \uAC8C \uC88B\uC544\uC11C \uADF8\uB7EC\uB294 \uAC70\uC608\uC694. \uADF8\uB798\uB3C4 \uC2EC\uC2EC\uD558\uBA74 \uB9D0\uD574\uC918\uC694. \uB098\uB3C4 \uB178\uB825\uD560\uAC8C\uC694."'],
        experiment: ["\uC774\uBC88 \uC8FC\uC5D0 \uD55C \uBC88, \uD3C9\uC18C \uC548 \uD558\uB358 \uAC78 \uC81C\uC548\uD574\uBCF4\uC138\uC694. \uC774 \uC0AC\uC774\uB294 \uC0C8\uB85C\uC6C0\uC774 \uAD00\uACC4\uB97C \uC0B4\uB824\uC694."]
      },
      usual: {
        point: [
          "\uB458\uC774 \uC788\uC73C\uBA74 \uC544\uBB34\uAC83\uB3C4 \uC548 \uD574\uB3C4 \uC2DC\uAC04\uC774 \uC798 \uAC00\uC694. \uADF8\uB7F0\uB370 \uB9C9\uC0C1 \uBB58 \uD588\uB294\uC9C0 \uAE30\uC5B5\uC774 \uC548 \uB098\uC694.",
          "\uC11C\uB85C\uC758 \uC0DD\uD65C \uD328\uD134\uC744 \uC54C\uC544\uC11C \uAE30\uB2E4\uB824\uC918\uC694. \uADF8\uB798\uC11C \uC57D\uC18D \uC2DC\uAC04\uB3C4 \uC798 \uC548 \uD2C0\uC5B4\uC9C0\uACE0 \uB2E4\uD23C\uB3C4 \uC801\uC5B4\uC694."
        ],
        ban: [
          '"\uC6B0\uB9AC \uADF8\uB0E5 \uC774\uB807\uAC8C \uC9C0\uB0B4\uC790"\uB294 \uD3B8\uD55C \uB9D0\uC778\uB370, \uC0C1\uB300\uB294 \uD3EC\uAE30\uB85C \uB4E4\uC744 \uC218\uB3C4 \uC788\uC5B4\uC694.',
          "\uC544\uBB34 \uB9D0 \uC5C6\uC774 \uD3F0\uB9CC \uBCF4\uB294 \uC2DC\uAC04\uC774 \uAE38\uC5B4\uC9C0\uBA74 \uC774 \uC0AC\uC774\uB294 \uC870\uC6A9\uD788 \uBA40\uC5B4\uC838\uC694. \uD3B8\uD568\uACFC \uBB34\uAD00\uC2EC\uC740 \uC885\uC774 \uD55C \uC7A5 \uCC28\uC774\uC608\uC694."
        ],
        cheat: [
          '"\uB108\uB791 \uC788\uC5B4\uC11C \uC88B\uC558\uC5B4"\uB97C \uC544\uBB34 \uB9E5\uB77D \uC5C6\uC774 \uB9D0\uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uC624\uB798 \uAE30\uC5B5\uD574\uC694.',
          "\uC0C1\uB300\uAC00 \uC88B\uC544\uD558\uB294 \uAC78 \uB0B4\uAC00 \uBA3C\uC800 \uCC3E\uC544\uC11C \uC900\uBE44\uD574\uC8FC\uBA74 \uC774 \uC0AC\uC774\uB294 \uD655 \uBD99\uC5B4\uC694. \uD3B8\uD55C \uC0AC\uC774\uB77C \uC791\uC740 \uC900\uBE44\uAC00 \uC81C\uC77C \uCEE4\uC694."
        ],
        doTogether: ["\uAC19\uC774 \uB8E8\uD2F4 \uB9CC\uB4E4\uAE30(\uC8FC\uB9D0 \uC0B0\uCC45, \uAC19\uC740 \uC2DC\uAC04\uC5D0 \uCE74\uD398) \u2014 \uC774 \uC0AC\uC774\uB294 \uBC18\uBCF5\uC774 \uACE7 \uC560\uC815\uC774\uC5D0\uC694"],
        fightTogether: ["\uC544\uBB34 \uACC4\uD68D \uC5C6\uC774 \uD558\uB8E8 \uC885\uC77C \uC788\uB294 \uAC83\uC774\uC694. \uAC00\uB054\uC740 \uC774\uAC8C \uAD00\uACC4\uB97C \uC2EC\uC2EC\uD558\uAC8C \uB9CC\uB4E4\uC5B4\uC694."]
      },
      fight: {
        point: [
          "\uC774 \uC0AC\uC774\uB294 \uC798 \uC548 \uC2F8\uC6B0\uB294\uB370, \uC2F8\uC6B0\uBA74 \uC11C\uB85C \uC5B4\uC0C9\uD574\uC11C \uBE68\uB9AC \uB36E\uC5B4\uC694. \uADF8\uB798\uC11C \uAC19\uC740 \uAC8C \uACC4\uC18D \uC313\uC5EC\uC694.",
          "\uD654\uB97C \uC548 \uB0B4\uB294 \uB300\uC2E0 \uC11C\uB85C \uAC70\uB9AC\uB97C \uB46C\uC694. \uC774 \uC0AC\uC774\uB294 \uC2F8\uC6C0\uBCF4\uB2E4 \uAC11\uC790\uAE30 \uC870\uC6A9\uD574\uC9C0\uB294 \uAC8C \uC2E0\uD638\uC608\uC694."
        ],
        ban: [
          '"\uBCC4\uAC70 \uC544\uB2C8\uC57C"\uB85C \uB36E\uC73C\uBA74 \uC774 \uC0AC\uC774\uB294 \uB450 \uBC88 \uB2E4\uC2DC \uC548 \uAEBC\uB0B4\uC694. \uADF8\uAC8C \uC81C\uC77C \uC624\uB798 \uB0A8\uC544\uC694.',
          '\uC2F8\uC6B0\uB2E4\uAC00 "\uC6B0\uB9AC \uC6D0\uB798 \uC774\uB7F0 \uAC83\uB3C4 \uC544\uB2C8\uC796\uC544"\uB77C\uACE0 \uD558\uBA74 \uAD00\uACC4 \uC790\uCCB4\uAC00 \uD754\uB4E4\uB824\uC694.'
        ],
        cheat: [
          '"\uC544\uAE4C \uADF8\uAC70 \uB098\uB294 \uC880 \uAC78\uB838\uC5B4"\uB97C \uC2F8\uC6C0 \uC544\uB2CC \uD1A4\uC73C\uB85C \uAEBC\uB0B4\uBA74 \uC774 \uC0AC\uC774\uB294 \uC27D\uAC8C \uD480\uB824\uC694.',
          '\uBA3C\uC800 \uC5F0\uB77D\uD560 \uB54C "\uC6B0\uB9AC \uC774\uAC70 \uC815\uB9AC\uD558\uACE0 \uC2F6\uC5B4"\uB77C\uACE0 \uBAA9\uC801\uC744 \uB9D0\uD558\uBA74 \uBD80\uB2F4\uC774 \uC904\uC5B4\uC694.'
        ],
        doTogether: ["\uC2F8\uC6B4 \uB4A4\uC5D0 \uAC19\uC774 \uBC25 \uBA39\uC73C\uBA74\uC11C \uB2E4\uB978 \uC598\uAE30 \uD558\uAE30. \uC774 \uC0AC\uC774\uB294 \uBD84\uC704\uAE30 \uC804\uD658\uC774 \uC798 \uBA39\uD600\uC694."],
        fightTogether: ["\uC2F8\uC6B0\uACE0 \uAC01\uC790 \uC9D1\uC5D0 \uAC00\uB294 \uAC83\uC774\uC694. \uC774 \uC0AC\uC774\uB294 \uC2DC\uAC04\uC774 \uAE38\uC5B4\uC9C0\uBA74 \uADF8\uB0E5 \uC78A\uC5B4\uBC84\uB9AC\uACE0 \uC548 \uD480\uB824\uC694."]
      },
      closer: {
        point: [
          "\uAC19\uC774 \uC788\uC73C\uBA74 \uC5B4\uC0C9\uD558\uC9C0 \uC54A\uC544\uC11C \uAE08\uBC29 \uCE5C\uD574\uC9C0\uB294 \uC0AC\uC774\uC608\uC694. \uB300\uC2E0 \uC544\uC9C1 \uC11C\uB85C\uC758 \uC18D\uC598\uAE30\uB294 \uBAB0\uB77C\uC694.",
          "\uD3B8\uD558\uAC8C \uB9D0\uD560 \uC218 \uC788\uB294 \uAC8C \uC81C\uC77C \uD070 \uC7A5\uC810\uC774\uC5D0\uC694. \uC774 \uC0AC\uC774\uB294 \uB178\uB825 \uC5C6\uC774\uB3C4 \uAD00\uACC4\uAC00 \uC720\uC9C0\uB3FC\uC694."
        ],
        ban: [
          "\uD3B8\uD558\uB2E4\uACE0 \uD574\uC11C \uC544\uBB34 \uB9D0\uC774\uB098 \uD558\uBA74 \uC120\uC744 \uB118\uC5B4\uC694. \uC774 \uC0AC\uC774\uB294 \uD3B8\uD568\uC774 \uBB34\uB840\uAC00 \uB418\uAE30 \uC26C\uC6CC\uC694.",
          "\uAD00\uC2EC \uC5C6\uB294 \uCC99\uD558\uB294 \uAC8C \uC774 \uC0AC\uC774\uC758 \uBC84\uB987\uC774\uC5D0\uC694. \uADF8\uAC8C \uC0C1\uB300\uB97C \uC9C0\uCE58\uAC8C \uD574\uC694."
        ],
        cheat: [
          '\uC0C1\uB300 \uC598\uAE30\uC5D0 \uD55C \uBC88 \uB354 \uBB3C\uC5B4\uBCF4\uC138\uC694("\uADF8\uAC70 \uC5B4\uB5BB\uAC8C \uB41C \uAC70\uC57C?"). \uC774 \uC0AC\uC774\uB294 \uAD00\uC2EC \uD45C\uD604 \uD558\uB098\uB85C \uD655 \uAE4A\uC5B4\uC838\uC694.',
          "\uAC19\uC774 \uBB58 \uC2DC\uC791\uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uC624\uB798 \uAC00\uC694. \uD3B8\uD55C \uC0AC\uB78C\uACFC \uC0C8\uB85C \uC2DC\uC791\uD558\uB294 \uAC8C \uC81C\uC77C \uC798 \uB9DE\uC544\uC694."
        ],
        doTogether: ["\uAC19\uC774 \uC624\uB798 \uAC78\uB9AC\uB294 \uCDE8\uBBF8 \uD558\uB098 \uC2DC\uC791\uD558\uAE30 \u2014 \uC774 \uC0AC\uC774\uB294 \uB8E8\uD2F4\uC774 \uC0DD\uAE30\uBA74 \uB05D\uAE4C\uC9C0 \uAC00\uC694"],
        fightTogether: ["\uB458\uC774\uC11C\uB9CC \uC870\uC6A9\uD788 \uC788\uB294 \uAC83\uC774\uC694. \uC774 \uC0AC\uC774\uB294 \uB9D0\uD560 \uAC70\uB9AC\uAC00 \uC5C6\uC73C\uBA74 \uAE08\uBC29 \uD3F0\uC744 \uBD10\uC694."]
      }
    },
    rival: {
      key: "rival",
      nickname: "\uB3D9\uAC11 \uB77C\uC774\uBC8C",
      tag: "\uBE44\uC2B7\uD55C\uB370 \uC790\uAFB8 \uACA8\uB904\uC694",
      fit: [
        "\uBE44\uC2B7\uD55C \uC790\uB9AC\uC5D0\uC11C \uC2DC\uC791\uD574\uC11C \uC11C\uB85C\uB97C \uC81C\uC77C \uC798 \uC774\uD574\uD574\uC694. \uAC19\uC774 \uD558\uBA74 \uC18D\uB3C4\uAC00 \uBD99\uC5B4\uC694.",
        "\uC790\uADF9\uC774 \uB418\uB294 \uC0AC\uC774\uC608\uC694. \uD55C \uC0AC\uB78C\uC774 \uBB58 \uC2DC\uC791\uD558\uBA74 \uB2E4\uB978 \uC0AC\uB78C\uB3C4 \uAC19\uC774 \uC6C0\uC9C1\uC5EC\uC694."
      ],
      factBomb: [
        "\uB458\uC740 \uC0AC\uC774\uAC00 \uB098\uC05C \uAC8C \uC544\uB2C8\uB77C \uACC4\uC18D \uACA8\uB8E8\uB294 \uC911\uC774\uC5D0\uC694. \uADF8\uB798\uC11C \uCE5C\uD574\uC9C0\uBA74 \uC81C\uC77C \uB4E0\uB4E0\uD55C \uC0AC\uC774\uAC00 \uB3FC\uC694.",
        "\uBE44\uC2B7\uD55C \uAC78 \uAC16\uACE0 \uC788\uC5B4\uC11C \uC11C\uB85C\uB97C \uC81C\uC77C \uC798 \uC544\uB294\uB370, \uADF8\uB9CC\uD07C \uC778\uC815\uD558\uAE30\uAC00 \uC5B4\uB824\uC6CC\uC694.",
        "\uC774 \uC0AC\uC774\uB294 \uCE6D\uCC2C\uC744 \uC544\uB07C\uBA74 \uACC4\uC18D \uC5B4\uC0C9\uD558\uACE0, \uD55C \uBC88 \uC778\uC815\uD558\uBA74 \uD655 \uAC00\uAE4C\uC6CC\uC838\uC694."
      ],
      lens: {
        myLens: ["\uB098\uB294 \uC774 \uC0AC\uB78C\uC744 \uB77C\uC774\uBC8C\uC774\uB77C\uACE0 \uC0DD\uAC01\uD558\uB294\uB370, \uC774 \uC0AC\uB78C\uC740 \uADF8\uB0E5 \uCE5C\uAD6C\uB77C\uACE0 \uC0DD\uAC01\uD560 \uC218\uB3C4 \uC788\uC5B4\uC694."],
        theirLens: ["\uC774 \uC0AC\uB78C\uC774 \uC790\uAFB8 \uB098\uB791 \uBE44\uAD50\uD558\uB294 \uAC83 \uAC19\uC544\uC11C \uD53C\uACE4\uD55C\uB370, \uADF8\uAC8C \uC560\uC815\uC778 \uAC78 \uC54C\uAE34 \uD574\uC694."],
        translated: ['"\uB108 \uC798\uD55C \uAC70 \uB9DE\uC544. \uB098\uB3C4 \uADF8\uB807\uAC8C \uC0DD\uAC01\uD574." \u2014 \uC778\uC815 \uD55C\uB9C8\uB514\uAC00 \uC774 \uC0AC\uC774\uB97C \uBC14\uAFD4\uC694.'],
        experiment: ["\uC774\uBC88 \uC8FC\uC5D0 \uD55C \uBC88, \uC0C1\uB300\uAC00 \uC798\uD55C \uAC78 \uB9D0\uB85C \uC778\uC815\uD574\uBCF4\uC138\uC694. \uC774 \uC0AC\uC774\uB294 \uADF8 \uD55C \uBC88\uC73C\uB85C \uD310\uC774 \uBC14\uB00C\uC5B4\uC694."]
      },
      usual: {
        point: [
          "\uB9D0\uC774 \uC798 \uD1B5\uD558\uB294\uB370 \uC740\uADFC\uD788 \uBE44\uAD50\uAC00 \uC11E\uC5EC\uC694. \uADF8\uB798\uC11C \uB300\uD654\uAC00 \uC7AC\uBC0C\uC73C\uBA74\uC11C\uB3C4 \uC0B4\uC9DD \uAE34\uC7A5\uB3FC\uC694.",
          "\uAC19\uC740 \uAC78 \uC88B\uC544\uD574\uC11C \uAC19\uC774 \uAC00\uBA74 \uC7AC\uBC0C\uB294\uB370, \uAC01\uC790 \uC798\uD558\uB294 \uAC8C \uB2EC\uB77C\uC11C \uC790\uAFB8 \uD2F0\uAC00 \uB098\uC694."
        ],
        ban: [
          '"\uB108\uB294 \uC88B\uACA0\uB2E4" \uC774 \uB9D0\uC740 \uC774 \uC0AC\uC774\uC5D0\uC11C \uCE6D\uCC2C\uC73C\uB85C \uC548 \uB4E4\uB824\uC694. \uBE44\uAD50\uB85C \uB4E4\uB824\uC694.',
          "\uC0C1\uB300\uAC00 \uC798\uD55C \uAC78 \uD758\uB9AC\uB4EF \uB118\uAE30\uBA74 \uC774 \uC0AC\uC774\uB294 \uADF8\uAC78 \uC624\uB798 \uAE30\uC5B5\uD574\uC694. \uC778\uC815\uC744 \uC544\uB07C\uBA74 \uAD00\uACC4\uAC00 \uC2DD\uC5B4\uC694."
        ],
        cheat: [
          '\uC0C1\uB300\uAC00 \uC798\uD55C \uAC78 \uAD6C\uCCB4\uC801\uC73C\uB85C \uB9D0\uD574\uC8FC\uC138\uC694("\uADF8\uAC70 \uB108\uBC16\uC5D0 \uBABB \uD574"). \uC774 \uC0AC\uC774\uB294 \uADF8 \uD55C\uB9C8\uB514\uB85C \uC644\uC804\uD788 \uB2EC\uB77C\uC838\uC694.',
          "\uAC19\uC774 \uC774\uAE30\uB294 \uD310\uC744 \uB9CC\uB4E4\uC5B4\uBCF4\uC138\uC694(\uAC19\uC774 \uD300, \uAC19\uC774 \uBAA9\uD45C). \uC774 \uC0AC\uC774\uB294 \uD3B8\uC744 \uBA39\uC73C\uBA74 \uCD5C\uAC15\uC774 \uB3FC\uC694."
        ],
        doTogether: ["\uAC19\uC774 \uD300\uC73C\uB85C \uBB58 \uD558\uB294 \uAC83(\uBCF4\uB4DC\uAC8C\uC784 \uD300\uC804, \uACF5\uBAA8\uC804, \uC6B4\uB3D9) \u2014 \uC774 \uC0AC\uC774\uB294 \uD611\uC5C5\uC5D0\uC11C \uBE5B\uB098\uC694"],
        fightTogether: ["\uAC19\uC740 \uBAA9\uD45C\uB97C \uAC01\uC790 \uD558\uB294 \uAC83\uC774\uC694. \uC774 \uC0AC\uC774\uB294 \uACBD\uC7C1\uC73C\uB85C \uB3CC\uBCC0\uD558\uBA74 \uAC10\uC815\uC774 \uC0C1\uD574\uC694."]
      },
      fight: {
        point: [
          "\uC2F8\uC6B0\uBA74 \uC11C\uB85C \uB17C\uB9AC\uB85C \uC774\uAE30\uB824 \uD574\uC694. \uADF8\uB798\uC11C \uAC10\uC815\uC740 \uC548 \uB0A8\uB294\uB370 \uC790\uC874\uC2EC\uC774 \uB0A8\uC544\uC694.",
          "\uC774 \uC0AC\uC774\uB294 \uC0AC\uACFC\uBCF4\uB2E4 \uC778\uC815\uC774 \uC5B4\uB824\uC6CC\uC694. \uADF8\uB798\uC11C \uC2F8\uC6C0\uC774 \uAE38\uAC8C \uAC00\uC694."
        ],
        ban: [
          '"\uADF8\uB798\uC11C \uB124\uAC00 \uBB58 \uC548\uB2E4\uACE0" \uC774 \uB9D0\uC740 \uC774 \uC0AC\uC774\uC5D0\uC11C \uC81C\uC77C \uC624\uB798 \uB0A8\uC544\uC694. \uC2E4\uB825\uC73C\uB85C \uB204\uB974\uB294 \uB9D0\uC740 \uAE08\uC9C0\uC608\uC694.',
          "\uC2F8\uC6B0\uB2E4\uAC00 \uC0C1\uB300 \uB2E8\uC810\uC744 \uC815\uD655\uD788 \uCC0C\uB974\uBA74 \uD68C\uBCF5\uC774 \uC5B4\uB824\uC6CC\uC694. \uC774 \uC0AC\uC774\uB294 \uC11C\uB85C \uC544\uB294 \uAC8C \uB108\uBB34 \uB9CE\uC544\uC694."
        ],
        cheat: [
          '"\uB124 \uB9D0\uC774 \uB9DE\uB294 \uBD80\uBD84\uC774 \uC788\uC5B4"\uB97C \uBA3C\uC800 \uB9D0\uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uBC14\uB85C \uB204\uADF8\uB7EC\uC838\uC694.',
          '\uC2F8\uC6C0\uC5D0\uC11C \uC774\uAE30\uB824\uB294 \uAC78 \uD55C \uBC88 \uB0B4\uB824\uB193\uACE0 "\uB098 \uC774\uAC70 \uC9C4\uC9DC \uAD81\uAE08\uD574\uC11C \uADF8\uB798"\uB77C\uACE0 \uD558\uBA74 \uB300\uD654\uAC00 \uBC14\uB00C\uC5B4\uC694.'
        ],
        doTogether: ["\uC2F8\uC6B4 \uB4A4\uC5D0 \uAC19\uC774 \uBB58 \uB9DE\uCDB0\uBCF4\uAE30(\uB808\uC2DC\uD53C, \uACC4\uD68D). \uC774 \uC0AC\uC774\uB294 \uAC19\uC774 \uB9DE\uCD94\uB2E4 \uBCF4\uBA74 \uD480\uB824\uC694."],
        fightTogether: ["\uB204\uAC00 \uB9DE\uB294\uC9C0 \uB05D\uAE4C\uC9C0 \uAC00\uB294 \uAC83\uC774\uC694. \uC774 \uC0AC\uC774\uB294 \uACB0\uB860\uC774 \uB098\uB3C4 \uAC10\uC815\uC774 \uB0A8\uC544\uC694."]
      },
      closer: {
        point: [
          "\uBE44\uC2B7\uD55C \uC0AC\uB78C\uC774\uB77C \uB9D0 \uBD99\uC774\uAE30 \uC27D\uACE0, \uCCAB \uB300\uD654\uBD80\uD130 \uD2F0\uD0A4\uD0C0\uCE74\uAC00 \uB3FC\uC694.",
          "\uC11C\uB85C \uB2E4\uB978 \uC810\uC774 \uBD84\uBA85\uD574\uC11C \uBC30\uC6B8 \uAC8C \uB9CE\uC740 \uC0AC\uC774\uC608\uC694. \uC778\uC815\uB9CC \uD558\uBA74 \uC81C\uC77C \uBE60\uB974\uAC8C \uAC00\uAE4C\uC6CC\uC838\uC694."
        ],
        ban: [
          "\uCC98\uC74C\uBD80\uD130 \uC544\uB294 \uCC99\uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uBC14\uB85C \uB2EB\uD600\uC694. \uC778\uC815\uD560 \uAC74 \uC778\uC815\uD574\uC57C \uBB38\uC774 \uC5F4\uB824\uC694.",
          "\uC740\uADFC\uD55C \uBE44\uAD50\uB97C \uB18D\uB2F4\uC73C\uB85C \uB358\uC9C0\uBA74 \uC774 \uC0AC\uC774\uB294 \uC624\uB798 \uAE30\uC5B5\uD574\uC694."
        ],
        cheat: [
          '\uC0C1\uB300\uAC00 \uC798\uD558\uB294 \uAC78 \uBB3C\uC5B4\uBCF4\uC138\uC694("\uC774\uAC70 \uC5B4\uB5BB\uAC8C \uD558\uB294 \uAC70\uC57C?"). \uC774 \uC0AC\uC774\uB294 \uBC30\uC6B0\uB294 \uC790\uC138\uC5D0 \uC57D\uD574\uC694.',
          "\uB0B4\uAC00 \uBABB\uD558\uB294 \uAC78 \uC194\uC9C1\uD558\uAC8C \uB9D0\uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uD655 \uAC00\uAE4C\uC6CC\uC838\uC694. \uC644\uBCBD\uD55C \uCC99\uC740 \uD1B5\uD558\uC9C0 \uC54A\uC544\uC694."
        ],
        doTogether: ["\uAC19\uC774 \uC0C8\uB85C\uC6B4 \uAC78 \uBC30\uC6B0\uAE30(\uD074\uB798\uC2A4, \uC6B4\uB3D9) \u2014 \uC774 \uC0AC\uC774\uB294 \uAC19\uC774 \uBC30\uC6B0\uBA74 \uBE60\uB974\uAC8C \uBD99\uC5B4\uC694"],
        fightTogether: ["\uCC98\uC74C\uBD80\uD130 \uC2B9\uBD80\uB97C \uAC70\uB294 \uAC83\uC774\uC694. \uC774 \uC0AC\uC774\uB294 \uCCAB \uB9CC\uB0A8\uC5D0\uC11C \uACBD\uC7C1\uD558\uBA74 \uADF8\uAC8C \uC624\uB798 \uB0A8\uC544\uC694."]
      }
    },
    pushpull: {
      key: "pushpull",
      nickname: "\uBC00\uB2F9\uC758 \uC815\uC11D",
      tag: "\uB2F9\uAE30\uBA74 \uBC00\uACE0 \uBC00\uBA74 \uB2F9\uACA8\uC694",
      fit: [
        "\uAC00\uAE4C\uC6CC\uC84C\uB2E4 \uBA40\uC5B4\uC84C\uB2E4 \uD574\uB3C4 \uACB0\uAD6D \uB2E4\uC2DC \uB3CC\uC544\uC624\uB294 \uC0AC\uC774\uC608\uC694. \uADF8 \uC655\uBCF5\uC774 \uC774 \uAD00\uACC4\uC758 \uD328\uD134\uC774\uC5D0\uC694.",
        "\uC11C\uB85C\uB97C \uC544\uAEF4\uC11C \uD55C \uBC1C\uC529 \uBB3C\uB7EC\uB098\uB294 \uCABD\uC774\uB77C, \uC120\uC744 \uB118\uC9C0 \uC54A\uB294 \uD3B8\uC548\uD568\uC774 \uC788\uC5B4\uC694."
      ],
      factBomb: [
        "\uB458\uC740 \uD655\uC2E4\uD788 \uB04C\uB9AC\uB294\uB370 \uC11C\uB85C \uD0C0\uC774\uBC0D\uC774 \uC548 \uB9DE\uC544\uC694. \uD55C \uC0AC\uB78C\uC774 \uB2E4\uAC00\uAC00\uBA74 \uD55C \uC0AC\uB78C\uC774 \uBB3C\uB7EC\uB098\uC694.",
        "\uC774 \uC0AC\uC774\uB294 \uAC10\uC815\uC774 \uC5C6\uB294 \uAC8C \uC544\uB2C8\uB77C \uD45C\uD604 \uD0C0\uC774\uBC0D\uC774 \uACC4\uC18D \uC5C7\uAC08\uB824\uC694.",
        "\uAC00\uAE4C\uC6CC\uC9C0\uB294 \uC21C\uAC04 \uD55C \uC0AC\uB78C\uC774 \uD55C \uBC1C \uBE7C\uB294 \uD328\uD134\uC774 \uBC18\uBCF5\uB3FC\uC694. \uADF8\uAC8C \uC774 \uAD00\uACC4\uC758 \uD328\uD134\uC774\uC5D0\uC694."
      ],
      lens: {
        myLens: ["\uB098\uB294 \uB2E4\uAC00\uAC00\uB294\uB370 \uC774 \uC0AC\uB78C\uC774 \uBB3C\uB7EC\uB098\uB2C8\uAE4C \uB354 \uB9E4\uB2EC\uB9AC\uAC8C \uB3FC\uC694. \uADF8\uAC8C \uBC18\uBCF5\uB418\uB294 \uAC8C \uB098\uB3C4 \uC9C0\uCCD0\uC694."],
        theirLens: ["\uC774 \uC0AC\uB78C\uC774 \uAC11\uC790\uAE30 \uD655 \uB2E4\uAC00\uC624\uBA74 \uBD80\uB2F4\uC2A4\uB7EC\uC6CC\uC11C \uD55C \uBC1C \uBE7C\uAC8C \uB3FC\uC694. \uC2EB\uC740 \uAC74 \uC544\uB2C8\uC5D0\uC694."],
        translated: ['"\uB098 \uC9C0\uAE08 \uBB3C\uB7EC\uB098\uB294 \uAC8C \uC2EB\uC5B4\uC11C\uAC00 \uC544\uB2C8\uC5D0\uC694. \uC870\uAE08\uB9CC \uCC9C\uCC9C\uD788 \uAC00\uB3C4 \uB3FC\uC694."'],
        experiment: ["\uC774\uBC88 \uC8FC\uC5D0\uB294 \uB0B4\uAC00 \uBA3C\uC800 \uC5F0\uB77D\uD558\uC9C0 \uC54A\uACE0 \uAE30\uB2E4\uB824\uBCF4\uC138\uC694. \uC774 \uC0AC\uC774\uB294 \uD55C \uBC88 \uBE44\uC6CC\uC57C \uC0C1\uB300\uAC00 \uC6C0\uC9C1\uC5EC\uC694."]
      },
      usual: {
        point: [
          "\uB300\uD654\uAC00 \uC774\uC5B4\uC9C0\uB2E4\uAC00 \uAC11\uC790\uAE30 \uB04A\uAE30\uB294 \uAD6C\uAC04\uC774 \uC788\uC5B4\uC694. \uADF8\uAC8C \uC624\uD788\uB824 \uACC4\uC18D \uC2E0\uACBD \uC4F0\uC774\uAC8C \uB9CC\uB4E4\uC5B4\uC694.",
          "\uAC19\uC774 \uC788\uC73C\uBA74 \uC7AC\uBC0C\uB294\uB370, \uD5E4\uC5B4\uC9C8 \uB54C \uC560\uB9E4\uD558\uAC8C \uB05D\uB098\uC11C \uC9D1\uC5D0 \uC640\uC11C\uB3C4 \uACC4\uC18D \uC0DD\uAC01\uB098\uC694."
        ],
        ban: [
          '"\uC694\uC998 \uC65C \uC774\uB798"\uB97C \uD655\uC778\uD558\uB4EF \uBB3C\uC73C\uBA74 \uC774 \uC0AC\uC774\uB294 \uB354 \uBB3C\uB7EC\uB098\uC694. \uC774 \uC0AC\uC774\uB294 \uD655\uC778\uBCF4\uB2E4 \uC5EC\uBC31\uC774 \uC798 \uBA39\uD600\uC694.',
          "\uB2F5\uC7A5 \uC18D\uB3C4\uB85C \uC560\uC815\uC744 \uC7AC\uB294 \uB9D0\uC740 \uC774 \uC0AC\uC774\uC5D0\uC11C \uC81C\uC77C \uC704\uD5D8\uD574\uC694."
        ],
        cheat: [
          "\uBA3C\uC800 \uC5F0\uB77D\uC744 \uC904\uC774\uBA74 \uC0C1\uB300\uAC00 \uBA3C\uC800 \uC640\uC694. \uC774 \uC0AC\uC774\uB294 \uAC70\uB9AC \uC870\uC808\uC774 \uC81C\uC77C \uC13C \uBB34\uAE30\uC608\uC694.",
          "\uB9CC\uB0A8\uC774 \uB05D\uB0A0 \uB54C \uB2E4\uC74C \uC57D\uC18D\uC744 \uAD6C\uCCB4\uC801\uC73C\uB85C \uC7A1\uC73C\uBA74 \uC774 \uC0AC\uC774\uB294 \uC548\uC815\uB3FC\uC694. \uC560\uB9E4\uD55C \uB9C8\uBB34\uB9AC\uAC00 \uBC00\uB2F9\uC744 \uB9CC\uB4E4\uC5B4\uC694."
        ],
        doTogether: ["\uAC19\uC774 \uC624\uB798 \uAC78\uB9AC\uB294 \uAC78 \uD558\uAE30(\uC804\uC2DC, \uB4DC\uB77C\uC774\uBE0C) \u2014 \uC774 \uC0AC\uC774\uB294 \uC2DC\uAC04\uC774 \uAE38\uC5B4\uC57C \uB9C8\uC74C\uC774 \uC5F4\uB824\uC694"],
        fightTogether: ["\uB9CC\uB098\uC11C \uAC01\uC790 \uB2E4\uB978 \uAC78 \uD558\uB294 \uAC83\uC774\uC694. \uC774 \uC0AC\uC774\uB294 \uC560\uB9E4\uD55C \uC2DC\uAC04\uC774 \uC81C\uC77C \uBD88\uC548\uD558\uAC8C \uB9CC\uB4E4\uC5B4\uC694."]
      },
      fight: {
        point: [
          "\uC2F8\uC6B0\uBA74 \uD55C \uC0AC\uB78C\uC740 \uB2E4\uAC00\uAC00\uACE0 \uD55C \uC0AC\uB78C\uC740 \uB2EB\uC544\uC694. \uADF8\uB798\uC11C \uB05D\uB09C \uAC83 \uAC19\uC544\uB3C4 \uACC4\uC18D \uC774\uC5B4\uC838\uC694.",
          '\uC774 \uC0AC\uC774\uB294 \uC2F8\uC6C0 \uC790\uCCB4\uBCF4\uB2E4 "\uB204\uAC00 \uBA3C\uC800 \uC5F0\uB77D\uD558\uB098"\uAC00 \uC9C4\uC9DC \uC2F8\uC6C0\uC774\uC5D0\uC694.'
        ],
        ban: [
          '"\uC5F0\uB77D\uD558\uC9C0 \uB9C8"\uB294 \uC774 \uC0AC\uC774\uC5D0\uC11C \uC81C\uC77C \uC13C \uB9D0\uC774\uC5D0\uC694. \uADF8\uB7F0\uB370 \uC9C4\uC9DC\uB85C \uC624\uB798 \uB0A8\uC544\uC694.',
          '\uC2F8\uC6B0\uB2E4\uAC00 "\uB124\uAC00 \uC6D0\uB798 \uADF8\uB798"\uB85C \uC0C1\uB300 \uC131\uACA9\uC744 \uC815\uB9AC\uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uBB38\uC744 \uB2EB\uC544\uC694.'
        ],
        cheat: [
          '\uBA3C\uC800 \uC5F0\uB77D\uD558\uB418 \uC544\uBB34 \uC77C \uC5C6\uB358 \uAC83\uCC98\uB7FC \uD558\uC9C0 \uB9D0\uACE0 "\uC544\uAE4C \uC598\uAE30 \uC880 \uB354 \uD558\uACE0 \uC2F6\uC5C8\uC5B4"\uB85C \uC5F4\uBA74 \uC798 \uD480\uB824\uC694.',
          '\uC2F8\uC6C0 \uC911\uC5D0 "\uB098 \uC9C0\uAE08 \uB110 \uB193\uCE58\uACE0 \uC2F6\uC9C0 \uC54A\uC544"\uB77C\uACE0 \uD55C \uBC88\uB9CC \uB9D0\uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uBC14\uB85C \uD480\uB824\uC694.'
        ],
        doTogether: ["\uC2F8\uC6B4 \uB4A4\uC5D0 \uC9E7\uAC8C \uB9CC\uB098\uC11C \uC5BC\uAD74 \uBCF4\uACE0 \uC598\uAE30\uD558\uAE30. \uC774 \uC0AC\uC774\uB294 \uBB38\uC790\uB85C\uB294 \uC808\uB300 \uC548 \uD480\uB824\uC694."],
        fightTogether: ["\uC2F8\uC6B0\uACE0 \uC5F0\uB77D\uC744 \uB04A\uB294 \uAC83\uC774\uC694. \uC774 \uC0AC\uC774\uB294 \uB04A\uB294 \uC2DC\uAC04\uC774 \uAE38\uC5B4\uC9C8\uC218\uB85D \uB2E4\uC2DC \uC787\uAE30 \uC5B4\uB824\uC6CC\uC838\uC694."]
      },
      closer: {
        point: [
          "\uB04C\uB9BC\uC740 \uD655\uC2E4\uD55C\uB370 \uC544\uC9C1 \uC11C\uB85C \uC18D\uC744 \uC548 \uBCF4\uC5EC\uC918\uC694. \uADF8\uB798\uC11C \uACC4\uC18D \uAD81\uAE08\uD574\uC838\uC694.",
          "\uB300\uD654\uAC00 \uAE4A\uC5B4\uC84C\uB2E4\uAC00 \uAC11\uC790\uAE30 \uAC00\uBCBC\uC6CC\uC9C0\uB294 \uD328\uD134\uC774 \uBC18\uBCF5\uB3FC\uC694. \uADF8\uAC8C \uC774 \uAD00\uACC4\uC758 \uB9E4\uB825\uC774\uC5D0\uC694."
        ],
        ban: [
          "\uB108\uBB34 \uBE68\uB9AC \uD655\uC2E4\uD574\uC9C0\uB824\uACE0 \uD558\uBA74 \uC0C1\uB300\uAC00 \uBB3C\uB7EC\uB098\uC694. \uC774 \uC0AC\uC774\uB294 \uC18D\uB3C4 \uC870\uC808\uC774 \uC804\uBD80\uC608\uC694.",
          "\uC9C8\uD22C\uB97C \uD45C\uD604\uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uC88B\uC544\uD558\uBA74\uC11C\uB3C4 \uBD80\uB2F4\uC744 \uB290\uAEF4\uC694."
        ],
        cheat: [
          "\uB0B4\uAC00 \uBA3C\uC800 \uC57D\uD55C \uBAA8\uC2B5\uC744 \uBCF4\uC774\uBA74 \uC774 \uC0AC\uC774\uB294 \uD655 \uC5F4\uB824\uC694. \uAC15\uD55C \uCC99\uC740 \uC774 \uAD00\uACC4\uC5D0\uC11C \uB3C5\uC774\uC5D0\uC694.",
          "\uC791\uC740 \uC57D\uC18D\uC744 \uC9C0\uD0A4\uB294 \uAC8C \uC774 \uC0AC\uC774\uB77C \uC81C\uC77C \uCEE4\uC694. \uB9D0\uBCF4\uB2E4 \uC57D\uC18D \uC774\uD589\uC774 \uC2E0\uB8B0\uB97C \uB9CC\uB4E4\uC5B4\uC694."
        ],
        doTogether: ["\uAC19\uC774 \uC870\uC6A9\uD55C \uB370\uC11C \uC624\uB798 \uC788\uAE30 \u2014 \uC774 \uC0AC\uC774\uB294 \uC5B4\uC0C9\uD568\uC744 \uB118\uACA8\uC57C \uAC00\uAE4C\uC6CC\uC838\uC694"],
        fightTogether: ["\uB9CC\uB0A8\uC744 \uC790\uC8FC \uC7A1\uB294 \uAC83\uC774\uC694. \uC774 \uC0AC\uC774\uB294 \uAC04\uACA9\uC774 \uC788\uC5B4\uC57C \uB9C8\uC74C\uC774 \uCEE4\uC838\uC694."]
      }
    },
    tension: {
      key: "tension",
      nickname: "\uC740\uADFC\uD788 \uB2F9\uAE30\uB294 \uC0AC\uC774",
      tag: "\uD2F0\uB294 \uC548 \uB098\uB294\uB370 \uC2E0\uACBD \uC4F0\uC5EC\uC694",
      fit: [
        "\uC544\uC9C1 \uC11C\uBA39\uD574\uB3C4 \uD55C \uBC88 \uB300\uD654\uAC00 \uD2B8\uC774\uBA74 \uC624\uB798 \uAC00\uB294 \uC0AC\uC774\uC608\uC694.",
        "\uC11C\uB85C \uC2E0\uACBD \uC4F0\uB294 \uAC8C \uC788\uC5B4\uC11C \uC870\uC2EC\uC2A4\uB7EC\uC6B4 \uAC70\uC608\uC694. \uADF8 \uB9C8\uC74C\uC774 \uACB0\uAD6D \uB9D0\uB85C \uB098\uC640\uC694."
      ],
      factBomb: [
        "\uB458\uC740 \uD2F0\uB97C \uC548 \uB0B4\uB294\uB370 \uC11C\uB85C \uC2E0\uACBD \uC4F0\uACE0 \uC788\uC5B4\uC694. \uADF8\uAC8C \uC81C\uC77C \uC624\uB798 \uAC00\uC694.",
        "\uC774 \uC0AC\uC774\uB294 \uAC89\uC73C\uB85C\uB294 \uC544\uBB34 \uC77C \uC5C6\uB294\uB370, \uC5F0\uB77D \uD55C \uBC88\uC5D0 \uD558\uB8E8\uAC00 \uBC14\uB00C\uC5B4\uC694.",
        "\uC11C\uB85C \uB2E4\uB978 \uACB0\uC774\uB77C \uBD80\uB52A\uD790 \uC77C\uC774 \uC5C6\uB294\uB370, \uADF8\uAC8C \uC624\uD788\uB824 \uAE34\uC7A5\uC744 \uB9CC\uB4E4\uC5B4\uC694."
      ],
      lens: {
        myLens: ["\uB098\uB294 \uC774 \uC0AC\uB78C\uD55C\uD14C \uAD00\uC2EC \uC788\uB294 \uAC78 \uD2F0 \uC548 \uB0B4\uB824\uACE0 \uB178\uB825\uD558\uB294\uB370, \uADF8\uAC8C \uC624\uD788\uB824 \uC5B4\uC0C9\uD574 \uBCF4\uC77C \uC218 \uC788\uC5B4\uC694."],
        theirLens: ["\uC774 \uC0AC\uB78C\uC740 \uB098\uD55C\uD14C \uBCC4 \uAD00\uC2EC \uC5C6\uB294 \uAC83 \uAC19\uC740\uB370, \uAC00\uB054 \uD655 \uB2E4\uAC00\uC640\uC11C \uD5F7\uAC08\uB824\uC694."],
        translated: ['"\uAD00\uC2EC \uC5C6\uC5B4 \uBCF4\uC774\uB824\uACE0 \uD55C \uAC70\uC608\uC694. \uC0AC\uC2E4\uC740 \uACC4\uC18D \uC2E0\uACBD \uC4F0\uC600\uC5B4\uC694."'],
        experiment: ["\uC774\uBC88 \uC8FC\uC5D0 \uD55C \uBC88, \uAD00\uC2EC\uC744 \uC228\uAE30\uC9C0 \uB9D0\uACE0 \uADF8\uB300\uB85C \uD45C\uD604\uD574\uBCF4\uC138\uC694. \uC774 \uC0AC\uC774\uB294 \uD2F0\uB97C \uB0B4\uC57C \uC2DC\uC791\uB3FC\uC694."]
      },
      usual: {
        point: [
          "\uB300\uD654\uAC00 \uC740\uADFC\uD788 \uC774\uC5B4\uC838\uC694. \uBCC4\uAC70 \uC544\uB2CC \uC598\uAE30\uC778\uB370 \uACC4\uC18D \uB9AC\uC561\uC158\uC774 \uBD99\uC5B4\uC694.",
          "\uAC19\uC774 \uC788\uC73C\uBA74 \uC5B4\uC0C9\uD558\uC9C0\uB294 \uC54A\uC740\uB370, \uD55C \uBC88\uC529 \uB9D0\uC774 \uB04A\uAE30\uBA74 \uADF8 \uC21C\uAC04\uC774 \uAE38\uAC8C \uB290\uAEF4\uC838\uC694."
        ],
        ban: [
          "\uAD00\uC2EC \uC5C6\uB294 \uCC99\uC744 \uC624\uB798 \uD558\uBA74 \uC0C1\uB300\uB294 \uC9C4\uC9DC\uB85C \uAD00\uC2EC \uC5C6\uB294 \uC904 \uC54C\uACE0 \uC815\uB9AC\uD574\uC694.",
          '"\uC6B0\uB9AC \uBCC4\uB85C \uC548 \uCE5C\uD558\uC796\uC544" \uAC19\uC740 \uC120 \uAE0B\uB294 \uB18D\uB2F4\uC740 \uC774 \uC0AC\uC774\uC5D0\uC120 \uAE08\uC9C0\uC608\uC694.'
        ],
        cheat: [
          '\uC791\uC740 \uAD00\uC2EC \uD558\uB098\uB97C \uD2F0 \uB0B4\uBCF4\uC138\uC694("\uADF8\uAC70 \uB108 \uC88B\uC544\uD55C\uB2E4\uACE0 \uB4E4\uC5C8\uC5B4"). \uC774 \uC0AC\uC774\uB294 \uADF8 \uD55C\uB9C8\uB514\uB85C \uBC29\uD5A5\uC774 \uC815\uD574\uC838\uC694.',
          "\uAC19\uC774 \uD560 \uC77C\uC744 \uD558\uB098 \uB9CC\uB4E4\uC5B4\uB450\uBA74 \uC774 \uC0AC\uC774\uB294 \uC790\uC5F0\uC2A4\uB7FD\uAC8C \uC774\uC5B4\uC838\uC694. \uB300\uD654\uBCF4\uB2E4 \uC57D\uC18D\uC774 \uC798 \uBA39\uD600\uC694."
        ],
        doTogether: ["\uAC19\uC774 \uBB58 \uC900\uBE44\uD558\uB294 \uC77C(\uC120\uBB3C \uACE0\uB974\uAE30, \uBAA8\uC784 \uC900\uBE44) \u2014 \uC774 \uC0AC\uC774\uB294 \uBAA9\uC801\uC774 \uC788\uC5B4\uC57C \uD3B8\uD574\uC838\uC694"],
        fightTogether: ["\uB458\uC774\uC11C\uB9CC \uC5B4\uC0C9\uD558\uAC8C \uC788\uB294 \uAC83\uC774\uC694. \uC774 \uC0AC\uC774\uB294 \uB300\uD654 \uC18C\uC7AC\uAC00 \uC5C6\uC73C\uBA74 \uAE08\uBC29 \uBA48\uCDB0\uC694."]
      },
      fight: {
        point: [
          "\uC774 \uC0AC\uC774\uB294 \uC798 \uC548 \uC2F8\uC6B0\uB294\uB370, \uD55C \uBC88 \uC5B4\uAE0B\uB098\uBA74 \uC11C\uB85C \uC870\uC6A9\uD788 \uAC70\uB9AC\uB97C \uB46C\uC694.",
          "\uC2F8\uC6B0\uBA74 \uB9D0\uC774 \uC9E7\uC544\uC838\uC694. \uADF8 \uC9E7\uC740 \uB9D0\uC774 \uC81C\uC77C \uC624\uB798 \uB0A8\uC544\uC694."
        ],
        ban: [
          '"\uC544\uBB34\uAC83\uB3C4 \uC544\uB2C8\uC57C"\uB85C \uB36E\uC73C\uBA74 \uC774 \uC0AC\uC774\uB294 \uB2E4\uC2DC \uC548 \uBB3C\uC5B4\uBD10\uC694.',
          "\uC2F8\uC6B4 \uB4A4\uC5D0 \uD3C9\uC18C\uCC98\uB7FC \uB300\uD558\uBA74 \uC0C1\uB300\uB294 \uB118\uC5B4\uAC04 \uC904 \uC54C\uC9C0\uB9CC \uC0AC\uC2E4 \uC548 \uB118\uC5B4\uAC14\uC5B4\uC694."
        ],
        cheat: [
          '"\uC544\uAE4C \uADF8\uAC70 \uB098\uB294 \uC880 \uC2E0\uACBD \uC4F0\uC600\uC5B4"\uB77C\uACE0 \uB2F4\uBC31\uD558\uAC8C \uB9D0\uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uBC14\uB85C \uD480\uB824\uC694.',
          "\uBA3C\uC800 \uC5F0\uB77D\uD560 \uB54C \uC774\uC720\uB97C \uB9CC\uB4E4\uC9C0 \uB9D0\uACE0 \uADF8\uB0E5 \uC548\uBD80\uB97C \uBB3C\uC73C\uBA74 \uC774 \uC0AC\uC774\uB294 \uC624\uD788\uB824 \uD3B8\uD574\uD574\uC694."
        ],
        doTogether: ["\uC2F8\uC6B4 \uB4A4\uC5D0 \uAC00\uBCCD\uAC8C \uBB58 \uAC19\uC774 \uD558\uAE30(\uCEE4\uD53C, \uC0B0\uCC45). \uC774 \uC0AC\uC774\uB294 \uBD84\uC704\uAE30 \uC804\uD658\uC774 \uC57D\uC774\uC5D0\uC694."],
        fightTogether: ["\uC2F8\uC6B4 \uC598\uAE30\uB97C \uC624\uB798 \uBD99\uC7A1\uB294 \uAC83\uC774\uC694. \uC774 \uC0AC\uC774\uB294 \uD55C \uBC88 \uC815\uB9AC\uD558\uACE0 \uB118\uACA8\uC57C \uD574\uC694."]
      },
      closer: {
        point: [
          "\uC774\uBBF8 \uB300\uD654\uAC00 \uB418\uB294 \uC0AC\uC774\uC778\uB370 \uC11C\uB85C \uD55C \uBC1C\uC529 \uB0A8\uACA8\uB46C\uC694. \uADF8\uB798\uC11C \uC2DC\uC791\uC774 \uC81C\uC77C \uC870\uC2EC\uC2A4\uB7EC\uC6CC\uC694.",
          "\uD2F0\uB97C \uC548 \uB0B4\uB294 \uC0AC\uC774\uC77C\uC218\uB85D \uD55C \uBC88 \uD45C\uD604\uD558\uBA74 \uD655 \uAC00\uAE4C\uC6CC\uC838\uC694. \uC774 \uC0AC\uC774\uB294 \uCCAB \uD45C\uD604\uC774 \uC804\uBD80\uC608\uC694."
        ],
        ban: [
          "\uB108\uBB34 \uC870\uC2EC\uD558\uBA74 \uCE5C\uAD6C\uB85C \uAD73\uC5B4\uC694. \uC774 \uC0AC\uC774\uB294 \uC120\uC744 \uD55C \uBC88 \uB118\uC5B4\uC57C \uAD00\uACC4\uAC00 \uBC14\uB00C\uC5B4\uC694.",
          "\uC0C1\uB300 \uBC18\uC751\uC744 \uC7AC\uBA74\uC11C \uB9D0\uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uACC4\uC18D \uC81C\uC790\uB9AC\uC608\uC694."
        ],
        cheat: [
          "\uBA3C\uC800 \uBC25\uC744 \uBA39\uC790\uACE0 \uD574\uBCF4\uC138\uC694. \uC774 \uC0AC\uC774\uB294 \uC9E7\uC740 \uC57D\uC18D \uD558\uB098\uAC00 \uC2DC\uC791\uC810\uC774 \uB3FC\uC694.",
          "\uC0C1\uB300\uAC00 \uC88B\uC544\uD558\uB294 \uAC78 \uAE30\uC5B5\uD588\uB2E4\uAC00 \uAEBC\uB0B4\uBA74 \uC774 \uC0AC\uC774\uB294 \uD655 \uC5F4\uB824\uC694. \uAE30\uC5B5\uC774 \uC560\uC815\uC73C\uB85C \uC77D\uD600\uC694."
        ],
        doTogether: ["\uAC19\uC774 \uC9E7\uAC8C \uBCFC\uC77C \uBCF4\uAE30(\uAC19\uC774 \uD1F4\uADFC, \uAC19\uC774 \uC7A5\uBCF4\uAE30) \u2014 \uC774 \uC0AC\uC774\uB294 \uC77C\uC0C1 \uB3D9\uC120\uC774 \uC798 \uBA39\uD600\uC694"],
        fightTogether: ["\uD070 \uC57D\uC18D\uC744 \uC7A1\uB294 \uAC83\uC774\uC694. \uC774 \uC0AC\uC774\uB294 \uBD80\uB2F4\uC774 \uB418\uBA74 \uBB3C\uB7EC\uB098\uC694."]
      }
    },
    clash: {
      key: "clash",
      nickname: "\uD2F0\uACA9\uD0DC\uACA9 \uC559\uC219",
      tag: "\uBD80\uB52A\uD788\uB294\uB370 \uC790\uAFB8 \uBCF4\uAC8C \uB3FC\uC694",
      fit: [
        "\uC815\uBC18\uB300\uB77C\uC11C \uC11C\uB85C \uBABB \uBCF4\uB294 \uAC78 \uBD10\uC918\uC694. \uADF8\uAC8C \uC774 \uC0AC\uC774\uC758 \uC81C\uC77C \uD070 \uC7A5\uC810\uC774\uC5D0\uC694.",
        "\uBD80\uB52A\uD788\uB294\uB370\uB3C4 \uC790\uAFB8 \uBCF4\uAC8C \uB418\uB294 \uACB0\uC774\uB77C, \uAC19\uC774 \uC788\uC73C\uBA74 \uBC30\uC6B0\uB294 \uAC8C \uB9CE\uC544\uC694."
      ],
      factBomb: [
        "\uB458\uC740 \uB9D0\uD560 \uB54C\uB9C8\uB2E4 \uBD80\uB52A\uD788\uB294\uB370 \uC790\uAFB8 \uBCF4\uAC8C \uB3FC\uC694. \uC0AC\uC774\uAC00 \uB098\uC05C \uAC8C \uC544\uB2C8\uB77C \uACB0\uC774 \uBC18\uB300\uC608\uC694.",
        "\uC774 \uC0AC\uC774\uB294 \uD3B8\uD574\uC9C0\uB824\uBA74 \uD55C \uC0AC\uB78C\uC774 \uBA3C\uC800 \uD3EC\uAE30\uD574\uC57C \uD574\uC694. \uADF8\uB7F0\uB370 \uB458 \uB2E4 \uC548 \uD3EC\uAE30\uD574\uC694.",
        "\uC11C\uB85C\uAC00 \uC11C\uB85C\uB97C \uC774\uD574 \uBABB \uD558\uB294\uB370, \uADF8\uAC8C \uACC4\uC18D \uC2E0\uACBD \uC4F0\uC774\uAC8C \uB9CC\uB4E4\uC5B4\uC694."
      ],
      lens: {
        myLens: ["\uB098\uB294 \uC774 \uC0AC\uB78C\uACFC \uB9D0\uC774 \uC548 \uD1B5\uD55C\uB2E4\uACE0 \uC0DD\uAC01\uD558\uB294\uB370, \uC774 \uC0AC\uB78C\uC740 \uB098\uB97C \uC774\uD574\uD55C\uB2E4\uACE0 \uC0DD\uAC01\uD574\uC694. \uADF8\uAC8C \uC81C\uC77C \uB2F5\uB2F5\uD574\uC694."],
        theirLens: ["\uC774 \uC0AC\uB78C\uC740 \uC790\uAFB8 \uB0B4 \uBC29\uC2DD\uC744 \uBC14\uAFB8\uB824\uACE0 \uD574\uC694. \uB098\uB294 \uADF8\uB0E5 \uB0B4 \uBC29\uC2DD\uB300\uB85C \uD558\uACE0 \uC2F6\uC744 \uBFD0\uC774\uC5D0\uC694."],
        translated: ['"\uB108\uB97C \uBC14\uAFB8\uB824\uB294 \uAC8C \uC544\uB2C8\uB77C, \uB124\uAC00 \uC65C \uADF8\uB807\uAC8C \uD558\uB294\uC9C0 \uC54C\uACE0 \uC2F6\uC5B4\uC694."'],
        experiment: ['\uC774\uBC88 \uC8FC\uC5D0 \uD55C \uBC88, \uC0C1\uB300 \uD589\uB3D9\uC744 \uD574\uC11D\uD558\uC9C0 \uB9D0\uACE0 \uADF8\uB300\uB85C \uBB3C\uC5B4\uBCF4\uC138\uC694("\uADF8\uB807\uAC8C \uD55C \uC774\uC720\uAC00 \uBB50\uC608\uC694?").']
      },
      usual: {
        point: [
          "\uB458\uC774 \uC788\uC73C\uBA74 \uC0AC\uC18C\uD55C \uAC78\uB85C \uACC4\uC18D \uBD80\uB52A\uD788\uB294\uB370, \uADF8\uAC8C \uC774\uC0C1\uD558\uAC8C \uC548 \uC9C0\uB8E8\uD574\uC694.",
          "\uB300\uD654\uAC00 \uC790\uC8FC \uC5B4\uAE0B\uB098\uB294\uB370 \uADF8\uAC8C \uC6C3\uAE38 \uB54C\uAC00 \uC788\uC5B4\uC694. \uC606\uC5D0\uC11C \uBCF4\uBA74 \uD2F0\uACA9\uD0DC\uACA9\uC774 \uCF58\uD150\uCE20\uC608\uC694."
        ],
        ban: [
          '"\uB108\uB294 \uC65C \uD56D\uC0C1 \uADF8\uB798" \uC774 \uB9D0\uC740 \uC774 \uC0AC\uC774\uC5D0\uC11C \uC2DC\uC791 \uC2E0\uD638\uC608\uC694. \uADF8 \uB9D0\uC774 \uB098\uC624\uBA74 \uADF8\uB0A0\uC740 \uAE38\uC5B4\uC838\uC694.',
          "\uC0C1\uB300 \uBC29\uC2DD\uC744 \uACE0\uCE58\uB824\uACE0 \uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uBC14\uB85C \uC804\uD22C\uC608\uC694. \uC870\uC5B8\uB3C4 \uC694\uCCAD\uBC1B\uACE0 \uD558\uB294 \uAC8C \uC88B\uC544\uC694."
        ],
        cheat: [
          '\uC0C1\uB300 \uB9D0\uC744 \uD55C \uBC88 \uADF8\uB300\uB85C \uB530\uB77C \uB9D0\uD574\uBCF4\uC138\uC694("\uADF8\uB7EC\uB2C8\uAE4C \uB124 \uB9D0\uC740 \uC774\uAC70\uC9C0?"). \uADF8\uAC70 \uD558\uB098\uB85C \uC2F8\uC6C0\uC774 \uC808\uBC18\uC73C\uB85C \uC904\uC5B4\uC694.',
          "\uBD80\uB52A\uD788\uB294 \uC9C0\uC810\uC744 \uC6C3\uC74C\uC73C\uB85C \uB118\uACA8\uBCF4\uC138\uC694. \uC774 \uC0AC\uC774\uB294 \uC6C3\uC73C\uBA74 \uBC14\uB85C \uD480\uB9AC\uACE0, \uC9C4\uC9C0\uD574\uC9C0\uBA74 \uAE38\uC5B4\uC838\uC694."
        ],
        doTogether: ["\uAC19\uC774 \uBB54\uAC00 \uB9CC\uB4E4\uAC70\uB098 \uACE0\uCE58\uB294 \uC77C(\uC870\uB9BD, \uCCAD\uC18C, \uC694\uB9AC) \u2014 \uC190\uC774 \uBC14\uC058\uBA74 \uB9D0\uC774 \uC904\uC5B4\uC11C \uC798 \uB9DE\uC544\uC694"],
        fightTogether: ["\uC624\uB798 \uAC19\uC740 \uACF5\uAC04\uC5D0 \uC788\uB294 \uAC83\uC774\uC694. \uC774 \uC0AC\uC774\uB294 \uC2DC\uAC04\uC774 \uAE38\uC5B4\uC9C0\uBA74 \uAF2D \uD55C \uBC88 \uD130\uC838\uC694."]
      },
      fight: {
        point: [
          "\uC2F8\uC6B0\uBA74 \uB458 \uB2E4 \uBB3C\uB7EC\uC11C\uC9C0 \uC54A\uC544\uC694. \uADF8\uB798\uC11C \uACB0\uB860 \uC5C6\uC774 \uB05D\uB098\uACE0 \uB2E4\uC74C\uC5D0 \uB610 \uAC19\uC740 \uC598\uAE30\uAC00 \uB098\uC640\uC694.",
          "\uC774 \uC0AC\uC774\uB294 \uAC10\uC815\uC774 \uC544\uB2C8\uB77C \uBC29\uC2DD \uC2F8\uC6C0\uC774\uB77C, \uC11C\uB85C \uC65C \uADF8\uB7EC\uB294\uC9C0 \uC9C4\uC9DC\uB85C \uBAB0\uB77C\uC694."
        ],
        ban: [
          '"\uB9D0\uD574\uB3C4 \uBAA8\uB97C \uAC70 \uC54C\uC544" \uC774 \uD55C\uB9C8\uB514\uAC00 \uC774 \uC0AC\uC774\uC758 \uB05D\uC774\uC5D0\uC694.',
          "\uC2F8\uC6B0\uB2E4\uAC00 \uC0C1\uB300 \uB9D0\uD22C\uB97C \uB530\uB77C \uD558\uB294 \uAC74 \uC6C3\uAE30\uB824\uB294 \uAC70\uC9C0\uB9CC \uC774 \uC0AC\uC774\uC5D0\uC120 \uB3C4\uBC1C\uB85C \uB4E4\uB824\uC694."
        ],
        cheat: [
          '\uB0B4 \uBC29\uC2DD\uC744 \uC124\uBA85\uD558\uC9C0 \uB9D0\uACE0 \uC774\uC720\uB9CC \uB9D0\uD574\uBCF4\uC138\uC694("\uB098\uB294 \uC774\uAC8C \uBD88\uC548\uD574\uC11C \uADF8\uB798"). \uC774 \uC0AC\uC774\uB294 \uC774\uC720\uC5D0 \uC57D\uD574\uC694.',
          '\uC2F8\uC6C0\uC744 \uB05D\uB0BC \uB54C "\uC6B0\uB9AC \uB458 \uB2E4 \uB2E4\uB978 \uAC70 \uC54C\uC9C0? \uADF8\uAC78\uB85C \uAC00\uC694"\uB77C\uACE0 \uC815\uB9AC\uD558\uBA74 \uB450 \uBC88 \uC548 \uC2F8\uC6CC\uC694.'
        ],
        doTogether: ["\uC2F8\uC6B4 \uB4A4\uC5D0 \uAC01\uC790 \uC2DC\uAC04 \uAC16\uACE0 \uB2E4\uC2DC \uB9CC\uB098\uAE30. \uC774 \uC0AC\uC774\uB294 \uBC14\uB85C \uBD99\uC5B4 \uC788\uC73C\uBA74 \uB610 \uD130\uC838\uC694."],
        fightTogether: ["\uB204\uAC00 \uB9DE\uB294\uC9C0 \uC815\uD558\uB824\uB294 \uAC83\uC774\uC694. \uC774 \uC0AC\uC774\uB294 \uB2F5\uC774 \uC5C6\uACE0, \uC815\uD558\uB824 \uD560\uC218\uB85D \uAE38\uC5B4\uC838\uC694."]
      },
      closer: {
        point: [
          "\uBD80\uB52A\uD788\uC9C0\uB9CC \uB300\uD654\uAC00 \uC7AC\uBC0C\uC5B4\uC11C \uC790\uAFB8 \uBCF4\uAC8C \uB418\uB294 \uC0AC\uC774\uC608\uC694. \uCC98\uC74C\uC5D4 \uC774\uAC8C \uD638\uAC10\uC778\uC9C0 \uD5F7\uAC08\uB824\uC694.",
          "\uB9D0\uC774 \uC548 \uD1B5\uD558\uB294\uB370 \uACC4\uC18D \uC2E0\uACBD \uC4F0\uC774\uB294 \uAC8C \uC774 \uAD00\uACC4\uC758 \uC2DC\uC791\uC774\uC5D0\uC694."
        ],
        ban: [
          "\uCC98\uC74C\uBD80\uD130 \uC9C0\uC801\uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uBC14\uB85C \uB2EB\uD600\uC694. \uBD80\uB52A\uD788\uB294 \uAC74 \uCE5C\uD574\uC9C4 \uB2E4\uC74C\uC5D0 \uD574\uB3C4 \uB3FC\uC694.",
          "\uC0C1\uB300 \uBC29\uC2DD\uC744 \uB18D\uB2F4\uC73C\uB85C \uACC4\uC18D \uAC74\uB4DC\uB9AC\uBA74 \uD638\uAC10\uC774 \uC544\uB2C8\uB77C \uC9DC\uC99D\uC73C\uB85C \uB0A8\uC544\uC694."
        ],
        cheat: [
          "\uC0C1\uB300\uC640 \uB2E4\uB978 \uC810\uC744 \uC778\uC815\uD558\uACE0 \uADF8\uAC78 \uBB3C\uC5B4\uBCF4\uC138\uC694. \uC774 \uC0AC\uC774\uB294 \uCC28\uC774\uB97C \uC778\uC815\uD558\uBA74 \uC81C\uC77C \uBE68\uB9AC \uAC00\uAE4C\uC6CC\uC838\uC694.",
          "\uAC19\uC774 \uBB58 \uD574\uBCF4\uBA74 \uC774 \uC0AC\uC774\uB294 \uAE08\uBC29 \uD3B8\uD574\uC838\uC694. \uB9D0\uB85C\uB9CC \uD558\uBA74 \uACC4\uC18D \uC5B4\uAE0B\uB098\uC694."
        ],
        doTogether: ["\uAC19\uC774 \uC9E7\uAC8C \uBB58 \uD574\uBCF4\uAE30(\uBCFC\uB9C1, \uBC29\uD0C8\uCD9C) \u2014 \uC774 \uC0AC\uC774\uB294 \uBAB8\uC73C\uB85C \uBD80\uB52A\uD788\uBA74 \uC6C3\uC74C\uC774 \uB098\uC694"],
        fightTogether: ["\uC870\uC6A9\uD788 \uB9C8\uC8FC \uC549\uB294 \uAC83\uC774\uC694. \uC774 \uC0AC\uC774\uB294 \uB300\uD654 \uC18C\uC7AC\uAC00 \uC5C6\uC73C\uBA74 \uAE08\uBC29 \uC5B4\uC0C9\uD574\uC838\uC694."]
      }
    }
  };
  var SCORE_BANDS = [
    {
      min: 90,
      label: "\uC544\uC8FC \uC88B\uC74C",
      line: "\uC774 \uC815\uB3C4\uBA74 \uC8FC\uBCC0\uC5D0\uC11C \uC774\uBBF8 \uC18C\uBB38\uB0AC\uC744 \uC870\uD569\uC774\uC5D0\uC694.",
      lines: [
        "\uC774 \uC815\uB3C4\uBA74 \uC8FC\uBCC0\uC5D0\uC11C \uC774\uBBF8 \uC18C\uBB38\uB0AC\uC744 \uC870\uD569\uC774\uC5D0\uC694.",
        "\uB9D0\uC744 \uC548 \uD574\uB3C4 \uC190\uBC1C\uC774 \uB9DE\uB294 \uD3B8\uC774\uB77C, \uC606\uC5D0\uC11C \uBCF4\uBA74 \uC624\uB798\uB41C \uC0AC\uC774 \uAC19\uC544\uC694.",
        "\uC11C\uB85C\uC758 \uBE48\uC790\uB9AC\uB97C \uC815\uD655\uD788 \uCC44\uC6B0\uB294 \uC870\uD569\uC774\uB77C, \uAC19\uC774 \uC788\uC73C\uBA74 \uC77C\uC774 \uC220\uC220 \uD480\uB824\uC694."
      ]
    },
    {
      min: 80,
      label: "\uC88B\uC74C",
      line: "\uD3B8\uD558\uAC8C \uC624\uB798 \uAC08 \uC870\uD569\uC774\uC5D0\uC694. \uC9C0\uAE08 \uD150\uC158 \uC720\uC9C0\uAC00 \uAD00\uAC74\uC774\uC5D0\uC694.",
      lines: [
        "\uD3B8\uD558\uAC8C \uC624\uB798 \uAC08 \uC870\uD569\uC774\uC5D0\uC694. \uC9C0\uAE08 \uD150\uC158 \uC720\uC9C0\uAC00 \uAD00\uAC74\uC774\uC5D0\uC694.",
        "\uC798 \uB9DE\uB294 \uBD80\uBD84\uC774 \uB9CE\uC544\uC11C \uAC19\uC774 \uC788\uC73C\uBA74 \uD3B8\uD574\uC694. \uB300\uC2E0 \uB2F9\uC5F0\uD558\uAC8C \uC5EC\uAE30\uBA74 \uAE08\uBC29 \uC2DD\uC5B4\uC694.",
        "\uC11C\uB85C \uB9D0\uC774 \uC798 \uD1B5\uD558\uB294 \uD3B8\uC774\uB77C, \uC791\uC740 \uC57D\uC18D\uC744 \uAFB8\uC900\uD788 \uC313\uB294 \uAC8C \uC624\uB798 \uAC00\uB294 \uAE38\uC774\uC5D0\uC694."
      ]
    },
    {
      min: 70,
      label: "\uBB34\uB09C\uD788 \uC88B\uC74C",
      line: "\uC798 \uB9DE\uB294 \uBD80\uBD84\uC774 \uD655\uC2E4\uD788 \uC788\uACE0, \uC870\uC728\uD560 \uBD80\uBD84\uB3C4 \uD655\uC2E4\uD788 \uC788\uC5B4\uC694.",
      lines: [
        "\uC798 \uB9DE\uB294 \uBD80\uBD84\uC774 \uD655\uC2E4\uD788 \uC788\uACE0, \uC870\uC728\uD560 \uBD80\uBD84\uB3C4 \uD655\uC2E4\uD788 \uC788\uC5B4\uC694.",
        "\uB2E4\uB978 \uB370\uAC00 \uB9CE\uC9C0\uB9CC \uADF8\uB9CC\uD07C \uC11C\uB85C \uBC30\uC6B8 \uAC8C \uC788\uC5B4\uC694. \uC18D\uB3C4\uB9CC \uB9DE\uCD94\uBA74 \uD3B8\uD574\uC838\uC694.",
        "\uAC19\uC774 \uD558\uBA74 \uC7AC\uBC0C\uB294 \uC790\uB9AC\uAC00 \uC788\uC5B4\uC694. \uADF8 \uC790\uB9AC\uB97C \uC790\uC8FC \uB9CC\uB4E4\uBA74 \uC88B\uC544\uC838\uC694."
      ]
    },
    {
      min: 60,
      label: "\uBCF4\uD1B5",
      line: "\uB178\uB825\uC774 \uD544\uC694\uD55C \uC870\uD569\uC774\uC5D0\uC694. \uADF8\uB798\uB3C4 \uB178\uB825\uD558\uBA74 \uC624\uB798 \uAC00\uC694.",
      lines: [
        "\uB178\uB825\uC774 \uD544\uC694\uD55C \uC870\uD569\uC774\uC5D0\uC694. \uADF8\uB798\uB3C4 \uB178\uB825\uD558\uBA74 \uC624\uB798 \uAC00\uC694.",
        "\uB9DE\uB294 \uBD80\uBD84\uBCF4\uB2E4 \uB9DE\uCDB0\uC57C \uD560 \uBD80\uBD84\uC774 \uB9CE\uC544\uC694. \uB9D0\uC744 \uC790\uC8FC \uD558\uB294 \uCABD\uC774 \uD3B8\uD574\uC694.",
        "\uCC98\uC74C\uC5D4 \uC5B4\uC0C9\uD574\uB3C4 \uD55C \uBC88\uC529 \uB9DE\uCD94\uBA74 \uC775\uC219\uD574\uC9C0\uB294 \uC0AC\uC774\uC608\uC694."
      ]
    },
    {
      min: 0,
      label: "\uC8FC\uC758",
      line: "\uB9DE\uB294 \uBD80\uBD84\uC774 \uC801\uC5B4\uC11C \uB354 \uC870\uC2EC\uD574\uC57C \uD558\uB294 \uC870\uD569\uC774\uC5D0\uC694. \uADF8\uB798\uB3C4 \uBC29\uBC95\uC740 \uC788\uC5B4\uC694.",
      lines: [
        "\uB9DE\uB294 \uBD80\uBD84\uC774 \uC801\uC5B4\uC11C \uB354 \uC870\uC2EC\uD574\uC57C \uD558\uB294 \uC870\uD569\uC774\uC5D0\uC694. \uADF8\uB798\uB3C4 \uBC29\uBC95\uC740 \uC788\uC5B4\uC694.",
        "\uBD80\uB52A\uD788\uB294 \uC790\uB9AC\uAC00 \uB9CE\uC544\uC694. \uB9D0\uC744 \uACE0\uB974\uBA74 \uAC19\uC740 \uB0B4\uC6A9\uC774 \uB2E4\uB974\uAC8C \uB4E4\uB824\uC694.",
        "\uAE30\uB300\uB97C \uC870\uAE08 \uB0B4\uB824\uB193\uC73C\uBA74 \uD3B8\uD574\uC9C0\uB294 \uC0AC\uC774\uC608\uC694. \uC57D\uC18D\uC740 \uC9E7\uAC8C \uC7A1\uC73C\uC138\uC694."
      ]
    }
  ];
  function scoreBand(score) {
    return SCORE_BANDS.find((b2) => score >= b2.min) || SCORE_BANDS[SCORE_BANDS.length - 1];
  }

  // src/content/daily.js
  var DAILY = {
    \uBAA9: {
      topic: [
        "\uC694\uC998 \uBB50 \uC0C8\uB85C \uBC30\uC6B0\uB294 \uAC70 \uC788\uC5B4? \uD558\uB098\uB9CC \uC54C\uB824\uC918",
        "\uC694\uC998 \uD558\uB8E8 \uC911\uC5D0 \uC81C\uC77C \uAE30\uBD84 \uC88B\uC740 \uC2DC\uAC04\uC774 \uC5B8\uC81C\uC57C?"
      ],
      place: [
        "\uB098\uBB34 \uB9CE\uC740 \uB370 \uB9D0\uACE0, \uCC3D\uBB38 \uD06C\uACE0 \uC870\uC6A9\uD55C \uCE74\uD398\uC5D0\uC11C \uC624\uB798 \uC549\uC544 \uC788\uAE30",
        "\uAC00\uBCCD\uAC8C \uAC78\uC744 \uC218 \uC788\uB294 \uCF54\uC2A4 \uC7A1\uACE0 \uC911\uAC04\uC5D0 \uBB50 \uD558\uB098 \uC0AC \uBA39\uAE30"
      ],
      mood: "\uC0C8\uB85C \uC2DC\uC791\uD558\uB294 \uC598\uAE30\uAC00 \uC798 \uBD99\uB294 \uB0A0\uC774\uC5D0\uC694. \uACC4\uD68D \uC598\uAE30\uB97C \uAEBC\uB0B4\uBA74 \uB300\uD654\uAC00 \uC774\uC5B4\uC838\uC694."
    },
    \uD654: {
      topic: [
        "\uC694\uC998 \uC81C\uC77C \uC2E0\uB098\uB294 \uC77C\uC774 \uBB50\uC57C? \uC0AC\uC18C\uD55C \uAC83\uB3C4 \uC88B\uC544",
        "\uC694\uC998 \uBB50\uC5D0 \uC81C\uC77C \uC5F4\uBC1B\uC558\uC5B4? \uC6C3\uAE34 \uAC70 \uC704\uC8FC\uB85C"
      ],
      place: [
        "\uC0AC\uB78C \uB9CE\uC740 \uB370 \uB9D0\uACE0 \uC870\uC6A9\uD55C \uB178\uB798\uBC29 \uC544\uB2C8\uBA74 \uB9E4\uC6B4 \uAC70 \uBA39\uC73C\uB7EC \uAC00\uAE30",
        "\uBC1D\uC740 \uB370\uC11C \uC9E7\uAC8C \uB180\uACE0 \uBE68\uB9AC \uB098\uC624\uB294 \uCF54\uC2A4\uAC00 \uC88B\uC740 \uB0A0"
      ],
      mood: "\uD150\uC158\uC774 \uC62C\uB77C\uAC00\uB294 \uB0A0\uC774\uC5D0\uC694. \uC624\uB798 \uC549\uC544 \uC788\uAE30\uBCF4\uB2E4 \uC9E7\uAC8C \uC5EC\uB7EC \uAC1C \uD558\uB294 \uAC8C \uC798 \uB9DE\uC544\uC694."
    },
    \uD1A0: {
      topic: [
        "\uC694\uC998 \uC5B4\uB5BB\uAC8C \uC9C0\uB0B4\uB294\uC9C0, \uBB50\uAC00 \uC81C\uC77C \uD3B8\uD588\uB294\uC9C0",
        "\uC694\uC998 \uACE0\uBBFC \uD558\uB098\uB9CC \uB9D0\uD574\uBCF4\uBA74 \uB098\uB294 \uC774\uAC70\uC57C"
      ],
      place: [
        "\uAD6D\uBB3C \uC788\uACE0 \uB4E0\uB4E0\uD55C \uBA54\uB274\uB85C \uB290\uAE0B\uD558\uAC8C \uBA39\uAE30",
        "\uC9D1 \uADFC\uCC98 \uC775\uC219\uD55C \uB370\uC11C \uC624\uB798 \uC218\uB2E4 \uB5A0\uB294 \uCF54\uC2A4"
      ],
      mood: "\uCC9C\uCC9C\uD788 \uAC00\uB77C\uC549\uB294 \uB0A0\uC774\uC5D0\uC694. \uC548\uC815\uC801\uC778 \uC598\uAE30\uAC00 \uC798 \uD1B5\uD558\uACE0, \uAE09\uD55C \uC57D\uC18D\uC740 \uD53C\uD558\uB294 \uAC8C \uC88B\uC544\uC694."
    },
    \uAE08: {
      topic: [
        "\uC694\uC998 \uC0B0 \uAC83 \uC911\uC5D0 \uC81C\uC77C \uB9CC\uC871\uD55C \uAC70 \uC788\uC5B4?",
        "\uC694\uC998 \uC815\uB9AC\uD558\uACE0 \uC2F6\uC740 \uAC8C \uC788\uC5B4? \uD558\uB098\uB9CC \uACE8\uB77C\uBD10"
      ],
      place: [
        "\uAE54\uB054\uD55C \uB370\uC11C \uB514\uC800\uD2B8 \uD558\uB098 \uAC19\uC774 \uACE0\uB974\uAE30",
        "\uBB3C\uAC74 \uAD6C\uACBD\uD558\uBA74\uC11C \uAC19\uC774 \uD558\uB098 \uACE0\uB974\uB294 \uC9E7\uC740 \uB3D9\uC120"
      ],
      mood: "\uACB0\uB860\uC774 \uBE68\uB9AC \uB098\uB294 \uB0A0\uC774\uC5D0\uC694. \uB300\uC2E0 \uB9D0\uC774 \uC9E7\uC544\uC838\uC11C \uCC28\uAC11\uAC8C \uB4E4\uB9B4 \uC218 \uC788\uC5B4\uC694."
    },
    \uC218: {
      topic: [
        "\uC694\uC998 \uC0DD\uAC01 \uB9CE\uC740 \uAC8C \uC788\uC5B4? \uB9D0\uD574\uC904 \uC218 \uC788\uB294 \uB9CC\uD07C\uB9CC",
        "\uC694\uC998 \uBC24\uC5D0 \uBB50 \uD558\uBA74\uC11C \uC2DC\uAC04 \uBCF4\uB0B4?"
      ],
      place: [
        "\uC870\uC6A9\uD55C \uB370\uC11C \uC624\uB798 \uC549\uC544 \uC788\uAE30 \uC88B\uC740 \uACF3, \uC74C\uC545 \uC791\uAC8C \uB098\uC624\uB294 \uB370",
        "\uBC24\uC5D0 \uAC00\uBCCD\uAC8C \uAC77\uACE0 \uB530\uB73B\uD55C \uAC70 \uB9C8\uC2DC\uAE30"
      ],
      mood: "\uB9D0\uC774 \uAE4A\uC5B4\uC9C0\uB294 \uB0A0\uC774\uC5D0\uC694. \uC870\uC6A9\uD55C \uB370\uC11C \uC598\uAE30\uD558\uBA74 \uD3C9\uC18C\uBCF4\uB2E4 \uC18D\uC598\uAE30\uAC00 \uB098\uC640\uC694."
    }
  };
  var ILJIN_RELATION_LINE = {
    \uC0DD: "\uC624\uB298\uC740 \uD55C\uCABD\uC774 \uBA3C\uC800 \uB9D0 \uAC78\uBA74 \uC798 \uBC1B\uC544\uC9C0\uB294 \uB0A0\uC774\uC5D0\uC694.",
    \uBE44: "\uC624\uB298\uC740 \uB458 \uB2E4 \uD3B8\uD558\uAC8C \uB9D0\uD560 \uC218 \uC788\uB294 \uB0A0\uC774\uC5D0\uC694. \uBB34\uB9AC\uD560 \uD544\uC694 \uC5C6\uC5B4\uC694.",
    \uADF9: "\uC624\uB298\uC740 \uB9D0\uC774 \uC138\uAC8C \uB098\uAC00\uAE30 \uC26C\uC6B4 \uB0A0\uC774\uC5D0\uC694. \uD55C \uBC88 \uBB3C\uC5B4\uBCF4\uACE0 \uB9D0\uD558\uB294 \uAC8C \uC88B\uC544\uC694."
  };

  // src/content/pairDeep.js
  var ROLE = {
    \uC815\uC778: {
      me: "\uACB0\uC815\uC790",
      other: "\uC11C\uD3EC\uD130",
      line: "\uBC1B\uCCD0\uC8FC\uB294 \uCABD\uC774 \uC0C1\uB300\uB77C\uC11C, \uACB0\uC815\uC740 \uB0B4\uAC00 \uD558\uACE0 \uB9C8\uBB34\uB9AC\uB294 \uC0C1\uB300\uAC00 \uD558\uB294 \uD310\uC774\uC5D0\uC694.",
      tip: "\uB0B4\uAC00 \uACE0\uB974\uB294 \uC77C\uC744 \uC790\uAFB8 \uBBF8\uB8E8\uBA74 \uC0C1\uB300\uAC00 \uB300\uC2E0 \uC815\uD558\uB824\uB2E4 \uC9C0\uCCD0\uC694. \uACE0\uB974\uB294 \uAC74 \uB0B4\uAC00 \uBA3C\uC800 \uB05D\uB0B4 \uC8FC\uC138\uC694."
    },
    \uD3B8\uC778: {
      me: "\uACB0\uC815\uC790",
      other: "\uC870\uC5B8\uC790",
      line: "\uBC29\uD5A5\uC744 \uC9DA\uC5B4\uC8FC\uB294 \uCABD\uC774 \uC0C1\uB300\uB77C\uC11C, \uD310\uC740 \uC0C1\uB300 \uB9D0\uC5D0\uC11C \uC2DC\uC791\uB418\uACE0 \uACB0\uC815\uC740 \uB0B4\uAC00 \uB0B4\uB824\uC694.",
      tip: "\uC870\uC5B8\uC744 \uC794\uC18C\uB9AC\uB85C \uBC1B\uC544\uB4E4\uC774\uBA74 \uC0C1\uB300\uAC00 \uC870\uC6A9\uD788 \uBE60\uC838\uC694. \uBB3C\uC5B4\uBCF8 \uAC83\uB9CC \uB4E4\uC73C\uBA74 \uB3FC\uC694."
    },
    \uC2DD\uC2E0: {
      me: "\uCD94\uC9C4\uAC00",
      other: "\uD655\uC7A5\uAC00",
      line: "\uB0B4\uAC00 \uBA3C\uC800 \uC6C0\uC9C1\uC5EC\uC11C \uC0C1\uB300\uB97C \uB04C\uACE0 \uAC00\uB294 \uD310\uC774\uC5D0\uC694. \uC0C1\uB300\uB294 \uB530\uB77C\uC624\uBA74\uC11C \uD310\uC744 \uB113\uD600\uC694.",
      tip: "\uB0B4 \uC18D\uB3C4\uAC00 \uC804\uBD80\uB294 \uC544\uB2C8\uC5D0\uC694. \uD55C \uBC88\uC529 \uBA48\uCDB0\uC11C \uC0C1\uB300\uAC00 \uBB58 \uD558\uACE0 \uC2F6\uC740\uC9C0 \uBB3C\uC5B4\uBCF4\uC138\uC694."
    },
    \uC0C1\uAD00: {
      me: "\uBC1C\uD654\uC810",
      other: "\uD655\uC7A5\uAC00",
      line: "\uB0B4\uAC00 \uB9D0\uB85C \uBD88\uC744 \uBD99\uC774\uACE0 \uC0C1\uB300\uAC00 \uADF8 \uBD88\uC744 \uD0A4\uC6B0\uB294 \uD310\uC774\uC5D0\uC694. \uB300\uD654\uAC00 \uBE60\uB974\uACE0 \uB728\uAC70\uC6CC\uC694.",
      tip: "\uB9D0\uC774 \uC55E\uC11C\uBA74 \uC0C1\uB300\uB294 \uB530\uB77C\uC624\uB2E4 \uC9C0\uCCD0\uC694. \uC138\uAC8C \uB9D0\uD55C \uB0A0\uC5D4 \uD55C \uBC88 \uB354 \uB2E4\uC815\uD558\uAC8C \uB9D0\uD574 \uC8FC\uC138\uC694."
    },
    \uC815\uC7AC: {
      me: "\uCD94\uC9C4\uAC00",
      other: "\uC548\uC815\uD310",
      line: "\uB0B4\uAC00 \uD310\uC744 \uBC8C\uB9AC\uACE0 \uC0C1\uB300\uAC00 \uC2E4\uC18D\uC744 \uCC59\uAE30\uB294 \uD310\uC774\uC5D0\uC694. \uACB0\uC815\uC740 \uB0B4\uAC00 \uBE68\uB9AC, \uB9C8\uBB34\uB9AC\uB294 \uC0C1\uB300\uAC00 \uB2E8\uB2E8\uD558\uAC8C \uD574\uC694.",
      tip: "\uC0C1\uB300\uAC00 \uD655\uC778\uD558\uB294 \uAC78 \uBABB \uBBFF\uB294 \uAC78\uB85C \uBC1B\uC544\uB4E4\uC774\uBA74 \uC624\uB798 \uC2F8\uC6CC\uC694. \uD655\uC778\uC740 \uC131\uACA9\uC774\uC5D0\uC694."
    },
    \uD3B8\uC7AC: {
      me: "\uC2B9\uBD80\uC0AC",
      other: "\uC548\uC815\uD310",
      line: "\uB0B4\uAC00 \uD06C\uAC8C \uBC8C\uC774\uACE0 \uC0C1\uB300\uAC00 \uB4A4\uB97C \uBC1B\uCE58\uB294 \uD310\uC774\uC5D0\uC694. \uBC8C\uC774\uB294 \uB0B4\uAC00, \uC815\uB9AC\uD558\uB294 \uD798\uC740 \uC0C1\uB300\uAC00 \uC950\uACE0 \uC788\uC5B4\uC694.",
      tip: "\uBC8C\uC778 \uC77C\uC744 \uC0C1\uB300\uAC00 \uB2E4 \uB5A0\uC548\uC73C\uBA74 \uBD88\uB9CC\uC774 \uC313\uC5EC\uC694. \uAC19\uC774 \uD560 \uC77C\uC740 \uCC98\uC74C\uBD80\uD130 \uB098\uB220 \uB450\uC138\uC694."
    },
    \uC815\uAD00: {
      me: "\uC870\uC728\uC790",
      other: "\uACB0\uC815\uC790",
      line: "\uAE30\uC900\uC744 \uC138\uC6B0\uB294 \uCABD\uC774 \uC0C1\uB300\uB77C\uC11C, \uACB0\uC815\uC740 \uC0C1\uB300\uAC00 \uD558\uACE0 \uB9DE\uCD94\uB294 \uAC74 \uB0B4\uAC00 \uD558\uB294 \uD310\uC774\uC5D0\uC694.",
      tip: "\uC0C1\uB300 \uAE30\uC900\uC5D0 \uB2E4 \uB9DE\uCD94\uB2E4 \uBCF4\uBA74 \uB0B4 \uBAAB\uC774 \uC0AC\uB77C\uC838\uC694. \uC548 \uB9DE\uB294 \uAC74 \uC548 \uB9DE\uB294\uB2E4\uACE0 \uB9D0\uD574 \uC8FC\uC138\uC694."
    },
    \uD3B8\uAD00: {
      me: "\uC870\uC728\uC790",
      other: "\uCD94\uC9C4\uAC00",
      line: "\uC0C1\uB300\uAC00 \uBC00\uACE0 \uB4E4\uC5B4\uC624\uACE0 \uB0B4\uAC00 \uC790\uB9AC\uB97C \uC7A1\uC544\uC8FC\uB294 \uD310\uC774\uC5D0\uC694. \uC18D\uB3C4\uB294 \uC0C1\uB300\uAC00, \uADE0\uD615\uC740 \uB0B4\uAC00 \uC950\uACE0 \uC788\uC5B4\uC694.",
      tip: "\uC0C1\uB300\uAC00 \uC138\uAC8C \uB098\uC62C \uB54C \uAC19\uC774 \uC138\uC9C0\uBA74 \uD310\uC774 \uAE68\uC838\uC694. \uD55C \uBC15\uC790 \uB2A6\uAC8C \uB2F5\uD558\uB294 \uAC8C \uC81C\uC77C \uC138\uC694."
    },
    \uBE44\uACAC: {
      me: "\uB3D9\uBC18\uC790",
      other: "\uB3D9\uBC18\uC790",
      line: "\uAC19\uC740 \uAE30\uC6B4\uB07C\uB9AC\uB77C \uC8FC\uB3C4\uAD8C\uC774 \uB0A0\uB9C8\uB2E4 \uBC14\uB00C\uC5B4\uC694. \uC624\uB298\uC740 \uB0B4\uAC00, \uB0B4\uC77C\uC740 \uC0C1\uB300\uAC00 \uBA3C\uC800 \uB098\uC11C\uB294 \uD310\uC774\uC5D0\uC694.",
      tip: "\uB204\uAC00 \uBA3C\uC800\uB0D0\uB85C \uAE30 \uC2F8\uC6C0\uC744 \uD558\uBA74 \uB458 \uB2E4 \uC9C0\uCCD0\uC694. \uC21C\uC11C\uB97C \uD55C \uBC88 \uC815\uD574\uB450\uBA74 \uD3B8\uD574\uC838\uC694."
    },
    \uAC81\uC7AC: {
      me: "\uB9DE\uC218",
      other: "\uB9DE\uC218",
      line: "\uBE44\uC2B7\uD55C \uD798\uC774 \uC815\uBA74\uC73C\uB85C \uBD80\uB52A\uD788\uB294 \uD310\uC774\uC5D0\uC694. \uC790\uADF9\uC740 \uD070\uB370, \uD55C \uBC88 \uC5B4\uAE0B\uB098\uBA74 \uB458 \uB2E4 \uC548 \uBB3C\uB7EC\uB098\uC694.",
      tip: "\uC774\uAE30\uB294 \uB300\uD654\uB97C \uD558\uB824\uB294 \uC21C\uAC04 \uC0AC\uC774\uAC00 \uC0C1\uD574\uC694. \uACB0\uB860 \uB0B4\uAE30 \uC804\uC5D0 \uD55C \uBC88 \uB04A\uB294 \uAC8C \uC88B\uC544\uC694."
    }
  };
  var MEET = {
    "\uC0DD:mineToTheirs": {
      title: "\uB0B4\uAC00 \uC0C1\uB300\uB97C \uC0B4\uB9AC\uB294 \uC0AC\uC774",
      line: "\uB0B4 {meEl} \uAE30\uC6B4\uC774 \uC0C1\uB300 {otherEl} \uAE30\uC6B4\uC744 \uBC00\uC5B4\uC8FC\uB294 \uC790\uB9AC\uC608\uC694. \uB0B4\uAC00 \uBA3C\uC800 \uCC59\uAE30\uACE0 \uBA3C\uC800 \uB9D0\uC744 \uAC70\uB294 \uCABD\uC774\uACE0, \uC0C1\uB300\uB294 \uADF8\uAC78 \uBC1B\uC544\uC11C \uCEE4\uC694.",
      tip: "\uBCA0\uD478\uB294 \uCABD\uC774 \uB298 \uB098\uB77C\uC11C, \uC11C\uC6B4\uD55C \uAC78 \uB9D0 \uC548 \uD558\uBA74 \uB098\uB9CC \uC9C0\uCE5C \uCC44\uB85C \uB0A8\uC544\uC694. \uBC1B\uACE0 \uC2F6\uC740 \uAC74 \uB9D0\uB85C \uAEBC\uB0B4\uC138\uC694."
    },
    "\uC0DD:theirsToMine": {
      title: "\uC0C1\uB300\uAC00 \uB098\uB97C \uC0B4\uB9AC\uB294 \uC0AC\uC774",
      line: "\uC0C1\uB300 {otherEl} \uAE30\uC6B4\uC774 \uB0B4 {meEl} \uAE30\uC6B4\uC744 \uC0B4\uB824\uC8FC\uB294 \uC790\uB9AC\uC608\uC694. \uC0C1\uB300 \uC606\uC5D0 \uC788\uC73C\uBA74 \uB9C8\uC74C\uC774 \uD480\uB9AC\uACE0, \uACB0\uC815\uB3C4 \uD3C9\uC18C\uBCF4\uB2E4 \uBE68\uB9AC \uD574\uC694.",
      tip: '\uD3B8\uD55C \uAC8C \uB2F9\uC5F0\uD574\uC9C0\uBA74 \uACE0\uB9C8\uC6B4 \uC904\uC744 \uB193\uCCD0\uC694. \uD55C \uBC88\uC529 "\uB124 \uB355\uC5D0 \uD3B8\uD574"\uB77C\uACE0 \uB9D0\uD574 \uC8FC\uBA74 \uC774 \uC0AC\uC774\uAC00 \uC624\uB798\uAC00\uC694.'
    },
    "\uADF9:mineToTheirs": {
      title: "\uB0B4\uAC00 \uC0C1\uB300\uB97C \uC870\uC774\uB294 \uC0AC\uC774",
      line: "\uB0B4 {meEl} \uAE30\uC6B4\uC774 \uC0C1\uB300 {otherEl} \uAE30\uC6B4\uC744 \uC870\uC774\uB294 \uC790\uB9AC\uC608\uC694. \uB0B4\uAC00 \uAE30\uC900\uC744 \uC138\uC6B0\uACE0 \uC0C1\uB300\uAC00 \uB9DE\uCD94\uB294 \uAD6C\uB3C4\uB77C, \uACB0\uC815\uC740 \uBE60\uB978\uB370 \uC0C1\uB300\uAC00 \uC228\uC774 \uCC28\uC694.",
      tip: "\uB0B4\uAC00 \uC633\uC544\uB3C4 \uC138\uAC8C \uB9D0\uD558\uBA74 \uC0C1\uB300\uB294 \uC9C0\uB294 \uB300\uD654\uB85C \uAE30\uC5B5\uD574\uC694. \uACB0\uB860 \uC804\uC5D0 \uD55C \uBC88 \uBB3C\uC5B4\uBCF4\uB294 \uC2B5\uAD00\uC774 \uC774 \uC0AC\uC774\uB97C \uC0B4\uB824\uC694."
    },
    "\uADF9:theirsToMine": {
      title: "\uC0C1\uB300\uAC00 \uB098\uB97C \uC870\uC774\uB294 \uC0AC\uC774",
      line: "\uC0C1\uB300 {otherEl} \uAE30\uC6B4\uC774 \uB0B4 {meEl} \uAE30\uC6B4\uC744 \uC870\uC774\uB294 \uC790\uB9AC\uC608\uC694. \uC0C1\uB300\uAC00 \uAE30\uC900\uC744 \uC138\uC6B0\uACE0 \uB0B4\uAC00 \uB9DE\uCD94\uB294 \uAD6C\uB3C4\uB77C, \uD3B8\uD55C\uB370 \uAC00\uB054 \uB0B4 \uC790\uB9AC\uAC00 \uC0AC\uB77C\uC838\uC694.",
      tip: "\uB9DE\uCD94\uB2E4 \uBCF4\uBA74 \uB0B4 \uBAAB\uC774 \uC904\uC5B4\uC694. \uC548 \uB9DE\uB294 \uAC74 \uC548 \uB9DE\uB294\uB2E4\uACE0 \uB9D0\uD574 \uB450\uB294 \uAC8C \uC774 \uC0AC\uC774\uB97C \uC624\uB798 \uC0B4\uB824\uC694."
    },
    same: {
      title: "\uAC19\uC740 \uAE30\uC6B4\uB07C\uB9AC \uB9CC\uB09C \uC0AC\uC774",
      line: "\uB458 \uB2E4 {meEl} \uAE30\uC6B4\uC774\uB77C \uC628\uB3C4\uAC00 \uBE44\uC2B7\uD574\uC694. \uCC98\uC74C\uC5D4 \uD3B8\uD55C\uB370, \uB458 \uB2E4 \uAC19\uC740 \uB370\uC11C \uB9C9\uD788\uBA74 \uADF8\uB0A0\uC740 \uAC19\uC774 \uB9C9\uD600\uC694.",
      tip: "\uAC19\uC740 \uC57D\uC810\uC774 \uAC19\uC740 \uB0A0 \uD130\uC838\uC694. \uD55C \uC0AC\uB78C\uC774 \uC77C\uBD80\uB7EC \uB2E4\uB978 \uAE30\uC6B4\uC744 \uCC3E\uC544\uAC00\uBA74 \uD6E8\uC52C \uD3B8\uD574\uC838\uC694."
    }
  };
  var FILL = {
    gives: "{b} \uCABD\uC5D0\uB294 \uB0B4\uAC8C \uC5C6\uB294 {lack} \uAE30\uC6B4\uC774 \uB118\uCCD0\uC694. \uB0B4\uAC00 \uBABB \uCC44\uC6B0\uB294 \uC790\uB9AC\uB97C \uC0C1\uB300\uAC00 \uB300\uC2E0 \uCC44\uC6CC\uC8FC\uB294 \uC148\uC774\uB77C, \uAC19\uC774 \uC788\uC73C\uBA74 \uC2E4\uC18D\uC774 \uBD99\uC5B4\uC694.",
    takes: "\uB0B4 {over} \uAE30\uC6B4\uC774 {b} \uCABD\uC5D0 \uBE44\uC5B4 \uC788\uB294 \uAC78 \uCC44\uC6CC\uC694. \uC0C1\uB300\uB294 \uB098\uB791 \uC788\uC73C\uBA74 \uB9C9\uD600 \uC788\uB358 \uAC8C \uD480\uB824\uC694.",
    sameLack: "\uB458 \uB2E4 {lack} \uAE30\uC6B4\uC774 \uBE44\uC5B4 \uC788\uC5B4\uC11C, \uC774 \uC790\uB9AC\uB294 \uC774 \uC0AC\uC774\uB85C\uB3C4 \uC548 \uCC44\uC6CC\uC838\uC694. \uB300\uC2E0 \uAC19\uC774 \uBC16\uC5D0\uC11C \uCC44\uC6B0\uB294 \uCABD\uC774 \uB098\uC544\uC694.",
    else: "{b} \uCABD\uB3C4 \uB0B4 \uBE48 {lack} \uC790\uB9AC\uB97C \uB118\uCE58\uAC8C \uCC44\uC6CC\uC8FC\uC9C4 \uC54A\uC544\uC694. \uC774 \uC790\uB9AC\uB294 \uC11C\uB85C \uAE30\uB300\uD558\uAE30\uBCF4\uB2E4 \uB530\uB85C \uCC44\uC6B0\uB294 \uCABD\uC774 \uD3B8\uD574\uC694."
  };
  var BRANCH_MEET = {
    \uC721\uD569: "\uD0DC\uC5B4\uB09C \uB0A0 \uC790\uB9AC\uB07C\uB9AC \uC11C\uB85C \uBB36\uC774\uB294 \uC870\uD569\uC774\uB77C, \uB9D0\uC774 \uD1B5\uD558\uB294 \uAC78 \uB118\uC5B4 \uB9D0\uC774 \uD544\uC694 \uC5C6\uC744 \uB54C\uAC00 \uC788\uC5B4\uC694.",
    \uC0BC\uD569: "\uD0DC\uC5B4\uB09C \uB0A0 \uC790\uB9AC\uB07C\uB9AC \uD55C \uBC29\uD5A5\uC73C\uB85C \uBAA8\uC774\uB294 \uC870\uD569\uC774\uB77C, \uBAA9\uD45C\uAC00 \uAC19\uC73C\uBA74 \uC190\uBC1C\uC774 \uC798 \uB9DE\uC544\uC694.",
    \uBC18\uD569: "\uD0DC\uC5B4\uB09C \uB0A0 \uC790\uB9AC \uB450 \uAC1C\uAC00 \uAC19\uC740 \uBC29\uD5A5\uC744 \uBCF4\uB294 \uC870\uD569\uC774\uB77C, \uD55C \uAC00\uC9C0\uB97C \uAC19\uC774 \uC2DC\uC791\uD558\uBA74 \uAE08\uBC29 \uBD99\uC5B4\uC694.",
    \uCDA9: "\uD0DC\uC5B4\uB09C \uB0A0 \uC790\uB9AC\uB07C\uB9AC \uC815\uBA74\uC73C\uB85C \uBD80\uB52A\uD788\uB294 \uC870\uD569\uC774\uB77C, \uC88B\uC544\uB3C4 \uD55C \uBC88\uC529 \uD655 \uC5B4\uAE0B\uB098\uC694.",
    \uD615: "\uD0DC\uC5B4\uB09C \uB0A0 \uC790\uB9AC\uAC00 \uC11C\uB85C \uB2EE\uC544\uC11C, \uC608\uBBFC\uD55C \uB370\uAC00 \uAC19\uC740 \uB0A0 \uAC19\uC774 \uC62C\uB77C\uC640\uC694.",
    \uD30C: "\uD0DC\uC5B4\uB09C \uB0A0 \uC790\uB9AC \uC0AC\uC774\uC5D0 \uD2C8\uC774 \uC788\uB294 \uC870\uD569\uC774\uB77C, \uC791\uC740 \uC624\uD574\uAC00 \uC624\uB798 \uB0A8\uAE30 \uC26C\uC6CC\uC694.",
    \uD574: "\uD0DC\uC5B4\uB09C \uB0A0 \uC790\uB9AC\uAC00 \uC740\uADFC\uD788 \uC5B4\uAE0B\uB098\uB294 \uC870\uD569\uC774\uB77C, \uAC19\uC740 \uB9D0\uB3C4 \uB2E4\uB974\uAC8C \uB4E4\uB9B4 \uB54C\uAC00 \uC788\uC5B4\uC694.",
    \uBB34\uAD00: "\uD0DC\uC5B4\uB09C \uB0A0 \uC790\uB9AC\uB07C\uB9AC \uD2B9\uBCC4\uD788 \uC5BD\uD788\uC9C4 \uC54A\uC544\uC11C, \uC11C\uB85C \uC601\uC5ED\uC744 \uC548 \uAC74\uB4DC\uB9AC\uB294 \uAC8C \uD3B8\uD574\uC694."
  };
  var STEM_MEET = {
    \uD569: "\uD0DC\uC5B4\uB09C \uB0A0 \uAE30\uC6B4\uB07C\uB9AC \uB04C\uB9AC\uB294 \uC870\uD569\uC774\uB77C, \uCC98\uC74C \uB9CC\uB09C \uB0A0\uBD80\uD130 \uB0AF\uC124\uC9C0\uAC00 \uC54A\uC544\uC694.",
    \uCDA9: "\uD0DC\uC5B4\uB09C \uB0A0 \uAE30\uC6B4\uB07C\uB9AC \uBD80\uB52A\uD788\uB294 \uC870\uD569\uC774\uB77C, \uB04C\uB9AC\uBA74\uC11C\uB3C4 \uB9D0\uC774 \uC138\uAC8C \uC624\uAC00\uC694."
  };
  var WORK = {
    \uBAA9: { speed: "\uBC8C\uC774\uB294 \uBE60\uB978\uB370 \uB9C8\uBB34\uB9AC\uAC00 \uC790\uAFB8 \uBC00\uB824\uC694", report: "\uACC4\uD68D\uACFC \uBC29\uD5A5\uBD80\uD130 \uAE38\uAC8C \uAEBC\uB0B4\uC694" },
    \uD654: { speed: "\uC2DC\uC791\uC740 \uC138\uAC8C \uBD99\uACE0 \uB05D\uC740 \uBE68\uB77C\uC694", report: "\uACB0\uB860\uBD80\uD130 \uB9D0\uD558\uACE0, \uC55E\uC5D0\uC11C \uB9D0\uD560 \uB54C \uD798\uC774 \uB098\uC694" },
    \uD1A0: { speed: "\uD655\uC778\uD558\uACE0 \uC815\uB9AC\uD55C \uB4A4\uC5D0 \uC6C0\uC9C1\uC5EC\uC694", report: "\uC21C\uC11C\uC640 \uADFC\uAC70\uB97C \uAC16\uCDB0\uC57C \uC548\uC2EC\uD574\uC694" },
    \uAE08: { speed: "\uACB0\uB860\uBD80\uD130 \uC790\uB974\uACE0 \uBC00\uC5B4\uBD99\uC5EC\uC694", report: "\uC22B\uC790\uC640 \uC0AC\uC2E4\uB9CC \uC9E7\uAC8C \uB9D0\uD574\uC694" },
    \uC218: { speed: "\uD63C\uC790 \uC624\uB798 \uC0DD\uAC01\uD558\uACE0 \uB2A6\uAC8C \uAEBC\uB0B4\uC694", report: "\uB9E5\uB77D\uBD80\uD130 \uAE54\uACE0 \uACB0\uB860\uC774 \uB4A4\uC5D0 \uC640\uC694" }
  };
  var WORK_GAP = {
    far: "{fast} \uCABD\uC774 \uBA3C\uC800 \uACB0\uB860\uC744 \uB0B4\uACE0 {slow} \uCABD\uC774 \uB2E4\uC2DC \uD655\uC778\uD558\uB824 \uD574\uC11C, \uD68C\uC758\uC5D0\uC11C \uD55C \uBC88\uC529 \uC5C7\uAC08\uB824\uC694. {fast} \uCABD\uC774 \uD55C \uBC15\uC790 \uAE30\uB2E4\uB9AC\uBA74 \uBC14\uB85C \uD480\uB824\uC694.",
    near: "\uC18D\uB3C4\uAC00 \uBC18 \uBC15\uC790 \uCC28\uC774\uB77C, \uAE09\uD55C \uB0A0\uC5D0\uB9CC \uC11C\uB85C \uB2F5\uB2F5\uD574\uC694.",
    same: "\uC77C\uD558\uB294 \uC18D\uB3C4\uAC00 \uBE44\uC2B7\uD574\uC11C \uC190\uBC1C\uC740 \uD3B8\uD574\uC694. \uB300\uC2E0 \uB458 \uB2E4 \uB2A6\uC73C\uBA74 \uB9C8\uAC10\uC774 \uAC19\uC774 \uBC00\uB824\uC694."
  };
  var LIFE = {
    \uBAA9: "\uAC10\uC815\uC774 \uC790\uB77C\uB4EF \uC313\uC5EC\uC11C, \uB098\uC911\uC5D0 \uD55C \uBC88\uC5D0 \uB9D0\uD574\uC694",
    \uD654: "\uC88B\uACE0 \uC2EB\uC74C\uC774 \uC5BC\uAD74\uC5D0 \uBC14\uB85C \uB098\uC640\uC694",
    \uD1A0: "\uAC10\uC815\uC744 \uC798 \uC548 \uAEBC\uB0B4\uC11C \uBB34\uC2EC\uD574 \uBCF4\uC77C \uB54C\uAC00 \uC788\uC5B4\uC694",
    \uAE08: "\uAC10\uC815\uBCF4\uB2E4 \uC815\uB9AC\uB97C \uBA3C\uC800 \uD574\uC11C \uCC28\uAC11\uAC8C \uB4E4\uB9B4 \uB54C\uAC00 \uC788\uC5B4\uC694",
    \uC218: "\uC18D\uC73C\uB85C \uC624\uB798 \uB2F4\uC544\uB450\uACE0 \uBC24\uC5D0 \uD63C\uC790 \uC815\uB9AC\uD574\uC694"
  };
  var TALK = {
    \uBE44\uAC81: "\uB9D0 \uC8FC\uACE0\uBC1B\uB294 \uC18D\uB3C4\uAC00 \uBE44\uC2B7\uD574\uC11C \uB18D\uB2F4\uC774 \uC798 \uBA39\uD788\uB294 \uACB0",
    \uC2DD\uC0C1: "\uD45C\uD604\uC774 \uB9CE\uC544\uC11C \uB300\uD654\uAC00 \uB04A\uAE30\uC9C0 \uC54A\uB294 \uACB0",
    \uC7AC\uC131: "\uC2E4\uC6A9\uC801\uC778 \uC598\uAE30\uB85C \uC774\uC5B4\uC9C0\uACE0 \uAC10\uC815 \uC598\uAE30\uB294 \uC9E7\uAC8C \uB05D\uB098\uB294 \uACB0",
    \uAD00\uC131: "\uC608\uC758\uC640 \uC120\uC744 \uC9C0\uCF1C\uC11C \uB4E4\uC774\uB300\uB294 \uB370 \uC2DC\uAC04\uC774 \uAC78\uB9AC\uB294 \uACB0",
    \uC778\uC131: "\uB9CE\uC774 \uB4E3\uACE0 \uC801\uAC8C \uB9D0\uD574\uC11C \uD3B8\uD55C\uB370 \uC18D\uC740 \uB2A6\uAC8C \uBCF4\uC774\uB294 \uACB0"
  };
  var COMFORT = {
    \uBE44\uAC81: "\uAC19\uC774 \uBB50 \uD558\uB098 \uD574\uBCF4\uC790\uACE0 \uD560 \uB54C",
    \uC2DD\uC0C1: "\uB0B4\uAC00 \uBA3C\uC800 \uC6C3\uAE30\uAC70\uB098 \uB9D0\uC744 \uB358\uC9C8 \uB54C",
    \uC7AC\uC131: "\uC4F8\uBAA8 \uC788\uB294 \uC598\uAE30(\uB9DB\uC9D1\xB7\uBB3C\uAC74\xB7\uC77C\uC815)\uB97C \uAEBC\uB0BC \uB54C",
    \uAD00\uC131: "\uC57D\uC18D\uACFC \uC21C\uC11C\uB97C \uC9C0\uD0AC \uB54C",
    \uC778\uC131: "\uB9D0\uC744 \uB05D\uAE4C\uC9C0 \uB4E4\uC5B4\uC904 \uB54C"
  };
  var THEIR_DAY = {
    up: {
      line: "{name} \uCABD\uC740 \uC624\uB298 \uAE30\uC6B4\uC774 \uC62C\uB77C\uC640 \uC788\uC5B4\uC694. \uBA3C\uC800 \uB9D0\uC744 \uAC78\uBA74 \uD3C9\uC18C\uBCF4\uB2E4 \uC798 \uBC1B\uC544\uC918\uC694.",
      tip: "\uC624\uB298\uC740 \uC774\uCABD\uC5D0\uC11C \uBA3C\uC800 \uC5F0\uB77D\uD558\uB294 \uAC8C \uC798 \uBA39\uD600\uC694."
    },
    ok: {
      line: "{name} \uCABD\uC740 \uC624\uB298 \uCEE8\uB514\uC158\uC774 \uBB34\uB09C\uD574\uC694. \uBB34\uB9AC\uD55C \uBD80\uD0C1\uB9CC \uC544\uB2C8\uBA74 \uD3B8\uD558\uAC8C \uBC1B\uC544\uC918\uC694.",
      tip: "\uD3C9\uC18C\uCC98\uB7FC \uD558\uBA74 \uB3FC\uC694. \uB2F5\uC774 \uB2A6\uC5B4\uB3C4 \uC7AC\uCD09\uD558\uC9C0 \uB9C8\uC138\uC694."
    },
    low: {
      line: "{name} \uCABD\uC740 \uC624\uB298 \uAE30\uC6B4\uC774 \uC870\uAE08 \uBE60\uC838 \uC788\uC5B4\uC694. \uB2F5\uC7A5\uC774 \uC9E7\uC544\uB3C4 \uAE30\uBD84 \uD0D3\uC73C\uB85C \uB118\uAE30\uC138\uC694.",
      tip: "\uC624\uB298\uC740 \uBD80\uD0C1\uBCF4\uB2E4 \uC548\uBD80\uAC00 \uBA3C\uC800\uC608\uC694. \uAE38\uAC8C \uB9D0\uD558\uC9C0 \uB9C8\uC138\uC694."
    },
    spent: {
      line: "{name} \uCABD\uC740 \uC624\uB298 \uAE30\uC6B4\uC774 \uB9CE\uC774 \uC18C\uC9C4\uB418\uAE30 \uC26C\uC6B4 \uB0A0\uC774\uC5D0\uC694. \uAC00\uBCBC\uC6B4 \uC598\uAE30\uB9CC \uD558\uACE0, \uC911\uC694\uD55C \uC598\uAE30\uB294 \uB0B4\uC77C\uB85C \uBBF8\uB8E8\uC138\uC694.",
      tip: "\uC624\uB298\uC740 \uC5F0\uB77D\uC744 \uC9E7\uAC8C \uB04A\uC73C\uC138\uC694. \uB300\uC2E0 \uB0B4\uC77C \uBA3C\uC800 \uCC59\uAE30\uBA74 \uC624\uB798 \uAE30\uC5B5\uD574\uC694."
    }
  };
  var TODAY_BOND = {
    \uC721\uD569: "\uB9D0\uC774 \uC798 \uBD99\uB294 \uB0A0",
    \uC0BC\uD569: "\uD55C \uBC29\uD5A5\uC73C\uB85C \uC798 \uC6C0\uC9C1\uC774\uB294 \uB0A0",
    \uBC18\uD569: "\uBC29\uD5A5\uC774 \uB9DE\uB294 \uB0A0",
    \uCDA9: "\uBD80\uB52A\uD788\uAE30 \uC26C\uC6B4 \uB0A0",
    \uD615: "\uC608\uBBFC\uD55C \uB370\uAC00 \uC62C\uB77C\uC624\uB294 \uB0A0",
    \uD30C: "\uC791\uC740 \uC624\uD574\uAC00 \uB0A8\uAE30 \uC26C\uC6B4 \uB0A0",
    \uD574: "\uAC19\uC740 \uB9D0\uB3C4 \uB2E4\uB974\uAC8C \uB4E4\uB9AC\uB294 \uB0A0",
    \uBB34\uAD00: "\uD2B9\uBCC4\uD788 \uBD80\uB52A\uD788\uC9C0 \uC54A\uB294 \uB0A0"
  };
  var BETWEEN = {
    smooth: {
      head: "\uC624\uB298\uC740 \uB458 \uC0AC\uC774\uC5D0 \uD798\uC774 \uC2E4\uB9AC\uB294 \uB0A0\uC774\uC5D0\uC694",
      line: "\uBA3C\uC800 \uB9D0\uC744 \uAC78\uBA74 \uC798 \uBD99\uACE0, \uAC19\uC774 \uBB58 \uC815\uD574\uB3C4 \uC5B4\uAE0B\uB098\uC9C0 \uC54A\uC544\uC694.",
      avoid: "\uC624\uB298\uC740 \uAE38\uAC8C \uC788\uC5B4\uB3C4 \uAD1C\uCC2E\uC544\uC694. \uB300\uC2E0 \uB3C8 \uC598\uAE30\uB098 \uACC4\uC0B0\uC740 \uB2E4\uC74C\uC73C\uB85C \uBBF8\uB8E8\uBA74 \uB354 \uC88B\uC544\uC694."
    },
    mixed: {
      head: "\uC624\uB298\uC740 \uD55C\uCABD\uB9CC \uD798\uC774 \uC2E4\uB9AC\uB294 \uB0A0\uC774\uC5D0\uC694",
      line: "\uBA3C\uC800 \uB9D0 \uAC70\uB294 \uCABD\uC774 \uC720\uB9AC\uD574\uC694. \uC0C1\uB300 \uB2F5\uC774 \uB2A6\uC73C\uBA74 \uAE30\uB2E4\uB824 \uC8FC\uC138\uC694.",
      avoid: "\uC624\uB298\uC740 \uD55C \uC0AC\uB78C\uB9CC \uC9C0\uCE58\uB294 \uC790\uB9AC(\uC0AC\uB78C \uB9CE\uC740 \uBAA8\uC784, \uC624\uB798 \uAE30\uB2E4\uB9AC\uB294 \uACF3)\uB294 \uD53C\uD558\uC138\uC694."
    },
    caution: {
      head: "\uC624\uB298\uC740 \uB9D0\uC744 \uD55C \uBC88 \uACE0\uB974\uB294 \uAC8C \uC88B\uC740 \uB0A0\uC774\uC5D0\uC694",
      line: "\uAC19\uC740 \uB9D0\uB3C4 \uC138\uAC8C \uB4E4\uB9AC\uB294 \uB0A0\uC774\uB77C, \uD55C \uBC88 \uBB3C\uC5B4\uBCF4\uACE0 \uB9D0\uD558\uB294 \uAC8C \uC88B\uC544\uC694.",
      avoid: "\uC624\uB298\uC740 \uC624\uB798 \uBD99\uC5B4 \uC788\uB294 \uC57D\uC18D\uC740 \uD53C\uD558\uC138\uC694. \uC9E7\uAC8C \uB9CC\uB098\uACE0 \uB2E4\uC74C\uC744 \uAE30\uC57D\uD558\uB294 \uCABD\uC774 \uC624\uB798\uAC00\uC694."
    }
  };
  var OPENERS = {
    \uBAA9: [
      "\uC694\uC998 \uC0C8\uB85C \uC2DC\uC791\uD55C \uAC70 \uC788\uC5B4\uC694? \uC800\uB294 \uD558\uB098 \uC0DD\uACBC\uC5B4\uC694.",
      "\uC694\uC998 \uBB50 \uBC30\uC6B0\uACE0 \uC788\uB2E4\uACE0 \uB4E4\uC5C8\uC5B4\uC694. \uD558\uB098\uB9CC \uC54C\uB824\uC918\uC694."
    ],
    \uD654: [
      "\uC624\uB298 \uC880 \uC2E0\uB098 \uBCF4\uC774\uB358\uB370\uC694, \uBB34\uC2A8 \uC77C \uC788\uC5C8\uC5B4\uC694?",
      "\uC694\uC998 \uC81C\uC77C \uC6C3\uACBC\uB358 \uC77C \uD558\uB098\uB9CC \uB9D0\uD574\uC918\uC694."
    ],
    \uD1A0: [
      "\uC694\uC998 \uC5B4\uB5BB\uAC8C \uC9C0\uB0B4\uB294\uC9C0 \uAD81\uAE08\uD588\uC5B4\uC694. \uD3B8\uD55C \uC598\uAE30\uBD80\uD130 \uD574\uC694.",
      "\uC694\uC998 \uC81C\uC77C \uD3B8\uD588\uB358 \uC21C\uAC04\uC774 \uC5B8\uC81C\uC608\uC694?"
    ],
    \uAE08: [
      "\uC694\uC998 \uC0B0 \uAC83 \uC911\uC5D0 \uC81C\uC77C \uB9CC\uC871\uD55C \uAC70 \uC788\uC5B4\uC694?",
      "\uC694\uC998 \uC815\uB9AC\uD558\uACE0 \uC2F6\uC740 \uAC70 \uD558\uB098 \uC788\uC5B4\uC694? \uC800\uB294 \uC788\uC5B4\uC694."
    ],
    \uC218: [
      "\uC694\uC998 \uC0DD\uAC01 \uB9CE\uC740 \uAC8C \uC788\uC5B4\uC694? \uB9D0\uD574\uC904 \uC218 \uC788\uB294 \uB9CC\uD07C\uB9CC\uC694.",
      "\uC694\uC998 \uBC24\uC5D0 \uBB50 \uD558\uBA74\uC11C \uC9C0\uB0B4\uC694?"
    ]
  };
  var PRAISE = {
    \uBE44\uAC81: {
      point: "\uC790\uAE30 \uBC29\uC2DD\uC774 \uD655\uC2E4\uD55C \uC0AC\uB78C\uC774\uB77C, \uAC19\uC774 \uD574\uC900\uB2E4\uB294 \uB9D0\uC5D0 \uC57D\uD574\uC694.",
      say: "\uB108\uB791 \uAC19\uC774 \uD558\uBA74 \uC77C\uC774 \uBE68\uB77C. \uB124\uAC00 \uC788\uC5B4\uC11C \uADF8\uB798."
    },
    \uC2DD\uC0C1: {
      point: "\uD45C\uD604\uC774 \uB9CE\uC740 \uC0AC\uB78C\uC774\uB77C, \uBC18\uC751\uC744 \uBC1B\uC73C\uBA74 \uAE30\uC6B4\uC774 \uBC14\uB85C \uC62C\uB77C\uC640\uC694.",
      say: "\uB108\uAC00 \uB9D0\uD558\uBA74 \uB4E3\uAC8C \uB3FC. \uC9C4\uC9DC \uC7AC\uBC0C\uC5B4."
    },
    \uC7AC\uC131: {
      point: "\uC2E4\uC18D\uC744 \uCC59\uAE30\uB294 \uC0AC\uB78C\uC774\uB77C, \uC4F8\uBAA8\uB97C \uC54C\uC544\uBD10 \uC8FC\uB294 \uB9D0\uC5D0 \uC57D\uD574\uC694.",
      say: "\uB108\uB791 \uC788\uC73C\uBA74 \uC77C\uC774 \uC815\uB9AC\uAC00 \uB3FC. \uC9C4\uC9DC \uB3C4\uC6C0 \uB3FC."
    },
    \uAD00\uC131: {
      point: "\uAE30\uC900\uC774 \uD655\uC2E4\uD55C \uC0AC\uB78C\uC774\uB77C, \uC2E0\uB8B0\uB97C \uB9D0\uB85C \uBC1B\uC73C\uBA74 \uC624\uB798 \uAE30\uC5B5\uD574\uC694.",
      say: "\uB108\uB294 \uB9D0\uD55C \uB300\uB85C \uD558\uB294 \uC0AC\uB78C\uC774\uB77C \uBBFF\uC5B4."
    },
    \uC778\uC131: {
      point: "\uC0DD\uAC01\uC774 \uAE4A\uC740 \uC0AC\uB78C\uC774\uB77C, \uC54C\uC544\uBD10 \uC8FC\uB294 \uB9D0\uC774 \uC870\uC6A9\uD788 \uC624\uB798 \uB0A8\uC544\uC694.",
      say: "\uB108\uB294 \uC0DD\uAC01\uC774 \uAE4A\uC5B4\uC11C \uADF8\uAC8C \uC88B\uC544."
    }
  };

  // src/core/scoring.js
  function hashStr(str) {
    let h2 = 2166136261;
    for (let i2 = 0; i2 < str.length; i2 += 1) {
      h2 ^= str.charCodeAt(i2);
      h2 = Math.imul(h2, 16777619);
    }
    return Math.abs(h2);
  }
  function pick(arr, seed) {
    if (!arr || !arr.length) return "";
    return arr[hashStr(seed) % arr.length];
  }
  function pickTwo(arr, seedA, seedB) {
    if (!arr || !arr.length) return [];
    const first = pick(arr, seedA);
    let second = pick(arr, seedB);
    if (arr.length > 1 && second === first) {
      const others = arr.filter((x2) => x2 !== first);
      second = others[hashStr(seedB) % others.length];
    }
    return [first, second];
  }
  var HARMONY = /* @__PURE__ */ new Set(["\uC721\uD569", "\uC0BC\uD569", "\uBC18\uD569"]);
  var FRICTION = /* @__PURE__ */ new Set(["\uCDA9", "\uD615", "\uD30C", "\uD574"]);
  var BAD_BRANCH = FRICTION;
  function archetypeOf(a2, b2) {
    const el2 = elementRelation(a2.dayElement, b2.dayElement).type;
    const br = branchRelation(a2.dayBranch, b2.dayBranch);
    const harmony = HARMONY.has(br);
    const friction = FRICTION.has(br);
    if (el2 === "\uC0DD") return harmony ? "bond" : friction ? "spark" : "magnet";
    if (el2 === "\uBE44") return harmony ? "mirror" : friction ? "rival" : "comfy";
    return harmony ? "pushpull" : friction ? "clash" : "tension";
  }
  var TEN_GOD_POINTS = {
    \uC815\uAD00: 5,
    \uC815\uC7AC: 5,
    \uC815\uC778: 4,
    \uC2DD\uC2E0: 4,
    \uBE44\uACAC: 1,
    \uD3B8\uC778: 1,
    \uD3B8\uAD00: 0,
    \uD3B8\uC7AC: -1,
    \uAC81\uC7AC: -2,
    \uC0C1\uAD00: -3
  };
  function sajuScoreOf(a2, b2) {
    var _a;
    const el2 = elementRelation(a2.dayElement, b2.dayElement);
    let s2 = 60;
    s2 += el2.type === "\uC0DD" ? 12 : el2.type === "\uBE44" ? 6 : -7;
    if (el2.direction === "theirsToMine") s2 += 2;
    const br = branchRelation(a2.dayBranch, b2.dayBranch);
    s2 += br === "\uC721\uD569" ? 15 : br === "\uC0BC\uD569" ? 11 : br === "\uBC18\uD569" ? 8 : br === "\uBB34\uAD00" ? 2 : br === "\uCDA9" ? -13 : br === "\uD615" ? -7 : br === "\uD30C" ? -5 : -4;
    const st2 = stemRelation(a2.dayStem, b2.dayStem);
    s2 += st2 === "\uD569" ? 5 : st2 === "\uCDA9" ? -5 : 0;
    const sameYinYang = STEMS.indexOf(a2.dayStem) % 2 === STEMS.indexOf(b2.dayStem) % 2;
    s2 += sameYinYang ? 1 : 4;
    s2 += (_a = TEN_GOD_POINTS[tenGod(a2.dayStem, b2.dayStem)]) != null ? _a : 0;
    if (a2.lacking && b2.dominant === a2.lacking) s2 += 3;
    if (b2.lacking && a2.dominant === b2.lacking) s2 += 3;
    if (a2.hourBranch && b2.hourBranch) {
      const hb = branchRelation(a2.hourBranch, b2.hourBranch);
      s2 += HARMONY.has(hb) ? 4 : hb === "\uCDA9" ? -5 : FRICTION.has(hb) ? -3 : 1;
    }
    return Math.max(32, Math.min(97, Math.round(s2)));
  }
  function chipsOf(a2, b2, arch) {
    const br = branchRelation(a2.dayBranch, b2.dayBranch);
    const st2 = stemRelation(a2.dayStem, b2.dayStem);
    const rel = elementRelation(a2.dayElement, b2.dayElement);
    const from = rel.direction === "theirsToMine" ? b2.dayElement : a2.dayElement;
    const to = rel.direction === "theirsToMine" ? a2.dayElement : b2.dayElement;
    const relChip = rel.type === "\uC0DD" ? `#${from}\uC0DD${to}` : rel.type === "\uADF9" ? `#${from}\uADF9${to}` : `#\uAC19\uC740_${a2.dayElement}`;
    const out = [
      `#\uC77C\uAC04_${a2.dayStem}${a2.dayElement}`,
      `#\uC77C\uAC04_${b2.dayStem}${b2.dayElement}`,
      relChip,
      `#\uC77C\uC9C0_${br}`
    ];
    out.push(`#${arch.tag.replace(/\s/g, "")}`);
    out.push("#\uC0AC\uC8FC\uCF00\uBBF8");
    return out;
  }
  function analyzePair(a2, b2, today) {
    const archKey = archetypeOf(a2, b2);
    const arch = ARCHETYPES[archKey];
    const score = sajuScoreOf(a2, b2);
    const pairKey2 = `${a2.key}|${b2.key}`;
    const bandBase = scoreBand(score);
    const band = { ...bandBase, line: pick(bandBase.lines || [bandBase.line], `${pairKey2}|band`) };
    const elRel = elementRelation(a2.dayElement, b2.dayElement);
    const deltaA = today ? iljinAffinity(a2, today) : 0;
    const deltaB = today ? iljinAffinity(b2, today) : 0;
    const todayScore2 = Math.max(20, Math.min(99, Math.round(score + (deltaA + deltaB) * 0.7)));
    const todayBase = scoreBand(todayScore2);
    const todayBand = { ...todayBase, line: pick(todayBase.lines || [todayBase.line], `${pairKey2}|todayband|${(today == null ? void 0 : today.date) || ""}`) };
    const bothTime = !a2.timeUnknown && !b2.timeUnknown;
    return {
      a: a2,
      b: b2,
      pairKey: pairKey2,
      archKey,
      arch,
      score,
      sajuScore: score,
      todayScore: todayScore2,
      todayBand,
      band,
      how: {
        label: bothTime ? "\uCD9C\uC0DD\uC2DC\uAC04\uAE4C\uC9C0 \uBCF8 \uCF00\uBBF8" : "\uC0DD\uB144\uC6D4\uC77C\uB85C \uBCF8 \uCF00\uBBF8",
        badge: bothTime ? "\uC0AC\uC8FC \uCF00\uBBF8 \xB7 \uC2DC\uAC04\uAE4C\uC9C0" : "\uC0AC\uC8FC \uCF00\uBBF8"
      },
      elementRelation: elRel,
      branchRelation: branchRelation(a2.dayBranch, b2.dayBranch),
      stemRelation: stemRelation(a2.dayStem, b2.dayStem),
      stemLine: stemRelationText(a2.dayStem, b2.dayStem),
      elementLine: elementRelationText(a2.dayElement, b2.dayElement),
      tenGod: tenGod(a2.dayStem, b2.dayStem),
      nickname: arch.nickname,
      tag: arch.tag,
      factBomb: pick(arch.factBomb, `${pairKey2}|fact`),
      oneLine: band.line,
      chips: chipsOf(a2, b2, arch),
      today: today ? {
        iljin: today,
        deltaA,
        deltaB,
        topic: pick(DAILY[today.stemElement].topic, `${pairKey2}|topic|${today.date}`),
        place: pick(DAILY[today.stemElement].place, `${pairKey2}|place|${today.date}`),
        mood: DAILY[today.stemElement].mood,
        relationLine: ILJIN_RELATION_LINE[elementRelation(today.stemElement, a2.dayElement).type] || ""
      } : null
    };
  }
  var elLabel = (e2) => ELEMENT_LABEL[e2] || e2 || "";
  var fmt = (text, vars) => String(text || "").replace(/\{(\w+)\}/g, (m2, k2) => {
    var _a;
    return (_a = vars[k2]) != null ? _a : m2;
  });
  var SPEED = { \uD654: 5, \uBAA9: 4, \uAE08: 3, \uD1A0: 2, \uC218: 1 };
  var EXPRESS = { \uD654: 5, \uBAA9: 4, \uAE08: 3, \uD1A0: 2, \uC218: 1 };
  function powerDynamic(a2, b2) {
    const god = tenGod(a2.dayStem, b2.dayStem);
    const r2 = ROLE[god] || ROLE.\uBE44\uACAC;
    return {
      god,
      me: r2.me,
      other: r2.other,
      line: fmt(r2.line, { a: a2.name, b: b2.name }),
      tip: fmt(r2.tip, { a: a2.name, b: b2.name })
    };
  }
  function originOf(a2, b2) {
    const rel = elementRelation(a2.dayElement, b2.dayElement);
    const key = rel.type === "\uBE44" ? "same" : `${rel.type}:${rel.direction}`;
    const meet = MEET[key] || MEET.same;
    const vars = { meEl: elLabel(a2.dayElement), otherEl: elLabel(b2.dayElement), a: a2.name, b: b2.name };
    const fill = [];
    if (b2.dominant === a2.lacking) fill.push(fmt(FILL.gives, { b: b2.name, lack: elLabel(a2.lacking) }));
    if (a2.dominant === b2.lacking) fill.push(fmt(FILL.takes, { b: b2.name, over: elLabel(a2.dominant) }));
    if (!fill.length) {
      fill.push(a2.lacking === b2.lacking ? fmt(FILL.sameLack, { lack: elLabel(a2.lacking) }) : fmt(FILL.else, { b: b2.name, lack: elLabel(a2.lacking) }));
    }
    const br = branchRelation(a2.dayBranch, b2.dayBranch);
    const st2 = stemRelation(a2.dayStem, b2.dayStem);
    const joins = [BRANCH_MEET[br] || BRANCH_MEET.\uBB34\uAD00];
    if (STEM_MEET[st2]) joins.push(STEM_MEET[st2]);
    const workOf = (p3) => `${p3.name} \uCABD\uC740 ${WORK[p3.dayElement].speed}. \uBCF4\uACE0\uD560 \uB550 ${WORK[p3.dayElement].report}.`;
    const speedA = SPEED[a2.dayElement] || 3;
    const speedB = SPEED[b2.dayElement] || 3;
    const gap = Math.abs(speedA - speedB);
    const fast = speedA > speedB ? a2.name : b2.name;
    const slow = speedA > speedB ? b2.name : a2.name;
    const workDiff = fmt(WORK_GAP[gap >= 2 ? "far" : gap === 1 ? "near" : "same"], { fast, slow });
    const lifeOf = (p3) => `${p3.name} \uCABD\uC740 ${LIFE[p3.dayBranchElement] || LIFE[p3.dayElement]}.`;
    const talkOf2 = (p3) => `${p3.name} \uCABD \uB9D0\uD22C\uB294 ${TALK[p3.godDominant] || TALK.\uBE44\uACAC}\uC774\uC5D0\uC694.`;
    const exA = EXPRESS[a2.dayBranchElement] || 3;
    const exB = EXPRESS[b2.dayBranchElement] || 3;
    const lifeDiff = Math.abs(exA - exB) >= 2 ? "\uC11C\uC6B4\uD55C \uB0A0 \uD45C\uD604 \uC18D\uB3C4\uAC00 \uB2EC\uB77C\uC11C, \uD55C\uCABD\uC740 \uBC8C\uC368 \uB9D0\uD588\uB294\uB370 \uD55C\uCABD\uC740 \uC544\uC9C1 \uC815\uB9AC \uC911\uC774\uC5D0\uC694. \uB9D0\uC774 \uB098\uC62C \uB54C\uAE4C\uC9C0 \uAE30\uB2E4\uB824 \uC8FC\uB294 \uCABD\uC774 \uC774\uACA8\uC694." : "\uAC10\uC815\uC744 \uAEBC\uB0B4\uB294 \uC18D\uB3C4\uAC00 \uBE44\uC2B7\uD574\uC11C, \uC11C\uC6B4\uD568\uC774 \uC624\uB798 \uB0A8\uC9C0 \uC54A\uC544\uC694.";
    return {
      elementKey: key,
      meet: { title: meet.title, line: fmt(meet.line, vars), tip: fmt(meet.tip, vars) },
      fill,
      joins,
      work: { a: workOf(a2), b: workOf(b2), diff: workDiff },
      life: {
        a: lifeOf(a2),
        b: lifeOf(b2),
        talkA: talkOf2(a2),
        talkB: talkOf2(b2),
        diff: lifeDiff,
        comfort: `${b2.name} \uCABD\uC740 ${COMFORT[b2.godDominant] || COMFORT.\uBE44\uACAC} \uD3B8\uD574\uC838\uC694.`
      }
    };
  }
  function dayLevel(v3) {
    if (v3 >= 4) return "up";
    if (v3 >= 1) return "ok";
    if (v3 >= -3) return "low";
    return "spent";
  }
  function todayVerdict(pair2, today) {
    var _a, _b;
    if (!today) return "mixed";
    const { a: a2, b: b2 } = pair2;
    const bondKeys = [branchRelation(today.branch, a2.dayBranch), branchRelation(today.branch, b2.dayBranch)];
    const bad = bondKeys.filter((k2) => BAD_BRANCH.has(k2)).length;
    const sum = (((_a = pair2.today) == null ? void 0 : _a.deltaA) || 0) + (((_b = pair2.today) == null ? void 0 : _b.deltaB) || 0);
    const score = pair2.todayScore || 0;
    if (bad >= 2 || sum <= -6 || score < 55) return "caution";
    if (bad === 0 && sum >= 4 && score >= 70) return "smooth";
    return "mixed";
  }
  function todayPairView(pair2, today, golden = "") {
    var _a, _b, _c, _d;
    const { a: a2, b: b2 } = pair2;
    const deltaB = ((_a = pair2.today) == null ? void 0 : _a.deltaB) || 0;
    const bondOf = (p3) => TODAY_BOND[branchRelation(today.branch, p3.dayBranch)] || TODAY_BOND.\uBB34\uAD00;
    const bondA = bondOf(a2);
    const bondB = bondOf(b2);
    const verdict = todayVerdict(pair2, today);
    const between = BETWEEN[verdict];
    let level = dayLevel(deltaB);
    if ((verdict === "smooth" || pair2.todayScore >= 78) && (level === "spent" || level === "low")) level = "ok";
    if ((verdict === "caution" || pair2.todayScore < 62) && level === "up") level = "ok";
    const st2 = THEIR_DAY[level];
    const soft = level === "spent" || level === "low";
    return {
      verdict,
      level,
      state: { line: fmt(st2.line, { name: b2.name }), tip: st2.tip },
      between: {
        head: between.head,
        bonds: `\uC624\uB298 ${a2.name} \uCABD\uC740 ${bondA}, ${b2.name} \uCABD\uC740 ${bondB} \u2014 \uC774\uB807\uAC8C \uAC08\uB824\uC694.`,
        /* 카드에 짧은 키워드 두 개로 바로 보여준다 — 각자 오늘 어떤 자리인지 */
        bondA,
        bondB,
        advice: soft && verdict === "mixed" ? "\uC624\uB298\uC740 \uAE38\uAC8C \uBD99\uC9C0 \uB9D0\uACE0 \uC9E7\uAC8C \uC548\uBD80\uB9CC \uB098\uB220 \uBCF4\uC138\uC694." : between.line,
        avoid: soft ? BETWEEN.caution.avoid : between.avoid
      },
      talk: {
        topic: ((_b = pair2.today) == null ? void 0 : _b.topic) || "",
        mood: ((_c = pair2.today) == null ? void 0 : _c.mood) || "",
        place: ((_d = pair2.today) == null ? void 0 : _d.place) || "",
        golden
      }
    };
  }
  function remedyOf(pair2, verdict = "mixed") {
    var _a, _b, _c;
    const { b: b2 } = pair2;
    const fight = talkOf(pair2, "fight");
    const closer = talkOf(pair2, "closer");
    const date = ((_b = (_a = pair2.today) == null ? void 0 : _a.iljin) == null ? void 0 : _b.date) || "";
    const opener = pick(OPENERS[b2.dayElement] || OPENERS.\uD1A0, `${pair2.pairKey}|opener|${date}`);
    const praise = PRAISE[b2.godDominant] || PRAISE.\uBE44\uAC81;
    return {
      mines: (fight.bans || []).filter(Boolean),
      opener,
      praise: { point: praise.point, say: praise.say },
      place: ((_c = pair2.today) == null ? void 0 : _c.place) || "\uC870\uC6A9\uD788 \uC624\uB798 \uC549\uC544 \uC788\uC744 \uC218 \uC788\uB294 \uACF3",
      avoid: (BETWEEN[verdict] || BETWEEN.mixed).avoid,
      action: (closer.cheats || [])[0] || ""
    };
  }
  function talkOf(pair2, situationKey) {
    const { arch, pairKey: pairKey2, b: b2 } = pair2;
    const sit = arch[situationKey] || arch.usual;
    const seed = `${pairKey2}|${situationKey}`;
    return {
      situation: SITUATIONS.find((s2) => s2.key === situationKey) || SITUATIONS[0],
      point: pick(sit.point, `${seed}|point`),
      bans: pickTwo(sit.ban, `${seed}|ban1`, `${seed}|ban2`).filter(Boolean),
      cheats: pickTwo(sit.cheat, `${seed}|cheat`, `${seed}|cheat2`).filter(Boolean),
      doTogether: pick(sit.doTogether, `${seed}|do`),
      fightTogether: pick(sit.fightTogether, `${seed}|fight`),
      toneLine: null,
      label: (b2 == null ? void 0 : b2.name) || "\uC0C1\uB300"
    };
  }
  var BRANCH_HOUR_START = (i2) => (i2 * 2 + 23) % 24;
  function hourRangeLabel(start, end) {
    const prefix = start < 12 ? "\uC624\uC804" : start < 18 ? "\uC624\uD6C4" : "\uBC24";
    const to12 = (h2) => h2 > 12 ? h2 - 12 : h2;
    const a2 = start === 0 ? 12 : to12(start);
    const b2 = end === 0 ? 12 : to12(end);
    return `${prefix} ${a2}\uC2DC~${b2}\uC2DC`;
  }
  function pairGolden(pair2, today) {
    const { a: a2, b: b2 } = pair2;
    const scores = BRANCHES.map((br, i2) => {
      let s2 = 0;
      [a2, b2].forEach((p3) => {
        const rel = branchRelation(br, p3.dayBranch);
        s2 += HARMONY.has(rel) ? 3 : rel === "\uBB34\uAD00" ? 0 : -2;
      });
      const el2 = BRANCH_ELEMENT[i2];
      if (el2 === a2.lacking) s2 += 1;
      if (el2 === b2.lacking) s2 += 1;
      if (today && br === today.branch) s2 += 1;
      return s2;
    });
    let bestIdx = 0;
    let bestVal = -99;
    scores.forEach((s2, i2) => {
      if (s2 > bestVal) {
        bestVal = s2;
        bestIdx = i2;
      }
    });
    let worstIdx = (bestIdx + 6) % 12;
    let worstVal = 99;
    scores.forEach((s2, i2) => {
      if (i2 === bestIdx) return;
      if (s2 < worstVal) {
        worstVal = s2;
        worstIdx = i2;
      }
    });
    const start = BRANCH_HOUR_START(bestIdx);
    const end = (start + 2) % 24;
    const wStart = BRANCH_HOUR_START(worstIdx);
    const wEnd = (wStart + 2) % 24;
    const tone = (v3) => v3 >= 4 ? "good" : v3 >= 1 ? "ok" : "low";
    return {
      label: hourRangeLabel(start, end),
      branch: BRANCHES[bestIdx],
      tone: tone(bestVal),
      avoid: hourRangeLabel(wStart, wEnd),
      avoidBranch: BRANCHES[worstIdx],
      avoidTone: tone(worstVal)
    };
  }
  function dailyMatches(me2, people, today) {
    if (!people.length) return { nice: null, worst: null };
    const scored = people.map((p3) => {
      const pair2 = analyzePair(me2, p3, today);
      return { person: p3, pair: pair2, score: pair2.todayScore };
    }).sort((x2, y2) => y2.score - x2.score);
    return { nice: scored[0], worst: scored[scored.length - 1] };
  }
  function analyzeGroup(me2, people, today) {
    const members = [me2, ...people];
    const pairs = [];
    for (let i2 = 0; i2 < members.length; i2 += 1) {
      for (let j2 = i2 + 1; j2 < members.length; j2 += 1) {
        pairs.push(analyzePair(members[i2], members[j2], today));
      }
    }
    pairs.sort((x2, y2) => y2.score - x2.score);
    const moodPerson = [...people].sort((x2, y2) => {
      const sx = x2.dayElement === "\uD654" ? 3 : x2.dayElement === "\uBAA9" ? 2 : x2.dayElement === "\uD1A0" ? 1 : 0;
      const sy = y2.dayElement === "\uD654" ? 3 : y2.dayElement === "\uBAA9" ? 2 : y2.dayElement === "\uD1A0" ? 1 : 0;
      return sy - sx;
    })[0];
    const elementGap = ELEMENTS.map((e2) => ({
      e: e2,
      n: members.reduce((acc, m2) => acc + m2.elementCount[e2], 0)
    })).sort((x2, y2) => x2.n - y2.n)[0];
    const avg = Math.round(pairs.reduce((acc, p3) => acc + p3.score, 0) / pairs.length);
    return {
      members,
      pairs,
      avg,
      best: pairs[0],
      conflict: pairs[pairs.length - 1],
      moodPerson,
      elementGap: elementGap.e,
      totalScore: avg
    };
  }
  function motherOf(el2) {
    return Object.keys(GENERATES).find((k2) => GENERATES[k2] === el2) || "\uC218";
  }
  function bestPartner(me2, people, today = null) {
    var _a;
    if (!me2 || !people.length) return null;
    const lack = me2.lacking || "\uC218";
    const yong = ((_a = me2.yongsin) == null ? void 0 : _a.element) || motherOf(me2.dayElement);
    const targets = [...new Set([yong, lack].filter(Boolean))];
    const ranked = people.map((p3) => {
      const pair2 = analyzePair(me2, p3, today);
      let supply = 0;
      targets.forEach((el2, idx) => {
        var _a2;
        supply += (((_a2 = p3.elementCount) == null ? void 0 : _a2[el2]) || 0) * (idx === 0 ? 3 : 2);
      });
      if (p3.dominant && targets.includes(p3.dominant)) supply += 2;
      const fit = Math.round(supply * 7 + pair2.score * 0.35);
      return { person: p3, pair: pair2, supply, fit };
    }).sort((x2, y2) => y2.fit - x2.fit || y2.pair.score - x2.pair.score);
    const top = ranked[0];
    const filled = targets.filter((el2) => {
      var _a2;
      return (((_a2 = top.person.elementCount) == null ? void 0 : _a2[el2]) || 0) > 0;
    });
    return {
      person: top.person,
      pair: top.pair,
      fits: filled,
      supply: top.supply,
      rest: ranked.slice(1)
    };
  }

  // src/content/today.js
  var TODAY_ELEMENT = {
    \uBAA9: {
      image: "\uD070 \uB098\uBB34",
      vibe: "\uC704\uB85C \uBED7\uB294",
      color: "\uCD08\uB85D",
      colorHex: "#2FA36B",
      direction: "\uB3D9\uCABD",
      place: "\uCC3D\uAC00\xB7\uB098\uBB34 \uBCF4\uC774\uB294 \uC790\uB9AC",
      line: "\uC0C8\uB85C \uC2DC\uC791\uD558\uB294 \uCABD\uC73C\uB85C \uAE30\uC6B4\uC774 \uBED7\uB294 \uB0A0\uC774\uC5D0\uC694"
    },
    \uD654: {
      image: "\uD55C\uB0AE\uC758 \uBCD5",
      vibe: "\uD65C\uD65C \uC624\uB974\uB294",
      color: "\uBE68\uAC15",
      colorHex: "#FF5A5E",
      direction: "\uB0A8\uCABD",
      place: "\uBC1D\uACE0 \uC0AC\uB78C \uB9CE\uC740 \uC790\uB9AC",
      line: "\uB4DC\uB7EC\uB0B4\uACE0 \uB370\uC6B0\uB294 \uCABD\uC73C\uB85C \uAE30\uC6B4\uC774 \uC624\uB974\uB294 \uB0A0\uC774\uC5D0\uC694"
    },
    \uD1A0: {
      image: "\uB450\uD23C\uD55C \uD759",
      vibe: "\uAC00\uB77C\uC549\uC544 \uBC84\uD2F0\uB294",
      color: "\uB178\uB791",
      colorHex: "#C88A3D",
      direction: "\uC775\uC219\uD55C \uC9D1 \uADFC\uCC98",
      place: "\uC9D1 \uADFC\uCC98 \uC775\uC219\uD55C \uC790\uB9AC",
      line: "\uC911\uC2EC\uC744 \uC7A1\uACE0 \uBC84\uD2F0\uB294 \uCABD\uC73C\uB85C \uAE30\uC6B4\uC774 \uAC00\uB77C\uC549\uB294 \uB0A0\uC774\uC5D0\uC694"
    },
    \uAE08: {
      image: "\uBCBC\uB9B0 \uCE7C",
      vibe: "\uB05D\uC744 \uB9FA\uB294",
      color: "\uD770\uC0C9",
      colorHex: "#7B8794",
      direction: "\uC11C\uCABD",
      place: "\uC815\uB9AC\uB41C \uCC45\uC0C1\xB7\uC870\uC6A9\uD55C \uC790\uB9AC",
      line: "\uC815\uB9AC\uD558\uACE0 \uB04A\uB294 \uCABD\uC73C\uB85C \uAE30\uC6B4\uC774 \uC11C\uB294 \uB0A0\uC774\uC5D0\uC694"
    },
    \uC218: {
      image: "\uAE4A\uC740 \uBB3C",
      vibe: "\uC870\uC6A9\uD788 \uC2A4\uBA70\uB4DC\uB294",
      color: "\uD30C\uB791",
      colorHex: "#3182F6",
      direction: "\uBD81\uCABD",
      place: "\uC870\uC6A9\uD558\uACE0 \uBB3C \uAC00\uAE4C\uC6B4 \uC790\uB9AC",
      line: "\uC77D\uACE0 \uC2A4\uBA70\uB4DC\uB294 \uCABD\uC73C\uB85C \uAE30\uC6B4\uC774 \uD750\uB974\uB294 \uB0A0\uC774\uC5D0\uC694"
    }
  };
  var TODAY_RELATION = {
    in: {
      label: "\uCC44\uC6CC\uC9C0\uB294 \uB0A0",
      lines: [
        "\uC624\uB298\uC740 \uAE30\uC6B4\uC774 \uB0B4 \uC548\uC73C\uB85C \uBAA8\uC5EC\uC694. \uBA38\uB9AC\uAC00 \uB9D1\uACE0 \uC9D1\uC911\uC774 \uC798 \uB418\uB2C8, \uBBF8\uB904\uB454 \uC815\uB9AC \uD558\uB098\uB97C \uB05D\uB0B4\uAE30 \uC88B\uC544\uC694.",
        "\uC624\uB298\uC740 \uC6B4\uC774 \uB0B4 \uD3B8\uC774\uC5D0\uC694. \uC0C8\uB85C \uBC8C\uC774\uAE30\uBCF4\uB2E4 \uC815\uB9AC\uD574 \uB454 \uAC78 \uB9C8\uBB34\uB9AC\uD558\uBA74 \uACB0\uACFC\uAC00 \uB0A8\uC544\uC694.",
        "\uC624\uB298\uC740 \uCC44\uC6CC\uC9C0\uB294 \uB0A0\uC774\uC5D0\uC694. \uBAB8\uC774 \uAC00\uBCCD\uACE0 \uD310\uB2E8\uC774 \uBE68\uB77C\uC9C0\uB2C8, \uBBF8\uB904\uB454 \uACB0\uC815 \uD558\uB098\uB294 \uC624\uB298 \uB0B4\uB824\uB3C4 \uB3FC\uC694."
      ]
    },
    out: {
      label: "\uD37C\uC8FC\uB294 \uB0A0",
      lines: [
        "\uC624\uB298\uC740 \uB0B4 \uAE30\uC6B4\uC774 \uBC16\uC73C\uB85C \uB098\uAC00\uC694. \uC77C\uC740 \uC798 \uB418\uB294\uB370 \uC0AC\uB78C\uC5D0\uAC8C \uB2E4 \uC368\uBC84\uB9AC\uBA74 \uC800\uB141\uC5D0 \uD145 \uBE44\uC5B4\uC694. \uC911\uAC04\uC5D0 \uD55C \uBC88 \uB04A\uC5B4 \uC26C\uC138\uC694.",
        "\uC624\uB298\uC740 \uB0B4\uAC00 \uBA3C\uC800 \uC6C0\uC9C1\uC5EC\uC57C \uAD74\uB7EC\uAC00\uC694. \uC124\uBA85\uD560 \uC77C\uC774 \uB298\uACE0, \uB0A8 \uCC59\uAE30\uB2E4 \uB0B4 \uC77C\uC774 \uBC00\uB9AC\uAE30 \uC26C\uC6CC\uC694.",
        "\uC624\uB298\uC740 \uC7AC\uC8FC\uAC00 \uB4DC\uB7EC\uB098\uB294 \uB0A0\uC774\uC5D0\uC694. \uB2E4\uB9CC \uB2E4 \uD574\uC8FC\uBA74 \uACE0\uB9D9\uB2E4\uB294 \uB9D0\uB9CC \uB0A8\uC73C\uB2C8, \uD558\uB098\uB294 \uB0B4 \uBAAB\uC73C\uB85C \uB0A8\uACA8\uB450\uC138\uC694."
      ]
    },
    same: {
      label: "\uACB0\uC774 \uB9DE\uB294 \uB0A0",
      lines: [
        "\uC624\uB298\uC740 \uB0B4 \uACB0\uC774\uB791 \uAC19\uC740 \uAE30\uC6B4\uC774 \uB3C4\uB294 \uB0A0\uC774\uC5D0\uC694. \uD3C9\uC18C \uD558\uB358 \uB300\uB85C \uD558\uBA74 \uBB34\uB9AC \uC5C6\uC774 \uC9C0\uB098\uAC00\uACE0, \uCDE8\uD5A5\uC774 \uBE44\uC2B7\uD55C \uC0AC\uB78C\uACFC \uB9D0\uC774 \uC798 \uD1B5\uD574\uC694.",
        "\uC624\uB298\uC740 \uD798 \uBE7C\uACE0 \uAC00\uB3C4 \uB418\uB294 \uB0A0\uC774\uC5D0\uC694. \uD06C\uAC8C \uBC8C\uC774\uC9C0 \uB9D0\uACE0 \uD558\uB358 \uAC78 \uC774\uC5B4\uAC00\uBA74 \uC54C\uC544\uC11C \uAD74\uB7EC\uAC00\uC694.",
        "\uC624\uB298\uC740 \uD150\uC158\uC774 \uACE0\uB978 \uB0A0\uC774\uC5D0\uC694. \uD280\uC9C0\uB3C4 \uAC00\uB77C\uC549\uC9C0\uB3C4 \uC54A\uC73C\uB2C8 \uD558\uB8E8 \uC21C\uC11C\uB300\uB85C \uC6C0\uC9C1\uC774\uBA74 \uD3B8\uD574\uC694."
      ]
    },
    press: {
      label: "\uB20C\uB9AC\uB294 \uB0A0",
      lines: [
        "\uC624\uB298\uC740 \uAE30\uC6B4\uC774 \uB098\uB97C \uB204\uB974\uB294 \uB0A0\uC774\uC5D0\uC694. \uC0AC\uC18C\uD55C \uC77C\uC5D0 \uC608\uBBFC\uD574\uC9C0\uACE0 \uB9D0\uC774 \uC138\uAC8C \uB098\uAC00\uAE30 \uC27D\uC8E0. \uC911\uC694\uD55C \uACB0\uC815\uC740 \uD558\uB8E8 \uBBF8\uB8E8\uC138\uC694.",
        "\uC624\uB298\uC740 \uBAB8\uC774 \uBA3C\uC800 \uBB34\uAC70\uC6B4 \uB0A0\uC774\uC5D0\uC694. \uC77C\uC774 \uBAB0\uB9AC\uBA74 \uC9DC\uC99D\uC774 \uB9D0\uB85C \uB098\uAC00\uB2C8, \uB2F5\uC7A5\uC740 \uD55C \uBC15\uC790 \uB450\uACE0 \uD558\uC138\uC694.",
        "\uC624\uB298\uC740 \uBC84\uD2F0\uB294 \uB0A0\uC774\uC5D0\uC694. \uC0C8\uB85C \uBC8C\uC774\uC9C0 \uB9D0\uACE0 \uD558\uB358 \uAC83\uB9CC \uC815\uB9AC\uD574\uB3C4 \uCDA9\uBD84\uD574\uC694."
      ]
    },
    push: {
      label: "\uBC00\uC5B4\uC57C \uD558\uB294 \uB0A0",
      lines: [
        "\uC624\uB298\uC740 \uB0B4\uAC00 \uD798\uC744 \uC368\uC11C \uBC00\uC5B4\uC57C \uD558\uB294 \uB0A0\uC774\uC5D0\uC694. \uBC00\uBA74 \uBC00\uB9AC\uB294 \uB300\uB85C \uB418\uC9C0\uB9CC, \uC138\uAC8C \uB098\uAC00\uBA74 \uAD00\uACC4\uAC00 \uC0C1\uD574\uC694.",
        "\uC624\uB298\uC740 \uAE30\uC900\uC744 \uC138\uC6CC\uC57C \uD558\uB294 \uB0A0\uC774\uC5D0\uC694. \uC560\uB9E4\uD558\uAC8C \uB118\uAE30\uBA74 \uB4A4\uC5D0 \uC190\uD574\uB97C \uBCF4\uB2C8 \uD55C \uBC88\uC740 \uB610\uBC15\uB610\uBC15 \uB9D0\uD558\uC138\uC694.",
        "\uC624\uB298\uC740 \uC815\uB9AC\uD558\uB294 \uB0A0\uC774\uC5D0\uC694. \uB300\uCDA9 \uB118\uAE34 \uC77C \uD558\uB098\uB97C \uB05D\uB0B4\uB450\uBA74 \uB2E4\uC74C \uC8FC\uAC00 \uD3B8\uD574\uC838\uC694."
      ]
    }
  };
  var TODAY_POINTS = {
    in: {
      work: [
        "\uC624\uC804\uC5D0 \uC0DD\uAC01\uC774 \uD544\uC694\uD55C \uC77C\uBD80\uD130 \uD558\uC138\uC694. \uC624\uD6C4\uC5D4 \uC9D1\uC911\uC774 \uD750\uB824\uC838\uC694.",
        "\uD63C\uC790 \uC9D1\uC911\uD558\uB294 \uC2DC\uAC04\uC744 \uBA3C\uC800 \uC7A1\uC73C\uC138\uC694. \uC624\uB298\uC740 \uADF8 \uC2DC\uAC04\uC5D0 \uC81C\uC77C \uB9CE\uC774 \uB0A8\uC544\uC694."
      ],
      money: [
        "\uB4E4\uC5B4\uC62C \uB3C8\uC740 \uD55C \uBC88 \uD655\uC778\uD558\uBA74 \uC88B\uC544\uC694. \uC815\uC0B0\uACFC \uD658\uAE09 \uB0B4\uC5ED\uC744 \uBCF4\uC138\uC694.",
        "\uCDA9\uB3D9 \uACB0\uC81C\uB9CC \uD53C\uD558\uBA74 \uC624\uB298 \uC9C0\uAC11\uC740 \uAD1C\uCC2E\uC544\uC694. \uC0AC\uAE30 \uC804\uC5D0 \uD558\uB8E8 \uB450\uC138\uC694."
      ],
      people: [
        "\uC624\uB298\uC740 \uB0B4\uAC00 \uB9D0\uC744 \uACE0\uB974\uBA74 \uC0AC\uC774\uAC00 \uD3B8\uD574\uC838\uC694. \uC9E7\uAC8C \uD655\uC778 \uD55C \uBC88 \uD558\uC138\uC694.",
        "\uB9D0\uC218\uAC00 \uC801\uC5B4\uB3C4 \uAD1C\uCC2E\uC740 \uB0A0\uC774\uC5D0\uC694. \uB300\uC2E0 \uAD81\uAE08\uD55C \uAC74 \uD55C \uBC88 \uB354 \uBB3C\uC5B4\uBCF4\uC138\uC694."
      ]
    },
    out: {
      work: [
        "\uC77C\uC774 \uBAB0\uB9AC\uB294 \uB0A0\uC774\uC5D0\uC694. \uC624\uC804\uC5D0 \uC81C\uC77C \uBB34\uAC70\uC6B4 \uD558\uB098\uB9CC \uB05D\uB0B4\uACE0 \uB098\uBA38\uC9C0\uB294 \uB0B4\uC77C\uB85C \uB118\uAE30\uC138\uC694.",
        "\uC124\uBA85\uD560 \uC77C\uC774 \uB9CE\uC544\uC838\uC694. \uB9D0\uB85C \uB2E4 \uD558\uC9C0 \uB9D0\uACE0 \uD55C \uC7A5\uC73C\uB85C \uC815\uB9AC\uD574 \uBCF4\uC5EC\uC8FC\uC138\uC694."
      ],
      money: [
        "\uC4F0\uB294 \uB3C8\uC774 \uB298\uC5B4\uB098\uB294 \uB0A0\uC774\uC5D0\uC694. \uCE74\uB4DC \uD55C\uB3C4\uBD80\uD130 \uC815\uD574\uB193\uACE0 \uC2DC\uC791\uD558\uC138\uC694.",
        "\uB0A8 \uCC59\uAE30\uB2E4 \uC9C0\uCD9C\uC774 \uC0C8\uAE30 \uC26C\uC6CC\uC694. \uC624\uB298\uC740 \uD55C \uBC88\uB9CC \uC0AC\uC8FC\uC138\uC694."
      ],
      people: [
        "\uB2E4 \uD574\uC8FC\uBA74 \uACE0\uB9D9\uB2E4\uB294 \uB9D0\uB9CC \uB0A8\uC544\uC694. \uC548 \uB418\uB294 \uAC74 \uC548 \uB41C\uB2E4\uACE0 \uB9D0\uD558\uC138\uC694.",
        "\uD53C\uACE4\uC774 \uB9D0\uD22C\uB85C \uB098\uAC00\uAE30 \uC26C\uC6CC\uC694. \uC57D\uC18D\uC740 \uC9E7\uAC8C \uC7A1\uACE0 \uC77C\uCC0D \uBE60\uC9C0\uC138\uC694."
      ]
    },
    same: {
      work: [
        "\uD3C9\uC18C \uC18D\uB3C4\uB300\uB85C \uD558\uBA74 \uB418\uB294 \uB0A0\uC774\uC5D0\uC694. \uC0C8\uB85C \uBC8C\uC774\uC9C0 \uB9D0\uACE0 \uD558\uB358 \uC77C\uC744 \uB9C8\uBB34\uB9AC\uD558\uC138\uC694.",
        "\uB208\uC5D0 \uB744\uB294 \uC131\uACFC\uBCF4\uB2E4 \uC2E4\uC218 \uC5C6\uC774 \uAC00\uB294 \uAC8C \uC774\uB4DD\uC774\uC5D0\uC694. \uD55C \uBC88 \uB354 \uD655\uC778\uD558\uACE0 \uB118\uAE30\uC138\uC694."
      ],
      money: [
        "\uB4E4\uC5B4\uC628 \uB9CC\uD07C \uB098\uAC00\uB294 \uB0A0\uC774\uC5D0\uC694. \uACE0\uC815 \uC9C0\uCD9C \uD55C \uC904\uB9CC \uC810\uAC80\uD558\uC138\uC694.",
        "\uD070 \uACB0\uC815\uBCF4\uB2E4 \uC0DD\uD65C\uBE44 \uC815\uB9AC\uC608\uC694. \uAD6C\uB3C5 \uD558\uB098\uB9CC \uC815\uB9AC\uD574\uB3C4 \uB0A8\uB294 \uAC8C \uC788\uC5B4\uC694."
      ],
      people: [
        "\uD3B8\uD55C \uC0AC\uB78C\uACFC \uD3B8\uD558\uAC8C \uC9C0\uB0B4\uC138\uC694. \uC0C8\uB85C \uB9CC\uB098\uB294 \uC790\uB9AC\uBCF4\uB2E4 \uC544\uB294 \uC0AC\uB78C\uC774 \uB098\uC544\uC694.",
        "\uB9D0 \uC548 \uD574\uB3C4 \uD1B5\uD558\uB294 \uC0AC\uC774\uB77C\uB3C4 \uD55C \uBC88\uC740 \uBB3C\uC5B4\uBCF4\uC138\uC694. \uC624\uD574\uAC00 \uC2F9 \uD2B8\uAE30 \uC26C\uC6B4 \uB0A0\uC774\uC5D0\uC694."
      ]
    },
    press: {
      work: [
        "\uC77C\uC774 \uBAB0\uB9AC\uACE0 \uC9DC\uC99D\uC774 \uC62C\uB77C\uC624\uB294 \uB0A0\uC774\uC5D0\uC694. \uD68C\uC758\uC5D0\uC11C \uC989\uC11D \uBC18\uBC15\uC740 \uC0BC\uAC00\uACE0, \uB2F5\uC7A5\uC740 \uD55C \uBC15\uC790 \uB450\uACE0 \uD558\uC138\uC694.",
        "\uC911\uC694\uD55C \uACB0\uC815\uACFC \uACC4\uC57D\uC740 \uC624\uB298 \uB9D0\uACE0 \uB0B4\uC77C\uB85C. \uB300\uC2E0 \uAE09\uD55C \uBD88 \uD558\uB098\uB9CC \uB044\uACE0 \uD1F4\uADFC\uD558\uC138\uC694."
      ],
      money: [
        "\uD070 \uC9C0\uCD9C\uC740 \uD558\uB8E8 \uBBF8\uB8E8\uC138\uC694. \uD765\uBD84\uD574\uC11C \uACB0\uC81C\uD558\uB294 \uAC74 \uC624\uB298 \uD53C\uD558\uC138\uC694.",
        "\uC0C8\uB294 \uB3C8\uC774 \uB208\uC5D0 \uB744\uB294 \uB0A0\uC774\uC5D0\uC694. \uACB0\uC81C \uB0B4\uC5ED\uC744 \uD55C \uBC88 \uD6D1\uC5B4\uBCF4\uC138\uC694."
      ],
      people: [
        "\uB9D0\uC774 \uC138\uAC8C \uB098\uAC00\uAE30 \uC26C\uC6CC\uC694. \uACB0\uB860\uBD80\uD130 \uB9D0\uD558\uC9C0 \uB9D0\uACE0 \uD55C \uBC88 \uBB3C\uC5B4\uBCF4\uACE0 \uB9D0\uD558\uC138\uC694.",
        "\uC608\uBBFC\uD55C \uC598\uAE30\uB294 \uC624\uB298 \uAEBC\uB0B4\uC9C0 \uB9C8\uC138\uC694. \uB9CC\uB098\uBA74 \uAC00\uBCBC\uC6B4 \uC598\uAE30\uB9CC \uD558\uC138\uC694."
      ]
    },
    push: {
      work: [
        "\uC624\uB298 \uCC98\uB9AC\uD560 \uC77C\uC740 \uD558\uB098\uB9CC \uACE0\uB974\uC138\uC694. \uC5EC\uB7EC \uAC1C\uB97C \uAC19\uC774 \uBC00\uBA74 \uB2E4 \uBC18\uCBE4\uC5D0\uC11C \uBA48\uCDB0\uC694.",
        "\uB0B4\uAC00 \uBC29\uD5A5\uC744 \uC7A1\uC544\uC57C \uD480\uB9AC\uB294 \uB0A0\uC774\uC5D0\uC694. \uC560\uB9E4\uD558\uAC8C \uB0A8\uC740 \uC77C \uD558\uB098\uB97C \uC9C0\uAE08 \uC815\uB9AC\uD574\uB450\uC138\uC694."
      ],
      money: [
        "\uC870\uAC74\uC740 \uAF2D \uBB38\uC11C\uB85C \uB0A8\uAE30\uC138\uC694. \uAD6C\uB450\uB85C \uB118\uAE30\uBA74 \uC624\uB298 \uD55C \uAC74\uC740 \uC0C8\uAE30 \uC26C\uC6CC\uC694.",
        "\uBBF8\uB904\uB454 \uC774\uCCB4\uC640 \uC815\uC0B0 \uD558\uB098\uB294 \uC624\uB298 \uCC98\uB9AC\uD558\uC138\uC694. \uBBF8\uB8E8\uBA74 \uC78A\uC5B4\uBC84\uB9AC\uAE30 \uC26C\uC6B4 \uB0A0\uC774\uC5D0\uC694."
      ],
      people: [
        "\uB9D0\uB85C \uC774\uAE30\uB824 \uB4E4\uBA74 \uB0A8\uB294 \uAC8C \uC5C6\uC5B4\uC694. \uACB0\uB860\uB9CC \uC9E7\uAC8C \uB9D0\uD558\uACE0 \uB118\uAE30\uC138\uC694.",
        "\uBB34\uB9AC\uD55C \uBD80\uD0C1\uC740 \uC624\uB298 \uC815\uC911\uD788 \uAC70\uC808\uD558\uC138\uC694. \uC120\uC744 \uADF8\uC5B4\uC57C \uD3B8\uD55C \uB0A0\uC774\uC5D0\uC694."
      ]
    }
  };
  var TODAY_AVOID = {
    in: "\uBA38\uB9BF\uC18D\uC73C\uB85C\uB9CC \uC815\uB9AC\uD558\uAE30",
    out: "\uB0A8 \uC77C \uB2E4 \uB5A0\uB9E1\uAE30",
    same: "\uB0A8\uACFC \uBE44\uAD50\uD558\uAE30",
    press: "\uD070 \uACB0\uC815\xB7\uC989\uC11D \uBC18\uBC15",
    push: "\uB9D0\uB85C \uC774\uAE30\uAE30"
  };
  var TODAY_BRANCH = {
    \uC721\uD569: "\uC624\uB298\uC740 \uC0AC\uB78C \uC778\uC5F0\uC774 \uC790\uC5F0\uC2A4\uB7FD\uAC8C \uBD99\uB294 \uC790\uB9AC\uC608\uC694. \uC57D\uC18D\uC774 \uC0DD\uAE30\uBA74 \uC7A1\uC544\uB450\uC138\uC694.",
    \uC0BC\uD569: "\uC624\uB298\uC740 \uC5EC\uB7FF\uC774 \uD55C \uBC29\uD5A5\uC73C\uB85C \uBAA8\uC774\uB294 \uC790\uB9AC\uC608\uC694. \uAC19\uC774 \uD558\uB294 \uC77C\uC774 \uC798 \uD480\uB824\uC694.",
    \uBC18\uD569: "\uC624\uB298\uC740 \uB204\uAD70\uAC00\uC640 \uBC29\uD5A5\uC774 \uB9DE\uB294 \uC790\uB9AC\uC608\uC694. \uD55C \uAC00\uC9C0 \uC77C\uB9CC \uAC19\uC774 \uD574\uBCF4\uC138\uC694.",
    \uD569: "\uC624\uB298\uC740 \uAD00\uACC4\uAC00 \uBB36\uC774\uB294 \uC790\uB9AC\uC608\uC694. \uBA3C\uC800 \uB9D0 \uAC78\uBA74 \uB300\uD654\uAC00 \uC774\uC5B4\uC838\uC694.",
    \uCDA9: "\uC624\uB298\uC740 \uB0B4 \uC790\uB9AC\uAC00 \uD754\uB4E4\uB9AC\uB294 \uC790\uB9AC\uC608\uC694. \uAC11\uC791\uC2A4\uB7EC\uC6B4 \uBCC0\uACBD\uC774 \uC0DD\uACA8\uB3C4 \uD55C \uBC88 \uB450\uACE0 \uBCF4\uC138\uC694.",
    \uD615: "\uC624\uB298\uC740 \uC608\uBBFC\uD574\uC9C0\uB294 \uC790\uB9AC\uC608\uC694. \uC0AC\uC18C\uD55C \uB9D0\uC5D0 \uD06C\uAC8C \uBC18\uC751\uD558\uC9C0 \uB9C8\uC138\uC694.",
    \uD30C: "\uC624\uB298\uC740 \uC57D\uC18D\uC774 \uC5B4\uAE0B\uB098\uAE30 \uC26C\uC6B4 \uC790\uB9AC\uC608\uC694. \uC2DC\uAC04\uACFC \uC7A5\uC18C\uB97C \uD55C \uBC88 \uB354 \uD655\uC778\uD558\uC138\uC694.",
    \uD574: "\uC624\uB298\uC740 \uC18D\uC73C\uB85C \uC0C1\uD558\uAE30 \uC26C\uC6B4 \uC790\uB9AC\uC608\uC694. \uB9D0 \uC548 \uD55C \uC11C\uC6B4\uD568\uC740 \uADF8\uB0A0 \uD478\uC138\uC694.",
    \uBB34\uAD00: "\uC624\uB298\uC740 \uB0B4 \uC790\uB9AC\uC640 \uBD80\uB52A\uD788\uC9C0 \uC54A\uB294 \uC790\uB9AC\uC608\uC694. \uD558\uB358 \uB300\uB85C \uAC00\uBA74 \uB3FC\uC694."
  };

  // src/core/todayFortune.js
  var DAY_NAMES = ["\uC77C", "\uC6D4", "\uD654", "\uC218", "\uBAA9", "\uAE08", "\uD1A0"];
  var KEY_BASE = { in: 86, out: 80, same: 74, press: 50, push: 57 };
  var BRANCH_ADJ = { \uC721\uD569: 6, \uC0BC\uD569: 5, \uBC18\uD569: 3, \uD569: 4, \uBB34\uAD00: 0, \uD574: -2, \uD30C: -3, \uD615: -5, \uCDA9: -8 };
  function levelOf(score) {
    if (score >= 78) return "good";
    if (score >= 62) return "normal";
    if (score >= 52) return "caution";
    return "bad";
  }
  function decisionOf(score) {
    const level = levelOf(score);
    return level === "good" ? "O" : level === "normal" ? "\u25B3" : "X";
  }
  var MOTHER = { \uBAA9: "\uC218", \uD654: "\uBAA9", \uD1A0: "\uD654", \uAE08: "\uD1A0", \uC218: "\uAE08" };
  function waGwa(word) {
    const last = word.charCodeAt(word.length - 1) - 44032;
    return last >= 0 && last <= 11171 && last % 28 !== 0 ? "\uACFC" : "\uC640";
  }
  function todayScore(saju, iljin) {
    var _a;
    const mine = saju.dayElement || "\uBAA9";
    const theirs = (iljin == null ? void 0 : iljin.stemElement) || "\uBAA9";
    let key = "same";
    if (theirs !== mine) {
      if (GENERATES[theirs] === mine) key = "in";
      else if (GENERATES[mine] === theirs) key = "out";
      else if (CONTROLS[theirs] === mine) key = "press";
      else if (CONTROLS[mine] === theirs) key = "push";
    }
    const branchRel = branchRelation(iljin == null ? void 0 : iljin.branch, saju.dayBranch);
    const raw = KEY_BASE[key] + ((_a = BRANCH_ADJ[branchRel]) != null ? _a : 0);
    const score = Math.max(38, Math.min(96, raw));
    const tier = score >= 78 ? "good" : score >= 62 ? "flat" : "low";
    return { key, score, tier, branchRel };
  }
  function dateLabelOf(date) {
    return `${date.getMonth() + 1}\uC6D4 ${date.getDate()}\uC77C ${DAY_NAMES[date.getDay()]}\uC694\uC77C`;
  }
  function buildToday(saju, iljin, balance, date = /* @__PURE__ */ new Date()) {
    const { key, score, tier, branchRel } = todayScore(saju, iljin);
    const seed = `${saju.key}|${iljin.date}`;
    const stemEl = iljin.stemElement;
    const branchEl = iljin.branchElement;
    const meta = TODAY_ELEMENT[stemEl] || TODAY_ELEMENT.\uBAA9;
    const elementLine = stemEl === branchEl ? meta.line : `${ELEMENT_LABEL[stemEl]}${waGwa(ELEMENT_LABEL[stemEl])} ${ELEMENT_LABEL[branchEl]} \uAE30\uC6B4\uC774 \uAC19\uC774 \uB3C4\uB294 \uB0A0`;
    const luckyEl = GENERATES[stemEl] || MOTHER[saju.dayElement] || "\uC218";
    const luckyMeta = TODAY_ELEMENT[luckyEl] || TODAY_ELEMENT.\uC218;
    const points = [
      { k: "\uC77C", v: pick(TODAY_POINTS[key].work, `${seed}|work`) },
      { k: "\uB3C8", v: pick(TODAY_POINTS[key].money, `${seed}|money`) },
      { k: "\uC0AC\uB78C\xB7\uC5F0\uC560", v: pick(TODAY_POINTS[key].people, `${seed}|people`) }
    ];
    return {
      date: iljin.date,
      dateLabel: dateLabelOf(date),
      iljinLabel: `${iljin.stem}${iljin.branch}\uC77C`,
      elementLabel: stemEl === branchEl ? `${ELEMENT_LABEL[stemEl]} \uAE30\uC6B4` : `${ELEMENT_LABEL[stemEl]} \xB7 ${ELEMENT_LABEL[branchEl]}`,
      elementLine,
      elementImage: meta.image,
      relationKey: key,
      relationLabel: TODAY_RELATION[key].label,
      score,
      tier,
      tierLabel: (balance == null ? void 0 : balance.label) || "",
      headline: pick(TODAY_RELATION[key].lines, `${seed}|head`),
      tip: (balance == null ? void 0 : balance.tip) || "",
      points,
      branchRel,
      branchLine: TODAY_BRANCH[branchRel] || TODAY_BRANCH.\uBB34\uAD00,
      lucky: {
        color: luckyMeta.color,
        colorHex: luckyMeta.colorHex,
        direction: luckyMeta.direction,
        place: luckyMeta.place,
        avoid: TODAY_AVOID[key]
      }
    };
  }

  // src/content/self.js
  var SELF_CHARACTER = {
    \uAC11: { nickname: "\uD310\uBD80\uD130 \uAE4C\uB294 \uC0AC\uB78C", tag: "\uC77C\uB2E8 \uC2DC\uC791\uD558\uACE0 \uBCF4\uB294 \uCABD" },
    \uC744: { nickname: "\uBC14\uB78C\uC5D0 \uAC10\uAE30\uB294 \uC0AC\uB78C", tag: "\uB208\uCE58 \uBE60\uB974\uAC8C \uBC29\uD5A5 \uD2B8\uB294 \uCABD" },
    \uBCD1: { nickname: "\uBC29 \uC628\uB3C4\uBD80\uD130 \uC62C\uB9AC\uB294 \uC0AC\uB78C", tag: "\uB4E4\uC5B4\uAC00\uBA74 \uBD84\uC704\uAE30\uAC00 \uBC14\uB00C\uB294 \uCABD" },
    \uC815: { nickname: "\uCD1B\uBD88\uCC98\uB7FC \uC624\uB798 \uD0C0\uB294 \uC0AC\uB78C", tag: "\uC870\uC6A9\uD55C\uB370 \uC548 \uAEBC\uC9C0\uB294 \uCABD" },
    \uBB34: { nickname: "\uB2E4\uB4E4 \uAE30\uB300\uB294 \uC0B0", tag: "\uC911\uC2EC \uC7A1\uC544\uC8FC\uB294 \uCABD" },
    \uAE30: { nickname: "\uB9D0\uD558\uAE30 \uC804\uC5D0 \uCC59\uACA8\uB193\uB294 \uC0AC\uB78C", tag: "\uBA3C\uC800 \uC54C\uC544\uC11C \uD558\uB294 \uCABD" },
    \uACBD: { nickname: "\uC120 \uAE0B\uACE0 \uAE54\uB054\uD558\uAC8C \uAC00\uB294 \uC0AC\uB78C", tag: "\uD560 \uB9D0\uC740 \uD558\uB294 \uCABD" },
    \uC2E0: { nickname: "\uB05D\uAE4C\uC9C0 \uC815\uB9AC\uD574\uC57C \uC7A0\uB4DC\uB294 \uC0AC\uB78C", tag: "\uC815\uB9AC\uB418\uBA74 \uB9C8\uC74C\uC774 \uB193\uC774\uB294 \uCABD" },
    \uC784: { nickname: "\uD06C\uAC8C \uBCF4\uB290\uB77C \uB514\uD14C\uC77C \uB193\uCE58\uB294 \uC0AC\uB78C", tag: "\uD070 \uADF8\uB9BC \uBCF4\uB294 \uCABD" },
    \uACC4: { nickname: "\uC870\uC6A9\uD788 \uB2E4 \uBCF4\uACE0 \uC788\uB294 \uC0AC\uB78C", tag: "\uD2F0 \uC548 \uB0B4\uACE0 \uAD00\uCC30\uD558\uB294 \uCABD" }
  };
  var SELF_FACT = {
    \uAC11: [
      "\uD558\uACE0 \uC2F6\uC740 \uAC8C \uC0DD\uAE30\uBA74 \uACC4\uD68D\uC11C\uBCF4\uB2E4 \uBAB8\uC774 \uBA3C\uC800 \uB098\uAC00\uC694. \uBB38\uC81C\uB294 \uC2DC\uC791\uD55C \uAC78 \uC124\uBA85\uD558\uB294 \uB370 \uB354 \uC624\uB798 \uAC78\uB9B0\uB2E4\uB294 \uAC70\uC8E0.",
      "\uC0C8 \uD310 \uBC8C\uC774\uB294 \uAC74 \uBE60\uB978\uB370, \uBC8C\uB824\uB193\uC740 \uD310\uC744 \uC815\uB9AC\uD558\uB294 \uAC74 \uB298 \uB4B7\uC804\uC774\uC5D0\uC694. \uADF8\uB798\uC11C \uACB0\uAD6D \uC8FC\uBCC0\uC774 \uB098\uB97C \uC815\uB9AC\uD574\uC918\uC694."
    ],
    \uC744: [
      "\uC2EB\uC740 \uC18C\uB9AC\uB97C \uBABB \uD574\uC11C \uB2E4 \uB9DE\uCDB0\uC8FC\uB2E4\uAC00, \uC9D1\uC5D0 \uC640\uC11C \uD63C\uC790 \uB4A4\uC9D1\uD600\uC694. \uC0C1\uB300\uB294 \uADF8\uAC78 \uC804\uD600 \uBAA8\uB974\uC8E0.",
      "\uC5B4\uB514\uC11C\uB4E0 \uC798 \uAD74\uB7EC\uAC00\uB294\uB370, \uC815\uC791 \uB0B4\uAC00 \uBB58 \uC6D0\uD558\uB294\uC9C0 \uBB3C\uC5B4\uBCF4\uBA74 \uB300\uB2F5\uC774 \uC548 \uB098\uC640\uC694."
    ],
    \uBCD1: [
      "\uCC98\uC74C\uC5D4 \uD150\uC158\uC73C\uB85C \uB2E4 \uB6AB\uB294\uB370, \uADF8 \uD150\uC158\uC774 \uC0AC\uD758\uC744 \uBABB \uAC00\uC694. \uC2DC\uC791\uC740 \uC138\uACE0 \uC720\uC9C0\uB294 \uC57D\uD574\uC694.",
      "\uAE30\uBD84\uC774 \uC5BC\uAD74\uC5D0 \uADF8\uB300\uB85C \uC368 \uC788\uC5B4\uC11C \uC228\uAE30\uB824 \uD574\uB3C4 \uB2E4 \uB4E4\uCF1C\uC694. \uC190\uD574 \uBCF4\uB294 \uC790\uB9AC\uC5D0\uC11C\uB3C4 \uD2F0\uAC00 \uB098\uC694."
    ],
    \uC815: [
      "\uAC89\uC73C\uB860 \uCC28\uBD84\uD574 \uBCF4\uC5EC\uB3C4 \uD55C\uBC88 \uB9C8\uC74C\uC744 \uC8FC\uBA74 \uC27D\uAC8C \uBABB \uB193\uB294 \uD3B8\uC774\uC5D0\uC694. \uB05D\uB09C \uC778\uC5F0\uB3C4 \uD63C\uC790 \uC624\uB798 \uD488\uACE0 \uAC00\uB294 \uCABD\uC774\uC8E0.",
      "\uC11C\uC6B4\uD55C \uAC78 \uADF8 \uC790\uB9AC\uC5D0\uC11C \uB9D0\uD558\uC9C0 \uC54A\uACE0, \uB098\uC911\uC5D0 \uD63C\uC790 \uB2E4 \uC815\uB9AC\uD574\uB193\uACE0 \uC870\uC6A9\uD788 \uACB0\uB860\uC744 \uB0B4\uC694."
    ],
    \uBB34: [
      "\uB2E4\uB4E4 \uB098\uD55C\uD14C \uAE30\uB300\uB294\uB370, \uC815\uC791 \uB098\uB294 \uD798\uB4E4\uB2E4\uB294 \uB9D0\uC744 \uC548 \uD574\uC694. \uAD1C\uCC2E\uB2E4\uB294 \uB9D0\uC744 \uC81C\uC77C \uB9CE\uC774 \uD558\uB294 \uC0AC\uB78C\uC774 \uC81C\uC77C \uC548 \uAD1C\uCC2E\uC744 \uB54C\uAC00 \uC788\uC8E0.",
      "\uC911\uC2EC\uC744 \uC7A1\uC544\uC8FC\uB294 \uAC74 \uC798\uD558\uB294\uB370, \uB0B4\uAC00 \uAE30\uB308 \uACF3\uC740 \uC548 \uB9CC\uB4E4\uC5B4\uB194\uC694. \uADF8\uB798\uC11C \uAC00\uB054 \uAC11\uC790\uAE30 \uBB34\uB108\uC838\uC694."
    ],
    \uAE30: [
      "\uC0C1\uB300\uAC00 \uB9D0\uD558\uAE30 \uC804\uC5D0 \uD544\uC694\uD55C \uAC78 \uC774\uBBF8 \uCC59\uACA8\uB1A8\uC5B4\uC694. \uBB38\uC81C\uB294 \uADF8\uAC8C \uB2F9\uC5F0\uD574\uC9C0\uB294 \uC21C\uAC04 \uC11C\uC6B4\uD574\uC9C4\uB2E4\uB294 \uAC70\uC8E0.",
      "\uCC59\uACA8\uC8FC\uACE0 \uB098\uC11C \uC54C\uC544\uC8FC\uAE38 \uAE30\uB2E4\uB824\uC694. \uC54C\uC544\uC8FC\uC9C0 \uC54A\uC73C\uBA74 \uB9D0 \uC548 \uD558\uACE0 \uD63C\uC790 \uC0AD\uD600\uC694."
    ],
    \uACBD: [
      "\uD560 \uB9D0\uC740 \uB2E4 \uD558\uACE0 \uC120\uC740 \uD655\uC2E4\uD788 \uAE0B\uB294\uB370, \uADF8\uB798\uC11C \uAD00\uACC4\uAC00 \uAE54\uB054\uD55C \uB300\uC2E0 \uC815\uC774 \uC595\uC544 \uBCF4\uC5EC\uC694.",
      "\uD55C \uBC88 \uC2E4\uB9DD\uD558\uBA74 \uB9D0 \uC548 \uD558\uACE0 \uC870\uC6A9\uD788 \uAC70\uB9AC\uB97C \uB46C\uC694. \uADF8\uAC8C \uC81C\uC77C \uBB34\uC12D\uB2E4\uB294 \uAC78 \uBCF8\uC778\uB3C4 \uC54C\uC544\uC694."
    ],
    \uC2E0: [
      "\uAC10\uC815\uBCF4\uB2E4 \uC815\uB9AC\uAC00 \uBA3C\uC800 \uB098\uC640\uC11C, \uC704\uB85C\uD574\uB2EC\uB77C\uB294 \uB9D0\uC5D0 \uD574\uACB0\uCC45\uBD80\uD130 \uAEBC\uB0B4\uC694. \uC0C1\uB300\uB294 \uADF8\uAC8C \uCC28\uAC11\uAC8C \uB4E4\uB9B0\uB2E4\uACE0 \uD558\uC8E0.",
      "\uB9C8\uC74C\uC740 \uC788\uB294\uB370 \uB9D0\uB85C \uC548 \uAEBC\uB0B4\uC11C \uC0C1\uB300\uB294 \uB0B4\uAC00 \uAD00\uC2EC \uC5C6\uB294 \uC904 \uC54C\uC544\uC694. \uC815\uB9AC\uAC00 \uB418\uBA74 \uADF8\uC81C\uC11C\uC57C \uB9D0\uD574\uC694."
    ],
    \uC784: [
      "\uD070 \uAC74 \uB2E4 \uAE30\uC5B5\uD558\uB294\uB370 \uC0AC\uC18C\uD55C \uAC78 \uB193\uCCD0\uC11C \uC11C\uC6B4\uD568\uC744 \uC0AC\uC694. \uC911\uC694\uD55C \uAC74 \uC548 \uC78A\uC73C\uBA74\uC11C \uC57D\uC18D \uC2DC\uAC04 10\uBD84\uC740 \uC78A\uC5B4\uC694.",
      "\uBA40\uB9AC \uBCF4\uB294 \uB208\uC740 \uC88B\uC740\uB370 \uAC00\uAE4C\uC774 \uC788\uB294 \uC0AC\uB78C \uAE30\uBD84\uC740 \uC790\uC8FC \uB193\uCCD0\uC694. \uADF8\uB798\uC11C \uB2E4\uC815\uD55C\uB370 \uC11C\uC6B4\uD558\uAC8C \uB9CC\uB4E4\uC5B4\uC694."
    ],
    \uACC4: [
      "\uD2F0\uB294 \uC548 \uB0B4\uB294\uB370 \uB2E4 \uBCF4\uACE0 \uC788\uC5B4\uC694. \uADF8\uB798\uC11C \uB9C8\uC74C\uC774 \uCEE4\uC9C4 \uB2E4\uC74C\uC5D0\uC57C \uB9D0\uD574\uC11C \uD0C0\uC774\uBC0D\uC744 \uB193\uCCD0\uC694.",
      "\uD655\uC2E0\uC774 \uC5C6\uC73C\uBA74 \uB9D0\uC744 \uC548 \uD574\uC11C \uC0C1\uB300\uB294 \uB0B4\uAC00 \uAD00\uC2EC \uC5C6\uB294 \uC904 \uC54C\uC544\uC694. \uC18D\uC73C\uB85C\uB294 \uC81C\uC77C \uC624\uB798 \uC0DD\uAC01\uD558\uB294 \uC911\uC774\uC5D0\uC694."
    ]
  };
  var SELF_INNATE = {
    \uAC11: "\uC5D0\uB108\uC9C0\uAC00 \uC55E\uC73C\uB85C \uBED7\uB294 \uCABD\uC774\uC5D0\uC694. \uBA48\uCD94\uAE30\uBCF4\uB2E4 \uC77C\uB2E8 \uB098\uC544\uAC00\uACE0, \uADF8 \uACFC\uC815\uC5D0\uC11C \uC0AC\uB78C\uC744 \uB04C\uACE0 \uAC00\uC694. \uB300\uC2E0 \uB4A4\uCC98\uC9C4 \uC0AC\uB78C\uC758 \uC18D\uB3C4\uB294 \uC798 \uBABB \uBD10\uC694.",
    \uC744: "\uC5D0\uB108\uC9C0\uAC00 \uC606\uC73C\uB85C \uAC10\uAE30\uB294 \uCABD\uC774\uC5D0\uC694. \uC0C1\uD669\uC5D0 \uB9DE\uCDB0 \uBC29\uD5A5\uC744 \uD2B8\uB294 \uB370 \uAC15\uD558\uACE0, \uB300\uC2E0 \uB0B4 \uCD95\uC744 \uC138\uC6B0\uB294 \uAC8C \uB2A6\uC5B4\uC694.",
    \uBCD1: "\uC5D0\uB108\uC9C0\uAC00 \uD55C \uBC88\uC5D0 \uC19F\uB294 \uCABD\uC774\uC5D0\uC694. \uC2DC\uC791\uD560 \uB54C \uC628\uB3C4\uAC00 \uC81C\uC77C \uB192\uACE0, \uADF8 \uC628\uB3C4\uB97C \uC720\uC9C0\uD558\uB294 \uAC8C \uD3C9\uC0DD \uACFC\uC81C\uC608\uC694.",
    \uC815: "\uC5D0\uB108\uC9C0\uAC00 \uC548\uCABD\uC5D0\uC11C \uC624\uB798 \uD0C0\uB294 \uCABD\uC774\uC5D0\uC694. \uAC89\uC740 \uC794\uC794\uD55C\uB370 \uC18D\uC758 \uBD88\uC740 \uC798 \uC548 \uAEBC\uC838\uC694.",
    \uBB34: "\uC5D0\uB108\uC9C0\uAC00 \uAC00\uC6B4\uB370\uC11C \uBC84\uD2F0\uB294 \uCABD\uC774\uC5D0\uC694. \uC0AC\uB78C\uB4E4\uC774 \uAE30\uB300\uB3C4 \uC798 \uC548 \uD754\uB4E4\uB9AC\uACE0, \uB300\uC2E0 \uB0B4\uB824\uB193\uC9C0\uB97C \uBABB\uD574\uC694.",
    \uAE30: "\uC5D0\uB108\uC9C0\uAC00 \uC8FC\uBCC0\uC744 \uAC10\uC2F8\uB294 \uCABD\uC774\uC5D0\uC694. \uD544\uC694\uD55C \uAC78 \uBA3C\uC800 \uC54C\uC544\uCC44\uACE0, \uB300\uC2E0 \uB0B4 \uBAAB\uC740 \uB4A4\uB85C \uBC00\uB824\uC694.",
    \uACBD: "\uC5D0\uB108\uC9C0\uAC00 \uCE7C\uAC19\uC774 \uC815\uB9AC\uB418\uB294 \uCABD\uC774\uC5D0\uC694. \uAE30\uC900\uC774 \uBD84\uBA85\uD558\uACE0, \uB300\uC2E0 \uC560\uB9E4\uD55C \uAC78 \uBABB \uACAC\uB38C\uC694.",
    \uC2E0: "\uC5D0\uB108\uC9C0\uAC00 \uC548\uC73C\uB85C \uC815\uB3C8\uB418\uB294 \uCABD\uC774\uC5D0\uC694. \uAC10\uC815\uBCF4\uB2E4 \uC815\uB9AC\uAC00 \uBA3C\uC800 \uB418\uACE0, \uB300\uC2E0 \uC815\uB9AC\uB418\uAE30 \uC804\uC5D4 \uB9D0\uC774 \uC548 \uB098\uC640\uC694.",
    \uC784: "\uC5D0\uB108\uC9C0\uAC00 \uB113\uAC8C \uD37C\uC9C0\uB294 \uCABD\uC774\uC5D0\uC694. \uD070 \uD310\uC740 \uC798 \uBCF4\uB294\uB370 \uC791\uC740 \uC2E0\uD638\uB97C \uB193\uCCD0\uC694.",
    \uACC4: "\uC5D0\uB108\uC9C0\uAC00 \uC544\uB798\uB85C \uC2A4\uBA70\uB4DC\uB294 \uCABD\uC774\uC5D0\uC694. \uC870\uC6A9\uD788 \uC624\uB798 \uBCF4\uACE0, \uB300\uC2E0 \uAEBC\uB0B4\uB294 \uD0C0\uC774\uBC0D\uC774 \uB2A6\uC5B4\uC694."
  };
  var SELF_BALANCE = {
    good: [
      "\uC624\uB298\uC740 \uB9D0\uC774 \uC798 \uBA39\uD788\uB294 \uB0A0\uC774\uC5D0\uC694. \uBBF8\uB904\uB454 \uC5F0\uB77D \uD558\uB098\uB294 \uC624\uB298 \uAEBC\uB0B4\uB294 \uAC8C \uC88B\uC544\uC694.",
      "\uC624\uB298\uC740 \uAE30\uC6B4\uC774 \uC704\uB85C \uC62C\uB77C\uC624\uB294 \uB0A0\uC774\uC5D0\uC694. \uC911\uC694\uD55C \uC598\uAE30\uB294 \uC624\uC804\uC5D0, \uC815\uB9AC\uB294 \uC800\uB141\uC5D0 \uD558\uBA74 \uC798 \uD480\uB824\uC694."
    ],
    flat: [
      "\uC624\uB298\uC740 \uBB34\uB09C\uD55C \uB0A0\uC774\uC5D0\uC694. \uD06C\uAC8C \uBC00\uC5B4\uBD99\uC774\uAE30\uBCF4\uB2E4 \uD558\uB358 \uAC78 \uB9C8\uBB34\uB9AC\uD558\uB294 \uCABD\uC774 \uC774\uB4DD\uC774\uC5D0\uC694.",
      "\uC624\uB298\uC740 \uD3C9\uC18C \uC18D\uB3C4\uB85C \uAC00\uBA74 \uB418\uB294 \uB0A0\uC774\uC5D0\uC694. \uC0C8\uB85C \uBC8C\uC774\uC9C0 \uB9D0\uACE0 \uC815\uB9AC\uBD80\uD130 \uD558\uBA74 \uD3B8\uD574\uC694."
    ],
    low: [
      "\uC624\uB298\uC740 \uB9D0\uC774 \uC798 \uC548 \uBA39\uD788\uB294 \uB0A0\uC774\uC5D0\uC694. \uC911\uC694\uD55C \uBD80\uD0C1\uC774\uB098 \uACE0\uBC31\uC740 \uD558\uB8E8 \uBBF8\uB8E8\uB294 \uAC8C \uB098\uC544\uC694.",
      "\uC624\uB298\uC740 \uAC10\uC815\uC774 \uBA3C\uC800 \uC62C\uB77C\uC624\uB294 \uB0A0\uC774\uC5D0\uC694. \uB2F5\uC7A5\uC740 \uD55C \uC2DC\uAC04 \uB4A4\uC5D0, \uACB0\uC815\uC740 \uB0B4\uC77C \uD558\uBA74 \uB3FC\uC694."
    ]
  };
  var SELF_BALANCE_LABEL = {
    good: "\uC88B\uC74C",
    flat: "\uBB34\uB09C\uD568",
    low: "\uB0AE\uC74C"
  };

  // src/core/selfReport.js
  function buildSelfReport(me2, today) {
    const stem = me2.dayStem || "\uAC11";
    const character = SELF_CHARACTER[stem] || SELF_CHARACTER.\uAC11;
    const seed = `${me2.key}|self`;
    const tier = today ? todayScore(me2, today).tier : "flat";
    return {
      name: me2.name || "\uB098",
      character: {
        nickname: character.nickname,
        tag: character.tag,
        fact: pick(SELF_FACT[stem] || SELF_FACT.\uAC11, `${seed}|fact`)
      },
      innate: SELF_INNATE[stem] || SELF_INNATE.\uAC11,
      balance: {
        tier,
        label: SELF_BALANCE_LABEL[tier],
        tip: pick(SELF_BALANCE[tier], `${seed}|balance|${(today == null ? void 0 : today.date) || ""}`)
      },
      chips: [
        `#\uB098_${stem}${me2.dayElement}`,
        `#\uC790\uB9AC_${me2.dayBranch}${me2.dayBranchElement}`,
        `#\uC911\uC2EC_${ELEMENT_LABEL[me2.dominant] || me2.dominant}`,
        `#\uBD80\uC871_${ELEMENT_LABEL[me2.lacking] || me2.lacking}`
      ].filter(Boolean)
    };
  }

  // src/content/sajuReport.js
  var STEM_IMAGE = {
    \uAC11: { hanja: "\u7532", image: "\uD070 \uB098\uBB34", verb: "\uC704\uB85C \uACE7\uAC8C \uBED7\uB294" },
    \uC744: { hanja: "\u4E59", image: "\uB369\uAD74", verb: "\uD718\uC5B4\uB3C4 \uC548 \uB04A\uAE30\uB294" },
    \uBCD1: { hanja: "\u4E19", image: "\uD55C\uB0AE \uD0DC\uC591", verb: "\uBE5B\uC744 \uD06C\uAC8C \uBFCC\uB9AC\uB294" },
    \uC815: { hanja: "\u4E01", image: "\uCD1B\uBD88", verb: "\uAC00\uAE4C\uC6B4 \uACF3\uC744 \uB370\uC6B0\uB294" },
    \uBB34: { hanja: "\u620A", image: "\uD070 \uC0B0", verb: "\uC790\uB9AC\uB97C \uC9C0\uD0A4\uB294" },
    \uAE30: { hanja: "\u5DF1", image: "\uAE30\uB984\uC9C4 \uBC2D", verb: "\uB0A8\uC744 \uD0A4\uC6B0\uB294" },
    \uACBD: { hanja: "\u5E9A", image: "\uBC14\uC704", verb: "\uB2E8\uB2E8\uD558\uAC8C \uBC84\uD2F0\uB294" },
    \uC2E0: { hanja: "\u8F9B", image: "\uBCBC\uB9B0 \uCE7C", verb: "\uB05D\uC744 \uC815\uB9AC\uD558\uB294" },
    \uC784: { hanja: "\u58EC", image: "\uD070 \uBC14\uB2E4", verb: "\uB113\uAC8C \uD488\uB294" },
    \uACC4: { hanja: "\u7678", image: "\uC774\uC2AC\uBE44", verb: "\uC870\uC6A9\uD788 \uC2A4\uBA70\uB4DC\uB294" }
  };
  var BRANCH_IMAGE = {
    \uC790: { hanja: "\u5B50", image: "\uD55C\uBC24\uC758 \uBB3C" },
    \uCD95: { hanja: "\u4E11", image: "\uACA8\uC6B8 \uD759" },
    \uC778: { hanja: "\u5BC5", image: "\uAE68\uC5B4\uB098\uB294 \uB098\uBB34" },
    \uBB18: { hanja: "\u536F", image: "\uBD04 \uD480" },
    \uC9C4: { hanja: "\u8FB0", image: "\uC816\uC740 \uD759" },
    \uC0AC: { hanja: "\u5DF3", image: "\uD55C\uB0AE\uC758 \uBD88" },
    \uC624: { hanja: "\u5348", image: "\uD55C\uC5EC\uB984 \uBCD5" },
    \uBBF8: { hanja: "\u672A", image: "\uC5EC\uB984 \uD759" },
    \uC2E0: { hanja: "\u7533", image: "\uB2E8\uB2E8\uD55C \uC1E0" },
    \uC720: { hanja: "\u9149", image: "\uBCBC\uB9B0 \uCE7C" },
    \uC220: { hanja: "\u620C", image: "\uAC00\uC744 \uD759" },
    \uD574: { hanja: "\u4EA5", image: "\uD070 \uBC14\uB2E4" }
  };
  var ELEMENT_COLOR = { \uBAA9: "var(--el-mok)", \uD654: "var(--el-hwa)", \uD1A0: "var(--el-to)", \uAE08: "var(--el-geum)", \uC218: "var(--el-su)" };
  var ELEMENT_SOFT = { \uBAA9: "var(--el-mok-soft)", \uD654: "var(--el-hwa-soft)", \uD1A0: "var(--el-to-soft)", \uAE08: "var(--el-geum-soft)", \uC218: "var(--el-su-soft)" };
  var ELEMENT_TRAIT = {
    \uBAA9: {
      strong: "\uBC00\uACE0 \uB098\uAC00\uB294 \uD798\uC774\uC5D0\uC694. \uC0C8\uB85C \uC2DC\uC791\uD558\uACE0 \uD310\uC744 \uBC8C\uB9AC\uB294 \uC790\uB9AC\uC5D0\uC11C \uC81C\uC77C \uBA3C\uC800 \uC6C0\uC9C1\uC774\uC8E0.",
      lack: "\uC2DC\uC791\uC744 \uC790\uAFB8 \uBBF8\uB8E8\uACE0, \uC774\uBBF8 \uC788\uB294 \uAC83\uC5D0\uB9CC \uBA38\uBB34\uB974\uAC8C \uB3FC\uC694.",
      overLife: {
        personality: "\uD558\uACE0 \uC2F6\uC740 \uAC8C \uC0DD\uAE30\uBA74 \uC77C\uB2E8 \uBC8C\uC774\uACE0 \uBD10\uC694. \uACE0\uC9D1\uC774 \uC138\uACE0 \uB0B4 \uBC29\uD5A5\uC744 \uAEBE\uAE30 \uC2EB\uC5B4\uD558\uC8E0.",
        work: "\uC0C8 \uC77C\uC744 \uBC8C\uC774\uB294 \uB370\uB294 \uBE60\uB978\uB370, \uBC8C\uB824\uB193\uC740 \uAC78 \uC815\uB9AC\uD558\uB294 \uB370\uB294 \uC190\uC774 \uC548 \uAC00\uC694. \uC5EC\uB7EC \uAC1C\uB97C \uB3D9\uC2DC\uC5D0 \uC7A1\uACE0 \uC788\uB2E4\uAC00 \uB9C8\uBB34\uB9AC\uAC00 \uBC00\uB9AC\uAE30 \uC26C\uC6CC\uC694.",
        condition: "\uAE30\uC6B4\uC774 \uC704\uB85C\uB9CC \uBED7\uC5B4\uC11C \uBAA9\uACFC \uC5B4\uAE68\uAC00 \uAD73\uACE0 \uC7A0\uC774 \uC595\uC544\uC9C8 \uB54C\uAC00 \uC788\uC5B4\uC694. \uBAB8\uC744 \uAE38\uAC8C \uD3B4\uB294 \uC2A4\uD2B8\uB808\uCE6D\uC774 \uC798 \uB9DE\uC544\uC694.",
        relation: "\uB0B4\uAC00 \uC55E\uC11C \uB04C\uACE0 \uAC00\uB824\uB294 \uC2B5\uAD00 \uB54C\uBB38\uC5D0 \uB290\uB9B0 \uC0AC\uB78C\uC774 \uC9C0\uCCD0\uC694. \uD55C \uBC88\uC529 \uC0C1\uB300 \uC18D\uB3C4\uB97C \uD655\uC778\uD558\uBA74 \uAD00\uACC4\uAC00 \uBD80\uB4DC\uB7EC\uC6CC\uC838\uC694."
      },
      lackLife: {
        personality: "\uACB0\uC815\uC744 \uBBF8\uB8E8\uACE0 \uC774\uBBF8 \uC788\uB294 \uAC83\uC5D0 \uBA38\uBB34\uB294 \uCABD\uC73C\uB85C \uAE30\uC6B8\uC5B4\uC694. \uC0C8\uB85C\uC6B4 \uC790\uB9AC\uC5D0\uC11C \uD55C \uBC1C \uB2A6\uAC8C \uB098\uC11C\uC8E0.",
        work: "\uC2DC\uC791 \uBC84\uD2BC\uC744 \uBABB \uB20C\uB7EC\uC11C \uC900\uBE44\uB9CC \uAE38\uC5B4\uC838\uC694. \uC644\uBCBD\uD574\uC9C8 \uB54C\uAE4C\uC9C0 \uAE30\uB2E4\uB9AC\uB2E4 \uD0C0\uC774\uBC0D\uC744 \uB193\uCE58\uAE30 \uC26C\uC6CC\uC694.",
        condition: "\uC544\uCE68\uC5D0 \uBAB8\uC774 \uBB34\uAC81\uACE0 \uC758\uC695\uC774 \uC548 \uC62C\uB77C\uC640\uC694. \uD587\uBCD5\uACFC \uAC00\uBCBC\uC6B4 \uAC77\uAE30\uAC00 \uC81C\uC77C \uBE60\uB978 \uCC98\uBC29\uC774\uC5D0\uC694.",
        relation: "\uBA3C\uC800 \uC5F0\uB77D\uD558\uB294 \uAC8C \uC5B4\uB824\uC6CC\uC11C \uAD00\uACC4\uAC00 \uCC9C\uCC9C\uD788 \uBA40\uC5B4\uC838\uC694. \uD55C \uB2EC\uC5D0 \uD55C \uBC88 \uB0B4\uAC00 \uBA3C\uC800 \uAC70\uB294 \uC5F0\uB77D\uC774 \uD070 \uCC28\uC774\uB97C \uB9CC\uB4E4\uC5B4\uC694."
      },
      fills: ["\uC544\uCE68\uC5D0 \uBC16\uC73C\uB85C \uB098\uAC00 \uAC77\uAE30", "\uC548 \uD574\uBCF8 \uAC70 \uD558\uB098\uC529 \uC2DC\uB3C4\uD558\uAE30", "\uD654\uCD08 \uD558\uB098 \uD0A4\uC6B0\uAE30"]
    },
    \uD654: {
      strong: "\uB4DC\uB7EC\uB0B4\uB294 \uD798\uC774\uC5D0\uC694. \uBD84\uC704\uAE30\uC640 \uC628\uB3C4\uB97C \uC62C\uB9AC\uACE0 \uC0AC\uB78C\uC744 \uB04C\uC5B4\uB2F9\uAE30\uB294 \uCABD\uC774\uC8E0.",
      lack: "\uC88B\uC740 \uB9D0\uB3C4 \uC548 \uAEBC\uB0B4\uC11C \uC18D\uC744 \uBAA8\uB974\uAC8C \uD558\uACE0, \uAE30\uC6B4\uC774 \uAC00\uB77C\uC549\uAE30 \uC26C\uC6CC\uC694.",
      overLife: {
        personality: "\uAC10\uC815\uC774 \uC5BC\uAD74\uC5D0 \uADF8\uB300\uB85C \uB098\uC640\uC694. \uC88B\uACE0 \uC2EB\uC74C\uC774 \uBE60\uB974\uACE0, \uD150\uC158\uC774 \uB192\uC744 \uB54C \uCD94\uC9C4\uB825\uC774 \uC138\uC8E0.",
        work: "\uC0AC\uB78C \uC55E\uC5D0 \uC11C\uB294 \uC77C\uC5D0\uC11C \uBE68\uB9AC \uB728\uAC70\uC6CC\uC9C0\uACE0 \uBE68\uB9AC \uC2DD\uC5B4\uC694. \uC2DC\uC791\uC740 \uC138\uC9C0\uB9CC \uC720\uC9C0\uAC00 \uC57D\uD558\uB2C8 \uB9C8\uAC10\uC77C\uC744 \uC815\uD574\uB450\uBA74 \uC88B\uC544\uC694.",
        condition: "\uC5F4\uC774 \uC704\uB85C \uC62C\uB77C \uC2EC\uC7A5\uC774 \uB6F0\uACE0 \uC7A0\uB4E4\uAE30 \uC5B4\uB824\uC6B4 \uB0A0\uC774 \uC788\uC5B4\uC694. \uCC2C\uBB3C\uBCF4\uB2E4 \uBBF8\uC9C0\uADFC\uD55C \uBB3C\uB85C \uC2DD\uD788\uB294 \uCABD\uC774 \uB9DE\uC544\uC694.",
        relation: "\uB9D0\uC774 \uC138\uAC8C \uB098\uAC00\uC11C \uC0C1\uB300\uAC00 \uC0C1\uCC98\uBC1B\uAE30 \uC26C\uC6CC\uC694. \uD55C \uBC15\uC790 \uB450\uACE0 \uB9D0\uD558\uBA74 \uAC19\uC740 \uB0B4\uC6A9\uB3C4 \uB2E4\uB974\uAC8C \uB4E4\uB824\uC694."
      },
      lackLife: {
        personality: "\uC18D\uC5D0 \uC788\uB294 \uB9D0\uC744 \uC798 \uC548 \uAEBC\uB0B4\uC11C \uBB34\uC2EC\uD574 \uBCF4\uC5EC\uC694. \uAE30\uBD84\uC774 \uAC00\uB77C\uC549\uC544\uB3C4 \uD2F0\uAC00 \uC798 \uC548 \uB098\uC8E0.",
        work: "\uBC1C\uD45C\uB098 \uC601\uC5C5\uCC98\uB7FC \uB4DC\uB7EC\uB098\uB294 \uC790\uB9AC\uC5D0\uC11C \uD798\uC774 \uB35C \uB098\uC694. \uC900\uBE44\uD55C \uAC78 \uD55C \uBC88 \uB354 \uB9D0\uB85C \uAEBC\uB0B4\uB294 \uC5F0\uC2B5\uC774 \uD544\uC694\uD574\uC694.",
        condition: "\uC190\uBC1C\uC774 \uCC28\uACE0 \uAE30\uC6B4\uC774 \uCC98\uC838\uC694. \uB530\uB73B\uD55C \uCC28\uC640 \uD587\uBCD5\uC774 \uC0DD\uAC01\uBCF4\uB2E4 \uD070 \uCC28\uC774\uB97C \uB9CC\uB4E4\uC5B4\uC694.",
        relation: "\uC88B\uC740 \uB9D0\uB3C4 \uC548 \uD574\uC11C \uC624\uD574\uB97C \uC0AC\uC694. \uACE0\uB9D9\uB2E4, \uC88B\uB2E4\uB294 \uB9D0\uC744 \uC18C\uB9AC \uB0B4\uC5B4 \uD558\uB294 \uAC8C \uC774 \uAE30\uC6B4\uC744 \uCC44\uC6B0\uB294 \uBC29\uBC95\uC774\uC5D0\uC694."
      },
      fills: ["\uC88B\uC740 \uB9D0\uC744 \uC18C\uB9AC \uB0B4\uC5B4 \uD558\uAE30", "\uD587\uBCD5 \uD55C \uBC88 \uCB10\uAE30", "\uC0AC\uB78C \uB9CE\uC740 \uC790\uB9AC\uC5D0 \uC77C\uBD80\uB7EC \uB098\uAC00\uAE30"]
    },
    \uD1A0: {
      strong: "\uBC84\uD2F0\uB294 \uD798\uC774\uC5D0\uC694. \uC911\uAC04\uC5D0\uC11C \uC870\uC728\uD558\uACE0 \uB05D\uAE4C\uC9C0 \uC790\uB9AC\uB97C \uC9C0\uD0A4\uB294 \uCABD\uC774\uC8E0.",
      lack: "\uC911\uC2EC\uC774 \uD754\uB4E4\uB824 \uC8FC\uBCC0\uC5D0 \uD729\uC4F8\uB9AC\uACE0, \uB05D\uAE4C\uC9C0 \uBD99\uC7A1\uB294 \uD798\uC774 \uC57D\uD574\uC838\uC694.",
      overLife: {
        personality: "\uC911\uC2EC\uC744 \uC7A1\uACE0 \uC798 \uC548 \uD754\uB4E4\uB824\uC694. \uB300\uC2E0 \uACE0\uC9D1\uC774 \uB418\uBA74 \uB0A8\uC758 \uB9D0\uC774 \uC548 \uB4E4\uC5B4\uC640\uC694.",
        work: "\uB9E1\uC740 \uC790\uB9AC\uB97C \uB05D\uAE4C\uC9C0 \uC9C0\uCF1C\uC694. \uB2E4\uB9CC \uBCC0\uD654\uAC00 \uD544\uC694\uD560 \uB54C\uB3C4 \uBC84\uD2F0\uB294 \uCABD\uC744 \uACE8\uB77C \uAE30\uD68C\uB97C \uB193\uCE58\uAE30 \uC26C\uC6CC\uC694.",
        condition: "\uBAB8\uC774 \uBB34\uAC81\uACE0 \uC18C\uD654\uAC00 \uB354\uB518 \uB0A0\uC774 \uC788\uC5B4\uC694. \uBA39\uB294 \uC2DC\uAC04\uC744 \uACE0\uC815\uD558\uBA74 \uD6E8\uC52C \uAC00\uBCBC\uC6CC\uC838\uC694.",
        relation: "\uB2E4 \uBC1B\uC544\uC8FC\uB2E4\uAC00 \uC5B4\uB290 \uC21C\uAC04 \uC190\uC744 \uB193\uC544\uC694. \uADF8 \uC804\uC5D0 \uD798\uB4E4\uB2E4\uB294 \uB9D0\uC744 \uBA3C\uC800 \uAEBC\uB0B4\uBA74 \uAD00\uACC4\uAC00 \uC624\uB798 \uAC00\uC694."
      },
      lackLife: {
        personality: "\uC911\uC2EC\uC774 \uD754\uB4E4\uB824 \uC8FC\uBCC0\uC5D0 \uD729\uC4F8\uB9AC\uAE30 \uC26C\uC6CC\uC694. \uACB0\uC815\uC744 \uB0A8\uC5D0\uAC8C \uBBF8\uB8E8\uB294 \uC77C\uC774 \uC0DD\uACA8\uC694.",
        work: "\uC77C\uC758 \uC6B0\uC120\uC21C\uC704\uAC00 \uC790\uC8FC \uBC14\uB00C\uC5B4\uC11C \uB9C8\uBB34\uB9AC\uAC00 \uD750\uB824\uC838\uC694. \uD558\uB8E8\uC5D0 \uD558\uB098\uB9CC \uC815\uD574\uB450\uBA74 \uD310\uC774 \uB2EC\uB77C\uC838\uC694.",
        condition: "\uB07C\uB2C8\uB97C \uAC70\uB974\uAC70\uB098 \uC2DC\uAC04\uC774 \uB4E4\uCB49\uB0A0\uCB49\uD574\uC9C0\uBA74 \uBC14\uB85C \uAE30\uC6B4\uC774 \uBE60\uC838\uC694. \uC815\uD574\uC9C4 \uC2DC\uAC04\uC5D0 \uBA39\uB294 \uAC8C \uC81C\uC77C \uD070 \uC57D\uC774\uC5D0\uC694.",
        relation: "\uC57D\uC18D\uC744 \uC7A1\uC544\uB3C4 \uC790\uC8FC \uBC14\uB00C\uC5B4\uC11C \uC2E0\uB8B0\uAC00 \uC57D\uD574\uC838\uC694. \uC791\uC740 \uC57D\uC18D\uBD80\uD130 \uC9C0\uD0A4\uB294 \uC2B5\uAD00\uC774 \uAD00\uACC4\uB97C \uC138\uC6CC\uC694."
      },
      fills: ["\uC815\uD574\uC9C4 \uC2DC\uAC04\uC5D0 \uBC25 \uBA39\uAE30", "\uC57D\uC18D\uC740 \uCE98\uB9B0\uB354\uC5D0 \uC801\uC5B4\uB450\uAE30", "\uC0AC\uB294 \uB3D9\uB124 \uD55C \uBC14\uD034 \uB3CC\uAE30"]
    },
    \uAE08: {
      strong: "\uC815\uB9AC\uD558\uB294 \uD798\uC774\uC5D0\uC694. \uAE30\uC900\uC744 \uC138\uC6B0\uACE0 \uC120\uC744 \uAE0B\uACE0 \uB05D\uC744 \uB9FA\uB294 \uCABD\uC774\uC8E0.",
      lack: "\uB05D\uC744 \uBABB \uB9FA\uACE0 \uBBF8\uB8E8\uB2E4\uAC00 \uBC8C\uC5EC\uB193\uC740 \uAC83\uB9CC \uC313\uC5EC\uC694.",
      overLife: {
        personality: "\uAE30\uC900\uC774 \uBD84\uBA85\uD558\uACE0 \uC560\uB9E4\uD55C \uAC78 \uBABB \uACAC\uB38C\uC694. \uADF8\uB798\uC11C \uD310\uB2E8\uC774 \uBE60\uB974\uACE0 \uB9D0\uC774 \uC815\uD655\uD558\uC8E0.",
        work: "\uC815\uB9AC\uD558\uACE0 \uB04A\uB294 \uC77C\uC5D0\uC11C \uD3C9\uAC00\uAC00 \uBD99\uC5B4\uC694. \uB2E4\uB9CC \uC0AC\uB78C\uC744 \uC815\uB9AC\uD558\uB294 \uC2DD\uC73C\uB85C \uB098\uAC00\uBA74 \uAD00\uACC4\uAC00 \uC0C1\uD574\uC694.",
        condition: "\uAE34\uC7A5\uC774 \uC624\uB798 \uAC00\uC11C \uC5B4\uAE68\uC640 \uD131\uC774 \uAD73\uC5B4\uC694. \uD558\uB8E8 \uB450 \uBC88 \uAE4A\uAC8C \uC228 \uC26C\uB294 \uAC83\uB9CC\uC73C\uB85C\uB3C4 \uB2EC\uB77C\uC838\uC694.",
        relation: "\uC120\uC744 \uB108\uBB34 \uD655\uC2E4\uD788 \uADF8\uC5B4\uC11C \uC0C1\uB300\uAC00 \uBCBD\uC744 \uB290\uAEF4\uC694. \uAC00\uB054\uC740 \uC120\uC744 \uC870\uAE08 \uC5F4\uC5B4\uB450\uBA74 \uC815\uC774 \uBD99\uC5B4\uC694."
      },
      lackLife: {
        personality: "\uB05D\uC744 \uBABB \uB9FA\uACE0 \uBBF8\uB8E8\uB294 \uCABD\uC73C\uB85C \uAE30\uC6B8\uC5B4\uC694. \uBC8C\uC5EC\uB193\uC740 \uAC83\uB9CC \uC313\uC5EC\uC694.",
        work: "\uB9C8\uBB34\uB9AC\uC5D0\uC11C \uACC4\uC18D \uBBF8\uB044\uB7EC\uC838\uC694. \uB05D\uB0B4\uB294 \uC2DC\uAC04\uC744 \uC815\uD574\uB450\uACE0 \uADF8 \uC2DC\uAC04\uC5D4 \uC0C8 \uC77C\uC744 \uC2DC\uC791\uD558\uC9C0 \uB9C8\uC138\uC694.",
        condition: "\uC815\uB9AC\uAC00 \uC548 \uB418\uBA74 \uC7A0\uB3C4 \uC595\uC544\uC838\uC694. \uC7A0\uB4E4\uAE30 \uC804 10\uBD84 \uC815\uB9AC \uC2DC\uAC04\uC774 \uC774 \uAE30\uC6B4\uC744 \uCC44\uC6CC\uC694.",
        relation: "\uB9D0\uC744 \uD750\uB824\uC11C \uC0C1\uB300\uAC00 \uD655\uC2E0\uC744 \uBABB \uAC00\uC838\uC694. \uACB0\uB860\uC744 \uD55C \uBB38\uC7A5\uC73C\uB85C \uB9D0\uD558\uB294 \uC5F0\uC2B5\uC774 \uD544\uC694\uD574\uC694."
      },
      fills: ["\uCC45\uC0C1 \uC704\uBD80\uD130 \uC815\uB9AC\uD558\uAE30", "\uC548 \uC4F0\uB294 \uBB3C\uAC74 \uD558\uB098 \uBC84\uB9AC\uAE30", "\uD560 \uC77C\uC744 \uC21C\uC11C\uB300\uB85C \uC801\uAE30"]
    },
    \uC218: {
      strong: "\uC77D\uB294 \uD798\uC774\uC5D0\uC694. \uD310\uC744 \uC0B4\uD53C\uACE0 \uC548\uCABD\uC73C\uB85C \uAE4A\uAC8C \uD30C\uACE0\uB4DC\uB294 \uCABD\uC774\uC8E0.",
      lack: "\uC274 \uB54C\uB97C \uB193\uCCD0 \uBAB8\uC774 \uB9C8\uB974\uACE0, \uAC10\uC815\uB3C4 \uAC19\uC774 \uB9D0\uB77C\uC694.",
      overLife: {
        personality: "\uC0DD\uAC01\uC774 \uAE4A\uACE0 \uAD00\uCC30\uC774 \uB9CE\uC544\uC694. \uB300\uC2E0 \uBA38\uB9BF\uC18D\uC774 \uACC4\uC18D \uB3CC\uC544\uC11C \uACB0\uC815\uC774 \uB2A6\uC5B4\uC838\uC694.",
        work: "\uBD84\uC11D\uACFC \uAE30\uD68D\uC5D0\uC11C \uAC15\uD574\uC694. \uB2E4\uB9CC \uC900\uBE44\uB9CC \uD558\uB2E4\uAC00 \uC138\uC0C1\uC5D0 \uBABB \uAEBC\uB0B4\uB294 \uAC8C \uD568\uC815\uC774\uC5D0\uC694.",
        condition: "\uBC24\uC5D0 \uBA38\uB9AC\uAC00 \uB9D1\uC544\uC838 \uC7A0\uC744 \uBBF8\uB904\uC694. \uC790\uB294 \uC2DC\uAC04\uC744 \uB298\uB9AC\uAE30\uBCF4\uB2E4 \uC7A0\uB4E4\uAE30 \uC804 30\uBD84\uC744 \uC870\uC6A9\uD788 \uC4F0\uC138\uC694.",
        relation: "\uC18D\uC744 \uB2E4 \uB9D0\uD558\uC9C0 \uC54A\uC544\uC11C \uC0C1\uB300\uAC00 \uB098\uB97C \uBAA8\uB978\uB2E4\uACE0 \uB290\uAEF4\uC694. \uC870\uAE08\uC529 \uC5F4\uC5B4 \uBCF4\uC5EC\uC8FC\uB294 \uAC8C \uD544\uC694\uD574\uC694."
      },
      lackLife: {
        personality: "\uD574\uC57C \uD560 \uAC78 \uBD99\uC7A1\uACE0 \uB193\uC9C0 \uBABB\uD574\uC694. \uC26C\uB294 \uC2DC\uAC04\uC744 \uC8C4\uCC45\uAC10 \uC5C6\uC774 \uBABB \uAC16\uB294 \uD3B8\uC774\uC8E0.",
        work: "\uD68C\uBCF5 \uC5C6\uC774 \uACC4\uC18D \uB3CC\uB824\uC11C \uD6C4\uBC18\uC5D0 \uD798\uC774 \uBE60\uC838\uC694. \uC911\uAC04\uC5D0 \uBE44\uC6B0\uB294 \uC2DC\uAC04\uC744 \uC77C\uC815\uC5D0 \uB123\uC5B4\uB450\uC138\uC694.",
        condition: "\uBB3C\uC744 \uB2A6\uAC8C \uB9C8\uC2DC\uACE0 \uC7A0\uC774 \uBD80\uC871\uD574\uC694. \uBAA9\uB9C8\uB984\uC744 \uB290\uB07C\uAE30 \uC804\uC5D0 \uD55C \uC794, \uC7A0\uB4E4\uAE30 \uC804 \uD55C \uC2DC\uAC04\uC774 \uD070 \uCC28\uC774\uB97C \uB9CC\uB4E4\uC5B4\uC694.",
        relation: "\uD63C\uC790 \uC815\uB9AC\uD558\uB294 \uC2DC\uAC04\uC774 \uC5C6\uC5B4\uC11C \uC608\uBBFC\uD574\uC838\uC694. \uB9D0\uD558\uAE30 \uC804\uC5D0 \uD55C \uBC88 \uC26C\uB294 \uC2B5\uAD00\uC774 \uAD00\uACC4\uB97C \uC9C0\uCF1C\uC918\uC694."
      },
      fills: ["\uBB3C \uC790\uC8FC \uB9C8\uC2DC\uAE30", "\uD63C\uC790 \uC870\uC6A9\uD55C \uC2DC\uAC04 \uAC16\uAE30", "\uBC24\uC5D0 \uC77C\uCC0D \uB215\uAE30"]
    }
  };
  var GOD_GROUP_LABEL = {
    \uBE44\uAC81: { label: "\uB0B4 \uD798", short: "\uB0B4 \uD798" },
    \uC2DD\uC0C1: { label: "\uD45C\uD604", short: "\uB0B4\uAC00 \uB9CC\uB4DC\uB294 \uD798" },
    \uC7AC\uC131: { label: "\uB3C8", short: "\uD604\uC2E4\uC744 \uC7A1\uB294 \uD798" },
    \uAD00\uC131: { label: "\uADDC\uCE59", short: "\uD3C9\uAC00\uBC1B\uB294 \uD798" },
    \uC778\uC131: { label: "\uBC30\uC6C0", short: "\uBC1B\uC544\uB4E4\uC774\uB294 \uD798" }
  };
  var AREA_WORK = {
    \uAD00\uC131: {
      head: "\uD2C0 \uC548\uC5D0\uC11C \uC778\uC815\uBC1B\uB294 \uCABD",
      body: "\uD3C9\uAC00\uD558\uB294 \uC0AC\uB78C\uC774 \uC788\uB294 \uC790\uB9AC\uC5D0\uC11C \uC624\uD788\uB824 \uD798\uC774 \uB098\uC694. \uAE30\uC900\uC774 \uBD84\uBA85\uD55C \uC870\uC9C1\uACFC \uC9C1\uBB34\uC5D0\uC11C \uC624\uB798 \uAC00\uC8E0. \uB2E4\uB9CC \uB2F5\uB2F5\uD574\uC9C0\uBA74 \uB9D0\uC5C6\uC774 \uB098\uAC00\uBC84\uB9AC\uB294 \uAC8C \uC774 \uC0AC\uB78C\uC758 \uBB38\uC81C\uC608\uC694."
    },
    \uC2DD\uC0C1: {
      head: "\uB9CC\uB4E4\uC5B4\uC11C \uBCF4\uC5EC\uC8FC\uB294 \uCABD",
      body: "\uB0B4 \uC190\uC73C\uB85C \uACB0\uACFC\uBB3C\uC744 \uB9CC\uB4DC\uB294 \uC77C\uC5D0\uC11C \uC81C\uC77C \uC798 \uB098\uC694. \uC124\uBA85\uBCF4\uB2E4 \uACB0\uACFC\uBB3C\uB85C \uB9D0\uD558\uB294 \uAC8C \uD3B8\uD558\uC8E0. \uB2E4\uB9CC \uB9C8\uBB34\uB9AC \uC804\uC5D0 \uB2E4\uC74C \uAC78 \uBC8C\uC5EC\uC11C \uB05D\uC774 \uC548 \uB0A8\uAE30 \uC26C\uC6CC\uC694."
    },
    \uC7AC\uC131: {
      head: "\uC22B\uC790\uC640 \uACB0\uACFC\uB85C \uB9D0\uD558\uB294 \uCABD",
      body: "\uB3C8\uC774 \uAC78\uB9B0 \uC77C\uC5D0\uC11C \uD310\uB2E8\uC774 \uBE68\uB77C\uC838\uC694. \uACC4\uD68D\uC11C\uBCF4\uB2E4 \uB9E4\uCD9C\uACFC \uC9C0\uD45C\uAC00 \uBCF4\uC774\uBA74 \uBAB8\uC774 \uBA3C\uC800 \uC6C0\uC9C1\uC774\uC8E0. \uB300\uC2E0 \uC131\uACFC\uAC00 \uC548 \uBCF4\uC774\uB294 \uC77C\uC5D0\uB294 \uD765\uBBF8\uAC00 \uAE08\uBC29 \uC2DD\uC5B4\uC694."
    },
    \uC778\uC131: {
      head: "\uBC30\uC6CC\uC11C \uC815\uB9AC\uD558\uB294 \uCABD",
      body: "\uC0C8\uB85C \uBC30\uC6B4 \uAC78 \uAD6C\uC870\uB85C \uBB36\uB294 \uB370 \uAC15\uD574\uC694. \uB0A8\uC774 \uB9CC\uB4E0 \uC2DC\uC2A4\uD15C\uC744 \uB0B4 \uAC83\uC73C\uB85C \uB9CC\uB4DC\uB294 \uAC8C \uBE60\uB974\uC8E0. \uB2E4\uB9CC \uBC30\uC6B0\uB294 \uB370\uC11C \uBA48\uCD94\uACE0 \uBC16\uC73C\uB85C \uC548 \uB098\uAC00\uB294 \uAC8C \uD568\uC815\uC774\uC5D0\uC694."
    },
    \uBE44\uAC81: {
      head: "\uB0B4 \uD310\uC744 \uC5EC\uB294 \uCABD",
      body: "\uB204\uAC00 \uC2DC\uD0A4\uB294 \uC77C\uBCF4\uB2E4 \uB0B4\uAC00 \uC815\uD55C \uC77C\uC5D0\uC11C \uC624\uB798 \uBC84\uD168\uC694. \uB3D9\uB8CC\uC640 \uAC19\uC774 \uD310\uC744 \uD0A4\uC6B0\uB294 \uC790\uB9AC\uB3C4 \uC798 \uB9DE\uC544\uC694. \uB300\uC2E0 \uD63C\uC790 \uB2E4 \uD558\uB824\uB2E4 \uBAB8\uC774 \uBA3C\uC800 \uC9C0\uCCD0\uC694."
    },
    \uADE0\uD615: {
      head: "\uC5EC\uB7EC \uC790\uB9AC \uB2E4 \uB418\uB294 \uCABD",
      body: "\uD55C\uCABD\uC73C\uB85C \uCE58\uC6B0\uCE58\uC9C0 \uC54A\uC544\uC11C \uC5B4\uB5A4 \uC790\uB9AC\uC5D0\uB3C4 \uBD99\uC5B4\uC694. \uB300\uC2E0 \uD655\uC2E4\uD788 \uC798\uD558\uB294 \uAC78 \uD558\uB098 \uC815\uD574\uB450\uC9C0 \uC54A\uC73C\uBA74 \uC5B4\uB514\uC11C\uB4E0 \uB450 \uBC88\uC9F8\uAC00 \uB418\uAE30 \uC26C\uC6CC\uC694."
    }
  };
  var AREA_MONEY = {
    \uC7AC\uC131: {
      head: "\uB3C8\uC774 \uBCF4\uC774\uB294 \uCABD",
      body: "\uB4E4\uC5B4\uC624\uACE0 \uB098\uAC00\uB294 \uB3C8\uC744 \uAC10\uC73C\uB85C \uC7A1\uC544\uC694. \uBC84\uB294 \uC7AC\uC8FC\uC640 \uBAA8\uC73C\uB294 \uC7AC\uC8FC\uAC00 \uAC19\uC774 \uC788\uC8E0. \uB300\uC2E0 \uC4F8 \uACF3\uC774 \uC0DD\uAE30\uBA74 \uBA3C\uC800 \uC4F0\uB294 \uC2B5\uAD00\uC774 \uC788\uC5B4\uC11C \uD1B5\uC7A5\uC744 \uB098\uB220\uB450\uB294 \uAC8C \uC548\uC804\uD574\uC694."
    },
    \uC2DD\uC0C1: {
      head: "\uB9CC\uB4E4\uC5B4\uC11C \uBC84\uB294 \uCABD",
      body: "\uB0B4\uAC00 \uB9CC\uB4E0 \uAC78\uB85C \uB3C8\uC774 \uB418\uB294 \uAE38\uC774 \uC790\uC5F0\uC2A4\uB7EC\uC6CC\uC694. \uBD80\uC5C5\uACFC \uCF58\uD150\uCE20, \uAE30\uC220 \uD310\uB9E4\uCC98\uB7FC \uACB0\uACFC\uBB3C\uC774 \uC313\uC774\uB294 \uCABD\uC774 \uC798 \uBD99\uC5B4\uC694. \uC791\uC740 \uB3C8\uC774\uB77C\uB3C4 \uC190\uC5D0 \uC7A1\uD788\uB294 \uAC83\uBD80\uD130 \uC2DC\uC791\uD574\uC57C \uAD74\uB7EC\uAC00\uC694."
    },
    \uAD00\uC131: {
      head: "\uD55C \uC6B0\uBB3C\uC5D0\uC11C \uCEE4\uC9C0\uB294 \uCABD",
      body: "\uB3C8\uC774 \uD06C\uAC8C \uCD9C\uB801\uC774\uAE30\uBCF4\uB2E4 \uC790\uB9AC\uAC00 \uC7A1\uD788\uBA74 \uC548\uC815\uC801\uC73C\uB85C \uB298\uC5B4\uC694. \uAE09\uD558\uAC8C \uD55C \uBC88\uC5D0 \uBC84\uB294 \uCABD\uBCF4\uB2E4 \uC624\uB798 \uC313\uB294 \uCABD\uC774 \uB9DE\uC544\uC694. \uB2E4\uB9CC \uAE30\uD68C\uAC00 \uC640\uB3C4 \uC548\uC804\uD55C \uCABD\uB9CC \uACE0\uB974\uB2E4 \uB193\uCE60 \uC218 \uC788\uC5B4\uC694."
    },
    \uC778\uC131: {
      head: "\uB3C8\uBCF4\uB2E4 \uC2E4\uB825\uC774 \uBA3C\uC800\uC778 \uCABD",
      body: "\uC798\uD558\uB294 \uAC8C \uAE4A\uC5B4\uC9C0\uBA74 \uB3C8\uC740 \uB4A4\uB530\uB77C \uB4E4\uC5B4\uC624\uB294 \uAD6C\uC870\uC608\uC694. \uB2E4\uB9CC \uC624\uB294 \uB3C8\uC744 \uCC59\uAE30\uB294 \uC77C\uC740 \uB298 \uB4B7\uC804\uC774\uB77C \uC0C8\uB294 \uB370\uAC00 \uC0DD\uACA8\uC694."
    },
    \uBE44\uAC81: {
      head: "\uAC19\uC774 \uBC8C\uBA74 \uCEE4\uC9C0\uB294 \uCABD",
      body: "\uD63C\uC790\uBCF4\uB2E4 \uC0AC\uB78C\uACFC \uBD99\uC5C8\uC744 \uB54C \uB3C8\uC774 \uCEE4\uC838\uC694. \uB300\uC2E0 \uC815\uC0B0\uC774 \uD750\uB824\uC9C0\uBA74 \uAD00\uACC4\uAE4C\uC9C0 \uC0C1\uD558\uAE30 \uC26C\uC6CC\uC694. \uB3C8 \uC598\uAE30\uB294 \uC0AC\uB78C\uACFC \uBD84\uB9AC\uD574\uC11C \uBB38\uC11C\uB85C \uB0A8\uAE30\uB294 \uAC8C \uC548\uC804\uD574\uC694."
    },
    \uADE0\uD615: {
      head: "\uB4E4\uC5B4\uC624\uB294 \uB300\uB85C \uB3C4\uB294 \uCABD",
      body: "\uD070 \uC695\uC2EC \uC5C6\uC774 \uB4E4\uC5B4\uC628 \uB9CC\uD07C \uC4F0\uB294 \uD3B8\uC774\uC5D0\uC694. \uADF8\uB798\uC11C \uC0DD\uD65C\uC740 \uD3B8\uD55C\uB370 \uBAA8\uC774\uB294 \uAC8C \uC801\uC8E0. \uC6D4\uAE09\uB0A0\uC5D0 \uBA3C\uC800 \uB5BC\uC5B4\uB193\uB294 \uC2B5\uAD00 \uD558\uB098\uBA74 \uD310\uC774 \uB2EC\uB77C\uC838\uC694."
    }
  };
  var AREA_LOVE = {
    \uAD00\uC131: {
      head: "\uB098\uB97C \uC138\uC6CC\uC8FC\uB294 \uC0AC\uB78C\uC5D0\uAC8C \uB04C\uB9BC",
      body: "\uB2E4\uC815\uD55C \uB9D0\uBCF4\uB2E4 \uB4E0\uB4E0\uD55C \uD0DC\uB3C4\uC5D0\uC11C \uB9C8\uC74C\uC774 \uC5F4\uB824\uC694. \uB0B4\uAC00 \uD754\uB4E4\uB9B4 \uB54C \uC911\uC2EC\uC744 \uC7A1\uC544\uC8FC\uB294 \uCABD\uC774 \uB9DE\uC544\uC694. \uB300\uC2E0 \uAC04\uC12D\uC774 \uC2EC\uD574\uC9C0\uBA74 \uBC14\uB85C \uB2EB\uD600\uC694."
    },
    \uC7AC\uC131: {
      head: "\uCC59\uACA8\uC8FC\uACE0 \uD45C\uD604\uD558\uB294 \uC0AC\uB78C\uC5D0\uAC8C \uB04C\uB9BC",
      body: "\uAC19\uC774 \uC788\uC73C\uBA74 \uC0DD\uD65C\uC774 \uD48D\uC131\uD574\uC9C0\uB294 \uC0AC\uB78C\uC5D0\uAC8C \uB9C8\uC74C\uC774 \uAC00\uC694. \uB9D0\uBCF4\uB2E4 \uD589\uB3D9\uC73C\uB85C \uCC59\uACA8\uC8FC\uB294 \uCABD\uC774 \uC798 \uB9DE\uC544\uC694. \uB300\uC2E0 \uD45C\uD604\uC774 \uC5C6\uB294 \uCABD\uACFC\uB294 \uC624\uB798 \uAC00\uAE30 \uC5B4\uB824\uC6CC\uC694."
    },
    \uC2DD\uC0C1: {
      head: "\uB9D0\uC774 \uD1B5\uD558\uB294 \uC0AC\uB78C\uC5D0\uAC8C \uB04C\uB9BC",
      body: "\uB300\uD654\uAC00 \uC774\uC5B4\uC9C0\uB294 \uC0AC\uB78C\uC5D0\uAC8C \uBA3C\uC800 \uB9C8\uC74C\uC774 \uAC00\uC694. \uC6C3\uAE30\uACE0 \uD45C\uD604\uC774 \uC790\uC5F0\uC2A4\uB7EC\uC6B4 \uCABD\uC774 \uC798 \uB9DE\uC8E0. \uB2E4\uB9CC \uC2DC\uC791\uC740 \uBE60\uB978\uB370 \uAE4A\uC5B4\uC9C0\uB294 \uB370 \uC2DC\uAC04\uC774 \uAC78\uB824\uC694."
    },
    \uC778\uC131: {
      head: "\uC54C\uC544\uBD10 \uC8FC\uB294 \uC0AC\uB78C\uC5D0\uAC8C \uB04C\uB9BC",
      body: "\uBA3C\uC800 \uB2E4\uAC00\uAC00\uAE30\uBCF4\uB2E4 \uC0C1\uB300\uAC00 \uB098\uB97C \uC54C\uC544\uBD10 \uC8FC\uAE38 \uAE30\uB2E4\uB9AC\uB294 \uD3B8\uC774\uC5D0\uC694. \uD55C \uBC88 \uB9C8\uC74C\uC744 \uC5F4\uBA74 \uC624\uB798 \uAC00\uC8E0. \uB2E4\uB9CC \uAE30\uB2E4\uB9AC\uAE30\uB9CC \uD558\uB2E4 \uD0C0\uC774\uBC0D\uC744 \uB193\uCE58\uAE30 \uC26C\uC6CC\uC694."
    },
    \uBE44\uAC81: {
      head: "\uCE5C\uAD6C\uCC98\uB7FC \uD3B8\uD55C \uC0AC\uB78C\uC5D0\uAC8C \uB04C\uB9BC",
      body: "\uC124\uB808\uB294 \uAC83\uBCF4\uB2E4 \uD3B8\uD55C \uAC8C \uC624\uB798 \uAC00\uC694. \uAC19\uC774 \uC788\uC73C\uBA74 \uB9D0 \uC548 \uD574\uB3C4 \uB418\uB294 \uCABD\uC774 \uB9DE\uC544\uC694. \uB2E4\uB9CC \uB108\uBB34 \uD3B8\uD574\uC838\uC11C \uC5F0\uC560\uC778\uC9C0 \uC6B0\uC815\uC778\uC9C0 \uD750\uB824\uC9C0\uAE30 \uC27D\uC8E0."
    },
    \uADE0\uD615: {
      head: "\uACB0\uC774 \uB9DE\uB294 \uC0AC\uB78C\uC5D0\uAC8C \uB04C\uB9BC",
      body: "\uD55C \uAC00\uC9C0 \uC870\uAC74\uC73C\uB85C \uB04C\uB9AC\uAE30\uBCF4\uB2E4 \uB300\uD654\uC640 \uC0DD\uD65C, \uD15C\uD3EC\uAC00 \uAC19\uC774 \uB9DE\uB294 \uC0AC\uB78C\uC5D0\uAC8C \uB9C8\uC74C\uC774 \uAC00\uC694. \uADF8\uB798\uC11C \uCCAB\uC778\uC0C1\uBCF4\uB2E4 \uB450\uC138 \uBC88 \uB9CC\uB098\uC57C \uD310\uC774 \uB098\uC694."
    }
  };
  var AREA_PEOPLE = {
    \uBE44\uAC81: {
      head: "\uC0AC\uB78C \uC0AC\uC774\uC5D0\uC11C \uD798\uC744 \uC4F0\uB294 \uCABD",
      body: "\uC5B4\uB514\uC11C\uB4E0 \uC0AC\uB78C \uC0AC\uC774\uC5D0 \uB07C\uC5B4 \uC798 \uAD74\uB7EC\uAC00\uC694. \uBAA8\uC784\uC5D0\uC11C \uC5C6\uC73C\uBA74 \uD5C8\uC804\uD558\uB2E4\uB294 \uB9D0\uC744 \uB4E3\uC8E0. \uB2E4\uB9CC \uB2E4 \uCC59\uAE30\uB2E4 \uBCF4\uBA74 \uB0B4 \uBAAB\uC774 \uB0A8\uC9C0 \uC54A\uC544\uC694."
    },
    \uC2DD\uC0C1: {
      head: "\uB9D0\uC774 \uC798 \uD1B5\uD558\uB294 \uCABD",
      body: "\uCC98\uC74C \uB9CC\uB09C \uC0AC\uB78C\uACFC\uB3C4 \uB300\uD654\uAC00 \uC774\uC5B4\uC838\uC694. \uC6C3\uAE30\uACE0 \uD45C\uD604\uC774 \uC790\uC5F0\uC2A4\uB7EC\uC6CC\uC11C \uD638\uAC10\uC774 \uBE68\uB9AC \uBD99\uC8E0. \uB300\uC2E0 \uB9D0\uC774 \uC55E\uC11C\uC11C \uC0C1\uB300 \uC18D\uB3C4\uB97C \uB193\uCE58\uAE30\uB3C4 \uD574\uC694."
    },
    \uC778\uC131: {
      head: "\uC798 \uB4E4\uC5B4\uC8FC\uB294 \uCABD",
      body: "\uB9D0\uC744 \uB05D\uAE4C\uC9C0 \uB4E3\uACE0 \uC815\uB9AC\uD574\uC8FC\uB294 \uD3B8\uC774\uB77C \uACE0\uBBFC \uC0C1\uB2F4\uC774 \uBAB0\uB824\uC694. \uB2E4\uB9CC \uB2E4 \uBC1B\uC544\uC8FC\uB2E4 \uBCF4\uBA74 \uAE30\uC6B4\uC774 \uBA3C\uC800 \uBE60\uC838\uC694."
    },
    \uAD00\uC131: {
      head: "\uC120\uC744 \uC9C0\uD0A4\uB294 \uCABD",
      body: "\uAC00\uAE4C\uC6CC\uB3C4 \uC608\uC758\uB97C \uC9C0\uD0A4\uACE0, \uC2EB\uC740 \uAC74 \uC2EB\uB2E4\uACE0 \uB9D0\uD574\uB3C4 \uAD00\uACC4\uAC00 \uC548 \uD750\uB824\uC838\uC694. \uB300\uC2E0 \uC815\uC774 \uC595\uC544 \uBCF4\uC778\uB2E4\uB294 \uB9D0\uC744 \uB4E3\uAE30\uB3C4 \uD574\uC694."
    },
    \uC7AC\uC131: {
      head: "\uC2E4\uC18D \uC788\uAC8C \uC0AC\uADC0\uB294 \uCABD",
      body: "\uC0AC\uB78C\uC744 \uB9CE\uC774\uBCF4\uB2E4 \uC4F8\uBAA8 \uC788\uB294 \uAD00\uACC4\uB97C \uC624\uB798 \uAC00\uC694. \uAC19\uC774 \uC77C\uD558\uAC70\uB098 \uAC19\uC774 \uBB54\uAC00 \uD558\uB294 \uC0AC\uC774\uAC00 \uD3B8\uD558\uC8E0. \uB300\uC2E0 \uAC10\uC815\uB9CC \uC624\uAC00\uB294 \uAD00\uACC4\uB294 \uAE08\uBC29 \uBA40\uC5B4\uC838\uC694."
    },
    \uADE0\uD615: {
      head: "\uAC70\uB9AC \uC870\uC808\uC774 \uB418\uB294 \uCABD",
      body: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C \uBA87 \uBA85\uACFC \uC624\uB798 \uAC00\uB294 \uD3B8\uC774\uC5D0\uC694. \uB098\uC11C\uC9C0 \uC54A\uB294\uB370\uB3C4 \uBAA8\uC784\uC5D0\uC11C \uBE60\uC9C0\uBA74 \uC544\uC26C\uC6CC\uD558\uB294 \uC0AC\uB78C\uC774 \uC788\uC5B4\uC694."
    }
  };
  var YEAR_FLOW = {
    \uC815\uAD00: {
      head: "\uC774\uB984\uC774 \uBD99\uB294 \uD574",
      body: "\uD3C9\uAC00\uBC1B\uB294 \uC790\uB9AC\uAC00 \uC6C0\uC9C1\uC774\uB294 \uD574\uC608\uC694. \uC2B9\uC9C4\uACFC \uC774\uC9C1, \uACF5\uC2DD \uC790\uB9AC\uCC98\uB7FC \uC774\uB984\uC774 \uBD99\uB294 \uC77C\uC774 \uC0DD\uAE30\uC8E0. \uB300\uC2E0 \uADDC\uCE59\uC744 \uB300\uCDA9 \uB118\uAE30\uBA74 \uBC14\uB85C \uD2F0\uAC00 \uB098\uC694.",
      chance: "\uACF5\uC2DD\uC801\uC778 \uC694\uCCAD\uACFC \uBCF4\uACE0, \uC9C0\uC6D0\uC740 \uC62C\uD574 \uC548\uC5D0 \uAEBC\uB0B4\uB294 \uAC8C \uC88B\uC544\uC694.",
      caution: "\uB9D0\uBCF4\uB2E4 \uC11C\uB958\uC640 \uAE30\uB85D\uC73C\uB85C \uB0A8\uAE30\uC138\uC694. \uAD6C\uB450 \uC57D\uC18D\uC73C\uB85C \uBC00\uBA74 \uB098\uC911\uC5D0 \uC190\uD574\uC608\uC694."
    },
    \uD3B8\uAD00: {
      head: "\uC555\uBC15\uC774 \uC138\uC9C0\uB294 \uD574",
      body: "\uC77C\uC774 \uBAB0\uB9AC\uACE0 \uCC45\uC784\uC774 \uCEE4\uC9C0\uB294 \uD574\uC608\uC694. \uBC84\uD2F0\uBA74 \uB2E8\uB2E8\uD574\uC9C0\uC9C0\uB9CC \uBB34\uB9AC\uD558\uBA74 \uBAB8\uC774 \uBA3C\uC800 \uC2E0\uD638\uB97C \uBCF4\uB0B4\uC694.",
      chance: "\uD798\uB4E0 \uC790\uB9AC\uB97C \uB9E1\uC544\uC11C \uB05D\uB0B4\uBA74 \uADF8\uAC8C \uC81C\uC77C \uD070 \uC774\uB825\uC774 \uB3FC\uC694.",
      caution: "\uC7A0\uACFC \uC2DD\uC0AC\uBD80\uD130 \uCC59\uAE30\uC138\uC694. \uBC00\uC5B4\uBD99\uC774\uB294 \uAC83\uACFC \uBAB8\uC744 \uAC08\uC544\uB123\uB294 \uAC74 \uB2EC\uB77C\uC694."
    },
    \uC815\uC7AC: {
      head: "\uD604\uC2E4\uC774 \uC7A1\uD788\uB294 \uD574",
      body: "\uC6D4\uAE09\uACFC \uC800\uCD95, \uC0DD\uD65C \uAE30\uBC18\uCC98\uB7FC \uC190\uC5D0 \uC7A1\uD788\uB294 \uAC8C \uB298\uC5B4\uB098\uB294 \uD574\uC608\uC694. \uD070 \uB3C4\uBC15\uBCF4\uB2E4 \uC313\uB294 \uCABD\uC774 \uB9DE\uC544\uC694.",
      chance: "\uACE0\uC815 \uC218\uC785\uC744 \uC62C\uB9AC\uB294 \uD611\uC0C1, \uC801\uAE08\uC774\uB098 \uCCAD\uC57D \uAC19\uC740 \uAD6C\uC870 \uB9CC\uB4E4\uAE30.",
      caution: "\uD55C \uBC88\uC5D0 \uD06C\uAC8C \uBC84\uB294 \uCABD\uC73C\uB85C \uAC00\uBA74 \uC560\uC4F4 \uB9CC\uD07C \uC548 \uB0A8\uC544\uC694."
    },
    \uD3B8\uC7AC: {
      head: "\uB3C8\uC774 \uD06C\uAC8C \uB3C4\uB294 \uD574",
      body: "\uB4E4\uC5B4\uC624\uB294 \uB9CC\uD07C \uB098\uAC00\uAE30\uB3C4 \uC26C\uC6B4 \uD574\uC608\uC694. \uC0AC\uB78C\uC774 \uB298\uACE0 \uC9C0\uCD9C\uB3C4 \uAC19\uC774 \uB298\uC5B4\uB098\uC694.",
      chance: "\uC0AC\uB78C\uC744 \uD1B5\uD574 \uB4E4\uC5B4\uC624\uB294 \uC77C\uC740 \uC7A1\uC544\uBCF4\uC138\uC694. \uB2E4\uB9CC \uC870\uAC74\uC740 \uBB38\uC11C\uB85C \uD655\uC778\uD574\uC57C \uD574\uC694.",
      caution: "\uCE74\uB4DC\uAC12\uACFC \uBAA8\uC784\uBE44\uAC00 \uC0C8\uB294 \uC790\uB9AC\uC608\uC694. \uC62C\uD574\uB294 \uD1B5\uC7A5\uC744 \uB098\uB220\uB450\uB294 \uAC8C \uC548\uC804\uD574\uC694."
    },
    \uC2DD\uC2E0: {
      head: "\uD3B8\uC548\uD788 \uD37C\uC9C0\uB294 \uD574",
      body: "\uD558\uB294 \uC77C\uC774 \uC220\uC220 \uD480\uB9AC\uACE0 \uBA39\uACE0 \uB178\uB294 \uBCF5\uC774 \uBD99\uB294 \uD574\uC608\uC694. \uB300\uC2E0 \uB108\uBB34 \uD3B8\uD574\uC11C \uC548 \uC6C0\uC9C1\uC774\uBA74 \uADF8\uB300\uB85C \uD55C \uD574\uAC00 \uAC00\uC694.",
      chance: "\uBBF8\uB904\uB454 \uCDE8\uBBF8\uC640 \uBD80\uC5C5, \uCF58\uD150\uCE20\uB97C \uC2DC\uC791\uD558\uAE30 \uC88B\uC740 \uD574\uC608\uC694.",
      caution: "\uD3B8\uD55C \uAC8C \uC88B\uC544\uC11C \uACB0\uC815\uC744 \uBBF8\uB8E8\uBA74 \uAE30\uD68C\uAC00 \uC9C0\uB098\uAC00\uC694."
    },
    \uC0C1\uAD00: {
      head: "\uD560 \uB9D0\uC774 \uB9CE\uC544\uC9C0\uB294 \uD574",
      body: "\uC0C8\uB85C \uC2DC\uB3C4\uD558\uB294 \uD798\uC774 \uC138\uC9C0\uB294 \uD574\uC608\uC694. \uB300\uC2E0 \uC717\uC0AC\uB78C\uACFC \uBD80\uB52A\uD788\uAE30 \uC26C\uC6CC\uC11C \uB9D0\uC774 \uBB38\uC81C\uAC00 \uB3FC\uC694.",
      chance: "\uC0C8\uB85C\uC6B4 \uBC29\uC2DD \uC81C\uC548, \uB0B4 \uC774\uB984 \uAC78\uACE0 \uD558\uB294 \uD504\uB85C\uC81D\uD2B8.",
      caution: "\uD68C\uC758\uC5D0\uC11C \uAC10\uC815 \uC11E\uC778 \uD55C\uB9C8\uB514\uB294 \uADF8\uB300\uB85C \uAE30\uB85D\uC5D0 \uB0A8\uC544\uC694."
    },
    \uBE44\uACAC: {
      head: "\uB3D9\uB8CC\uAC00 \uB298\uC5B4\uB098\uB294 \uD574",
      body: "\uB0B4 \uC790\uB9AC\uB97C \uAC19\uC774 \uB098\uB204\uAC8C \uB418\uB294 \uD574\uC608\uC694. \uD611\uC5C5\uC740 \uC798 \uD480\uB9AC\uB294\uB370 \uC8FC\uB3C4\uAD8C \uC2F8\uC6C0\uC774 \uC0DD\uAE30\uAE30 \uC26C\uC6CC\uC694.",
      chance: "\uAC19\uC774 \uD558\uB294 \uC77C\uC5D0\uC11C \uC5ED\uD560\uC744 \uBA3C\uC800 \uC815\uD574\uB450\uBA74 \uD6E8\uC52C \uD3B8\uD574\uC694.",
      caution: "\uB0B4 \uBAAB\uC744 \uB9D0 \uC548 \uD558\uACE0 \uB118\uAE30\uBA74 \uB098\uC911\uC5D0 \uC11C\uC6B4\uD568\uC73C\uB85C \uB3CC\uC544\uC640\uC694."
    },
    \uAC81\uC7AC: {
      head: "\uACBD\uC7C1\uC774 \uAC70\uC138\uC9C0\uB294 \uD574",
      body: "\uBE44\uC2B7\uD55C \uC790\uB9AC\uB97C \uB450\uACE0 \uACA8\uB8E8\uB294 \uC77C\uC774 \uC0DD\uAE30\uB294 \uD574\uC608\uC694. \uB3C8\uB3C4 \uC0C8\uAE30 \uC26C\uC6CC\uC11C \uC9C0\uCD9C \uC810\uAC80\uC774 \uD544\uC694\uD574\uC694.",
      chance: "\uB0B4 \uC2E4\uB825\uC744 \uBC16\uC73C\uB85C \uC99D\uBA85\uD558\uB294 \uC790\uB9AC, \uBC1C\uD45C\uC640 \uD3EC\uD2B8\uD3F4\uB9AC\uC624\uC5D0 \uC9D1\uC911\uD558\uC138\uC694.",
      caution: "\uBCF4\uC99D\uACFC \uB3D9\uC5C5, \uD070 \uC9C0\uCD9C\uC740 \uD55C \uBC88 \uB354 \uD655\uC778\uD558\uACE0 \uACB0\uC815\uD558\uC138\uC694."
    },
    \uC815\uC778: {
      head: "\uBC30\uC6C0\uACFC \uBCF4\uD638\uAC00 \uB4E4\uC5B4\uC624\uB294 \uD574",
      body: "\uACF5\uBD80\uC640 \uC790\uACA9, \uAC74\uAC15\uCC98\uB7FC \uB098\uB97C \uCC44\uC6B0\uB294 \uC77C\uC774 \uC798 \uB418\uB294 \uD574\uC608\uC694. \uB2E4\uB9CC \uC548\uC73C\uB85C \uC6C0\uCE20\uB7EC\uB4E4\uAE30 \uC26C\uC6CC\uC694.",
      chance: "\uC790\uACA9\uC99D, \uAD50\uC721, \uAC74\uAC15\uAC80\uC9C4\uCC98\uB7FC \uB098\uD55C\uD14C \uD22C\uC790\uD558\uB294 \uC77C.",
      caution: "\uC900\uBE44\uB9CC \uD558\uB2E4 \uC2DC\uC791\uC744 \uBABB \uD558\uBA74 \uD574\uAC00 \uB05D\uB098\uC694."
    },
    \uD3B8\uC778: {
      head: "\uC0DD\uAC01\uC774 \uB9CE\uC544\uC9C0\uB294 \uD574",
      body: "\uB0A8\uB4E4\uC774 \uC548 \uBCF4\uB294 \uAC78 \uCC3E\uC544\uB0B4\uB294 \uD574\uC608\uC694. \uB300\uC2E0 \uC2E4\uD589\uC774 \uB2A6\uC73C\uBA74 \uD63C\uC790\uB9CC \uC544\uB294 \uC774\uC57C\uAE30\uB85C \uB05D\uB098\uC694.",
      chance: "\uC544\uC774\uB514\uC5B4\uB97C \uC791\uAC8C\uB77C\uB3C4 \uD558\uB098 \uC138\uC0C1\uC5D0 \uAEBC\uB0B4\uBCF4\uC138\uC694.",
      caution: "\uD63C\uC790 \uC815\uB9AC\uB9CC \uD558\uB2E4 \uB9C8\uAC10\uC744 \uB118\uAE30\uC9C0 \uC54A\uAC8C \uD558\uC138\uC694."
    }
  };
  var MONTH_FLOW = {
    \uC815\uAD00: {
      head: "\uC694\uCCAD\uC774 \uC798 \uBA39\uD788\uB294 \uB2EC",
      body: "\uACF5\uC2DD\uC801\uC778 \uBD80\uD0C1\uACFC \uBCF4\uACE0\uAC00 \uC798 \uD1B5\uD558\uB294 \uB2EC\uC774\uC5D0\uC694. \uC717\uC0AC\uB78C\uC5D0\uAC8C \uD560 \uB9D0\uC740 \uC774\uBC88 \uB2EC\uC5D0 \uAEBC\uB0B4\uB294 \uAC8C \uC88B\uC544\uC694.",
      chance: "\uBBF8\uB904\uB454 \uC5F0\uB77D\uACFC \uC81C\uC548, \uC9C0\uC6D0\uC744 \uC774\uBC88 \uB2EC \uC548\uC5D0.",
      caution: "\uADDC\uCE59\uC744 \uB300\uCDA9 \uB118\uAE30\uBA74 \uBC14\uB85C \uC9C0\uC801\uBC1B\uC544\uC694."
    },
    \uD3B8\uAD00: {
      head: "\uC77C\uC774 \uBAB0\uB9AC\uB294 \uB2EC",
      body: "\uD574\uC57C \uD560 \uC77C\uC774 \uD55C\uAEBC\uBC88\uC5D0 \uB4E4\uC5B4\uC624\uB294 \uB2EC\uC774\uC5D0\uC694. \uC6B0\uC120\uC21C\uC704\uB97C \uC548 \uC815\uD558\uBA74 \uBC24\uC0C8\uB3C4 \uB05D\uC774 \uC548 \uB0A8\uC544\uC694.",
      chance: "\uC81C\uC77C \uBB34\uAC70\uC6B4 \uC77C \uD558\uB098\uB97C \uC624\uC804\uC5D0 \uBD99\uC7A1\uC73C\uC138\uC694.",
      caution: "\uC9DC\uC99D\uC774 \uB9D0\uB85C \uB098\uAC00\uBA74 \uAD00\uACC4\uAC00 \uC0C1\uD574\uC694. \uB2F5\uC7A5\uC740 \uD55C \uBC15\uC790 \uB450\uACE0 \uD558\uC138\uC694."
    },
    \uC815\uC7AC: {
      head: "\uB3C8 \uAD00\uB9AC\uAC00 \uC798 \uB418\uB294 \uB2EC",
      body: "\uC218\uC785\uACFC \uC9C0\uCD9C\uC774 \uB208\uC5D0 \uBCF4\uC774\uB294 \uB2EC\uC774\uC5D0\uC694. \uACE0\uC815\uBE44\uB97C \uC815\uB9AC\uD558\uAE30 \uC88B\uC544\uC694.",
      chance: "\uAD6C\uB3C5\uACFC \uBCF4\uD5D8, \uD1B5\uC2E0\uBE44 \uC810\uAC80. \uC800\uCD95 \uC790\uB3D9\uC774\uCCB4 \uAC78\uAE30.",
      caution: "\uC791\uC740 \uC9C0\uCD9C\uC744 \uB300\uCDA9 \uB118\uAE30\uBA74 \uC6D4\uB9D0\uC5D0 \uBAA8\uC790\uB77C\uC694."
    },
    \uD3B8\uC7AC: {
      head: "\uC0AC\uB78C\uACFC \uB3C8\uC774 \uAC19\uC774 \uB3C4\uB294 \uB2EC",
      body: "\uBAA8\uC784\uACFC \uAC70\uB798\uAC00 \uB298\uACE0 \uC9C0\uCD9C\uB3C4 \uAC19\uC774 \uB298\uC5B4\uB098\uB294 \uB2EC\uC774\uC5D0\uC694.",
      chance: "\uC0AC\uB78C\uC744 \uD1B5\uD574 \uB4E4\uC5B4\uC624\uB294 \uC77C\uC740 \uBC18\uAC11\uAC8C \uBC1B\uC73C\uC138\uC694.",
      caution: "\uCE74\uB4DC\uAC12\uACFC \uBAA8\uC784\uBE44\uAC00 \uC0C8\uAE30 \uC26C\uC6CC\uC694. \uD55C\uB3C4 \uBA3C\uC800 \uC815\uD574\uB450\uC138\uC694."
    },
    \uC2DD\uC2E0: {
      head: "\uB9D0\uC774 \uC798 \uD480\uB9AC\uB294 \uB2EC",
      body: "\uD3B8\uD558\uAC8C \uB300\uD654\uAC00 \uC774\uC5B4\uC9C0\uACE0 \uBA39\uACE0 \uB178\uB294 \uC790\uB9AC\uAC00 \uC798 \uB9DE\uB294 \uB2EC\uC774\uC5D0\uC694.",
      chance: "\uBBF8\uB904\uB454 \uC57D\uC18D\uACFC \uC18C\uAC1C\uD305, \uBAA8\uC784\uC740 \uC774\uBC88 \uB2EC\uC774 \uC88B\uC544\uC694.",
      caution: "\uD3B8\uD55C \uB370 \uBE60\uC838 \uC77C\uC774 \uBC00\uB9AC\uC9C0 \uC54A\uAC8C \uD558\uC138\uC694."
    },
    \uC0C1\uAD00: {
      head: "\uB9D0\uC774 \uC138\uC9C0\uB294 \uB2EC",
      body: "\uD558\uACE0 \uC2F6\uC740 \uB9D0\uC774 \uB9CE\uC544\uC9C0\uACE0 \uC0C8\uB85C \uC2DC\uB3C4\uD558\uACE0 \uC2F6\uC5B4\uC9C0\uB294 \uB2EC\uC774\uC5D0\uC694.",
      chance: "\uB0B4 \uC758\uACAC\uC744 \uC815\uB9AC\uD574\uC11C \uB9D0\uD560 \uC790\uB9AC. \uC0C8 \uC544\uC774\uB514\uC5B4 \uD558\uB098 \uAEBC\uB0B4\uAE30.",
      caution: "\uC717\uC0AC\uB78C \uC55E\uC5D0\uC11C \uC989\uC11D\uC73C\uB85C \uBC18\uBC15\uD558\uC9C0 \uB9C8\uC138\uC694. \uBB38\uC7A5\uC73C\uB85C \uC815\uB9AC\uD574\uC11C \uB9D0\uD558\uC138\uC694."
    },
    \uBE44\uACAC: {
      head: "\uB3D9\uB8CC\uC640 \uBD99\uB294 \uB2EC",
      body: "\uAC19\uC774 \uD558\uB294 \uC77C\uC774 \uB298\uACE0 \uB0B4 \uC790\uB9AC\uB97C \uB098\uB204\uB294 \uB2EC\uC774\uC5D0\uC694.",
      chance: "\uC5ED\uD560\uC744 \uBA3C\uC800 \uC815\uD574\uB450\uACE0 \uC2DC\uC791\uD558\uBA74 \uD3B8\uD574\uC694.",
      caution: "\uB9D0 \uC548 \uD558\uACE0 \uC591\uBCF4\uD558\uBA74 \uC11C\uC6B4\uD568\uC774 \uC313\uC5EC\uC694."
    },
    \uAC81\uC7AC: {
      head: "\uACBD\uC7C1\uC774 \uBD99\uB294 \uB2EC",
      body: "\uBE44\uC2B7\uD55C \uC790\uB9AC\uC5D0\uC11C \uACA8\uB8E8\uB294 \uC77C\uC774 \uC0DD\uAE30\uB294 \uB2EC\uC774\uC5D0\uC694.",
      chance: "\uB0B4 \uC2E4\uB825\uC744 \uBCF4\uC5EC\uC8FC\uB294 \uC790\uB9AC\uC5D0\uC11C \uD798\uC744 \uC4F0\uC138\uC694.",
      caution: "\uBE4C\uB824\uC8FC\uACE0 \uBABB \uBC1B\uB294 \uB3C8\uC774 \uC0DD\uAE30\uAE30 \uC26C\uC6CC\uC694. \uB3C8\uAC70\uB798\uB294 \uC774\uBC88 \uB2EC \uB118\uAE30\uC138\uC694."
    },
    \uC815\uC778: {
      head: "\uC26C\uBA74\uC11C \uCC44\uC6B0\uB294 \uB2EC",
      body: "\uBC30\uC6B0\uACE0 \uC815\uB9AC\uD558\uAE30 \uC88B\uACE0, \uBAB8\uC744 \uCC59\uAE30\uAE30 \uC88B\uC740 \uB2EC\uC774\uC5D0\uC694.",
      chance: "\uACF5\uBD80\uC640 \uB3C5\uC11C, \uAC74\uAC15 \uCC59\uAE30\uAE30. \uBBF8\uB904\uB454 \uAC80\uC9C4.",
      caution: "\uC0DD\uAC01\uB9CC \uD558\uB2E4 \uD558\uB8E8\uAC00 \uAC00\uAE30 \uC26C\uC6CC\uC694. \uD558\uB098\uB9CC \uC815\uD574\uC11C \uD558\uC138\uC694."
    },
    \uD3B8\uC778: {
      head: "\uD63C\uC790 \uD30C\uACE0\uB4DC\uB294 \uB2EC",
      body: "\uC9D1\uC911\uC740 \uC798 \uB418\uB294\uB370 \uC0AC\uB78C \uB9CC\uB098\uAE30\uAC00 \uADC0\uCC2E\uC544\uC9C0\uB294 \uB2EC\uC774\uC5D0\uC694.",
      chance: "\uD63C\uC790 \uD558\uB294 \uC791\uC5C5\uACFC \uAE30\uD68D, \uC815\uB9AC\uC5D0 \uBAB0\uC544\uC11C \uC4F0\uC138\uC694.",
      caution: "\uC5F0\uB77D\uC744 \uBBF8\uB8E8\uBA74 \uAD00\uACC4\uAC00 \uC2DD\uC5B4\uC694. \uB2F5\uC7A5\uB9CC\uC774\uB77C\uB3C4 \uD558\uC138\uC694."
    }
  };
  var DAY_BRANCH_FLOW = {
    \uC721\uD569: { line: "\uC0AC\uB78C \uC778\uC5F0\uC774 \uC790\uC5F0\uC2A4\uB7FD\uAC8C \uBD99\uB294 \uC790\uB9AC\uC608\uC694. \uC57D\uC18D\uC774 \uBD80\uB4DC\uB7FD\uAC8C \uC774\uC5B4\uC838\uC694.", good: true },
    \uC0BC\uD569: { line: "\uC5EC\uB7EC \uC0AC\uB78C\uC774 \uD55C \uBC29\uD5A5\uC73C\uB85C \uBAA8\uC774\uB294 \uC790\uB9AC\uC608\uC694. \uAC19\uC774 \uD558\uB294 \uC77C\uC774 \uC798 \uAD74\uB7EC\uAC00\uC694.", good: true },
    \uBC18\uD569: { line: "\uB450 \uAE00\uC790\uAC00 \uAC19\uC740 \uBC29\uD5A5\uC744 \uBCF4\uB294 \uC790\uB9AC\uC608\uC694. \uD55C \uAD70\uB370\uB9CC \uB9DE\uCD94\uBA74 \uC190\uBC1C\uC774 \uC798 \uB9DE\uC544\uC694.", good: true },
    \uD569: { line: "\uAD00\uACC4\uAC00 \uBB36\uC774\uB294 \uC790\uB9AC\uB77C \uC57D\uC18D\uC774 \uC0DD\uAE30\uAE30 \uC26C\uC6CC\uC694.", good: true },
    \uCDA9: { line: "\uB0B4 \uC790\uB9AC\uAC00 \uD754\uB4E4\uB9AC\uB294 \uC790\uB9AC\uC608\uC694. \uC774\uC0AC\uC640 \uC774\uC9C1 \uAC19\uC740 \uBCC0\uD654\uAC00 \uC790\uC5F0\uC2A4\uB7EC\uC6CC\uC694.", good: false },
    \uD615: { line: "\uC608\uBBFC\uD574\uC9C0\uB294 \uC790\uB9AC\uC608\uC694. \uC0AC\uC18C\uD55C \uB9D0\uC5D0 \uD06C\uAC8C \uBC18\uC751\uD558\uAE30 \uC26C\uC6CC\uC694.", good: false },
    \uD30C: { line: "\uC740\uADFC\uD788 \uAC78\uB9AC\uB294 \uC790\uB9AC\uC608\uC694. \uC57D\uC18D\uC774 \uC5B4\uAE0B\uB098\uAE30 \uC26C\uC6CC\uC694.", good: false },
    \uD574: { line: "\uC18D\uC73C\uB85C \uC0C1\uD558\uB294 \uC790\uB9AC\uC608\uC694. \uB9D0 \uC548 \uD55C \uC11C\uC6B4\uD568\uC744 \uC624\uB798 \uB450\uC9C0 \uB9C8\uC138\uC694.", good: false },
    \uBB34\uAD00: { line: "\uB0B4 \uC790\uB9AC\uC640 \uBD80\uB52A\uD788\uC9C0 \uC54A\uB294 \uC790\uB9AC\uC608\uC694. \uD558\uB358 \uB300\uB85C \uAC00\uBA74 \uB3FC\uC694.", good: true }
  };
  var RELATION_PLAIN = {
    \uC721\uD569: "\uC11C\uB85C \uB2F9\uAE30\uB294 \uC790\uB9AC",
    \uC0BC\uD569: "\uD55C \uBC29\uD5A5\uC73C\uB85C \uBAA8\uC774\uB294 \uC790\uB9AC",
    \uBC18\uD569: "\uB450 \uAE00\uC790\uAC00 \uAC19\uC740 \uBC29\uD5A5\uC744 \uBCF4\uB294 \uC790\uB9AC",
    \uD569: "\uC11C\uB85C \uBB36\uC774\uB294 \uC790\uB9AC",
    \uCDA9: "\uC815\uBA74\uC73C\uB85C \uBD80\uB52A\uD788\uB294 \uC790\uB9AC",
    \uD615: "\uC11C\uB85C \uC608\uBBFC\uD574\uC9C0\uB294 \uC790\uB9AC",
    \uD30C: "\uC740\uADFC\uD788 \uAC78\uB9AC\uB294 \uC790\uB9AC",
    \uD574: "\uC18D\uC73C\uB85C \uC0C1\uD558\uB294 \uC790\uB9AC"
  };

  // src/content/tenGods.js
  var TEN_GOD_MEANING = {
    \uBE44\uACAC: {
      plain: "\uB098\uC640 \uC5B4\uAE68\uB97C \uB098\uB780\uD788 \uD558\uB294 \uD798",
      desc: "\uAC19\uC740 \uAE30\uC6B4\uC774 \uC606\uC5D0 \uC120 \uBAA8\uC591\uC774\uC5D0\uC694. \uB0B4 \uD798, \uB0B4 \uBAAB\uC744 \uB73B\uD558\uC8E0."
    },
    \uAC81\uC7AC: {
      plain: "\uD310\uC744 \uD0A4\uC6B0\uB294 \uC2B9\uBD80\uC0AC \uAE30\uC9C8",
      desc: "\uB0B4 \uAC83\uACFC \uB0A8\uC758 \uAC83 \uC0AC\uC774\uC5D0 \uC120\uC744 \uC798 \uC548 \uAE0B\uB294 \uAE30\uC6B4\uC774\uC5D0\uC694. \uD06C\uAC8C \uC4F0\uACE0 \uD06C\uAC8C \uC783\uB294 \uCABD\uC774\uACE0\uC694."
    },
    \uC2DD\uC2E0: {
      plain: "\uD3B8\uD558\uAC8C \uB9CC\uB4E4\uC5B4 \uB0B4\uB193\uB294 \uC7AC\uC8FC",
      desc: "\uD798 \uC548 \uB4E4\uC774\uACE0 \uB0B4 \uC548\uC5D0\uC11C \uB098\uC624\uB294 \uC7AC\uC8FC\uC608\uC694. \uC798 \uBA39\uACE0 \uC798 \uB9CC\uB4DC\uB294 \uCABD\uC758 \uD798\uC774\uC8E0."
    },
    \uC0C1\uAD00: {
      plain: "\uD1A1 \uC3D8\uB294 \uC7AC\uC8FC\uC640 \uB9D0\uC19C\uC528",
      desc: "\uAE30\uC874 \uD2C0\uC744 \uC0B4\uC9DD \uAC74\uB4DC\uB9AC\uBA74\uC11C \uB4DC\uB7EC\uB0B4\uB294 \uC7AC\uC8FC\uC608\uC694. \uB9D0\uACFC \uD45C\uD604\uC5D0\uC11C \uBA3C\uC800 \uB098\uC640\uC694."
    },
    \uD3B8\uC7AC: {
      plain: "\uD06C\uAC8C \uAD74\uB9AC\uB294 \uB3C8\uACFC \uC778\uB9E5 \uAC10\uAC01",
      desc: "\uD55C \uACF3\uC5D0 \uBB36\uC774\uC9C0 \uC54A\uACE0 \uB113\uAC8C \uB3C4\uB294 \uB3C8\uC774\uC5D0\uC694. \uC0AC\uB78C\uC744 \uD1B5\uD574 \uB4E4\uC5B4\uC624\uB294 \uCABD\uC774\uACE0\uC694."
    },
    \uC815\uC7AC: {
      plain: "\uC190\uC5D0 \uC950\uB294 \uB3C8\uACFC \uC131\uC2E4\uD568",
      desc: "\uC815\uD574\uC9C4 \uB9CC\uD07C \uAFB8\uC900\uD788 \uB4E4\uC5B4\uC624\uB294 \uB3C8\uC774\uC5D0\uC694. \uB0B4 \uC190\uC73C\uB85C \uC313\uB294 \uBAAB\uC774\uACE0\uC694."
    },
    \uD3B8\uAD00: {
      plain: "\uBC00\uC5B4\uBD99\uC774\uB294 \uCE74\uB9AC\uC2A4\uB9C8",
      desc: "\uAC15\uD558\uAC8C \uB204\uB974\uB294 \uD798\uC774\uC5D0\uC694. \uB098\uB97C \uBAB0\uC544\uBD99\uC5EC\uC11C \uC138\uC6B0\uB294 \uCABD\uC774\uACE0\uC694."
    },
    \uC815\uAD00: {
      plain: "\uD2C0 \uC548\uC5D0\uC11C \uC778\uC815\uBC1B\uB294 \uBAA8\uBC94\uC0DD \uAE30\uC9C8",
      desc: "\uB098\uB97C \uBC18\uB4EF\uD558\uAC8C \uC138\uC6B0\uB294 \uADDC\uCE59\uACFC \uC790\uB9AC\uC608\uC694. \uD3C9\uAC00\uBC1B\uB294 \uBAAB\uC774\uACE0\uC694."
    },
    \uD3B8\uC778: {
      plain: "\uB0A8\uB2E4\uB978 \uB208\uACFC \uC9C1\uAC10",
      desc: "\uB0A8\uACFC \uB2E4\uB978 \uBC29\uC2DD\uC73C\uB85C \uBC1B\uC544\uB4E4\uC774\uB294 \uBC30\uC6C0\uC774\uC5D0\uC694. \uD63C\uC790 \uD30C\uACE0\uB4DC\uB294 \uCABD\uC774\uACE0\uC694."
    },
    \uC815\uC778: {
      plain: "\uBC1B\uC544\uB4E4\uC774\uACE0 \uD488\uB294 \uBC30\uC6C0",
      desc: "\uB098\uB97C \uCC44\uC6CC\uC8FC\uB294 \uBC30\uC6C0\uACFC \uBCF4\uD638\uC608\uC694. \uB4A4\uC5D0\uC11C \uBC1B\uCCD0\uC8FC\uB294 \uC0AC\uB78C\uC774\uC8E0."
    }
  };
  var PILLAR_POSITION = {
    year: {
      label: "\uC5F0\uC8FC",
      stage: "\uCD08\uB144\uAE30 \xB7 \uC9D1\uC548 \xB7 \uBD80\uBAA8\uB2D8 \xB7 \uCCAB\uC778\uC0C1",
      field: "\uCD08\uB144\uACFC \uC717\uC0AC\uB78C",
      lead: "\uD0DC\uC5B4\uB098\uC11C \uC0AC\uD68C\uC5D0 \uB098\uC624\uAE30 \uC804\uAE4C\uC9C0\uC758 \uBC14\uD0D5\uC774\uC5D0\uC694. \uC9D1\uC548 \uBD84\uC704\uAE30\uC640 \uC5B4\uB978\uB4E4\uC774 \uB0A8\uAE34 \uAC83, \uCC98\uC74C \uB9CC\uB09C \uC0AC\uB78C\uC774 \uB098\uB97C \uBCF4\uACE0 \uB290\uB07C\uB294 \uC778\uC0C1\uC774 \uC5EC\uAE30 \uB2F4\uACA8\uC694."
    },
    month: {
      label: "\uC6D4\uC8FC",
      stage: "\uCCAD\uB144\uAE30 \xB7 \uC9C1\uC7A5 \xB7 \uC0AC\uD68C\uC0DD\uD65C",
      field: "\uC77C\uACFC \uC0AC\uD68C",
      lead: "\uC0AC\uD68C\uC5D0 \uB098\uC628 \uB4A4\uC758 \uC790\uB9AC\uC608\uC694. \uC5B4\uB5A4 \uC77C\uC5D0\uC11C \uD798\uC774 \uB098\uACE0, \uC9C1\uC7A5\uC5D0\uC11C \uB0B4\uAC00 \uBB34\uC2A8 \uC5ED\uD560\uC744 \uB9E1\uAC8C \uB418\uB294\uC9C0\uAC00 \uC5EC\uAE30\uC11C \uBCF4\uC5EC\uC694."
    },
    day: {
      label: "\uC77C\uC8FC",
      stage: "\uB098 \uBCF8\uC778 \xB7 \uBC30\uC6B0\uC790 \xB7 \uC18D\uB9C8\uC74C",
      field: "\uB098\uC640 \uAC00\uAE4C\uC6B4 \uC0AC\uB78C",
      lead: "\uAE30\uC900\uC774 \uB418\uB294 \uC790\uB9AC\uC608\uC694. \uC704 \uAE00\uC790\uB294 \uB098 \uC790\uC2E0\uC774\uACE0, \uC544\uB798 \uAE00\uC790\uB294 \uB098\uC640 \uAC00\uC7A5 \uAC00\uAE4C\uC774 \uBD99\uB294 \uC0AC\uB78C\uACFC \uB0B4 \uC18D\uB9C8\uC74C\uC744 \uB9D0\uD574\uC694."
    },
    hour: {
      label: "\uC2DC\uC8FC",
      stage: "\uB9D0\uB144\uAE30 \xB7 \uC790\uB140 \xB7 \uC544\uBB34\uB3C4 \uBAA8\uB97C \uB54C\uC758 \uACB0\uC2E4",
      field: "\uB9D0\uB144\uACFC \uACB0\uC2E4",
      lead: "\uD63C\uC790 \uC788\uC744 \uB54C, \uADF8\uB9AC\uACE0 \uB0B4\uAC00 \uB9CC\uB4E0 \uAC83\uC5D0\uC11C \uB4DC\uB7EC\uB098\uB294 \uC790\uB9AC\uC608\uC694. \uC0AC\uB78C\uB4E4\uC774 \uBAA8\uB974\uB294 \uB0B4 \uC9C4\uC9DC \uBAA8\uC2B5\uC774 \uC5EC\uAE30 \uC788\uC5B4\uC694."
    }
  };
  var TEN_GOD_AT = {
    year: {
      \uBE44\uACAC: "\uC5B4\uB9B4 \uB54C\uBD80\uD130 \uB0B4 \uC8FC\uC7A5\uC774 \uB610\uB837\uD588\uB358 \uC0AC\uB78C\uC774\uC5D0\uC694. \uC9D1\uC548\uC5D0 \uB098\uCC98\uB7FC \uACE0\uC9D1 \uC13C \uC5B4\uB978\uC774 \uC788\uC5B4\uC11C \uADF8\uAC78 \uBCF4\uBA70 \uC790\uB780 \uACBD\uC6B0\uAC00 \uB9CE\uACE0\uC694. \uCC98\uC74C \uBCF4\uB294 \uC0AC\uB78C\uC5D0\uAC8C\uB3C4 \uD63C\uC790 \uC798 \uD574\uB0BC \uAC83 \uAC19\uC740 \uC778\uC0C1\uC744 \uC918\uC694.",
      \uAC81\uC7AC: "\uC9D1\uC548\uC774 \uB109\uB109\uD558\uC9C0 \uC54A\uC544\uB3C4 \uD1B5 \uD06C\uAC8C \uC4F0\uB294 \uC5B4\uB978 \uBC11\uC5D0\uC11C \uC790\uB780 \uACBD\uC6B0\uAC00 \uB9CE\uC544\uC694. \uC5B4\uB9B4 \uB54C\uBD80\uD130 \uB0A8\uC5D0\uAC8C \uBA3C\uC800 \uBCA0\uD480\uC5B4\uC11C \uC778\uC0C1\uC740 \uC88B\uC740\uB370, \uC815\uC791 \uB0B4 \uBAAB\uC740 \uB098\uC911\uC5D0 \uCC59\uAE30\uB294 \uC2B5\uAD00\uC774 \uBD99\uC5B4\uC694.",
      \uC2DD\uC2E0: "\uC5B4\uB9B4 \uB54C \uC88B\uC544\uD55C \uAC78 \uC624\uB798 \uBD99\uC7A1\uACE0 \uC788\uB358 \uC0AC\uB78C\uC774\uC5D0\uC694. \uC9D1\uC548\uC5D0\uC11C \uBA39\uACE0 \uB9CC\uB4DC\uB294 \uBD84\uC704\uAE30\uB97C \uBCF4\uACE0 \uC790\uB77C\uC11C \uC190\uC73C\uB85C \uD558\uB294 \uC77C\uC774 \uB0AF\uC124\uC9C0 \uC54A\uC8E0. \uCCAB\uC778\uC0C1\uC740 \uC21C\uD558\uACE0 \uD3B8\uC548\uD55C \uCABD\uC73C\uB85C \uB0A8\uC544\uC694.",
      \uC0C1\uAD00: "\uC5B4\uB9B4 \uB54C \uB9D0\uC774 \uB108\uBB34 \uACE7\uC544\uC11C \uC5B4\uB978\uB4E4\uC774 \uB2F9\uD669\uD55C \uC801\uC774 \uC788\uB294 \uC0AC\uB78C\uC774\uC5D0\uC694. \uB208\uC5D0 \uB744\uB294 \uC7AC\uC8FC\uAC00 \uC788\uC5B4\uC11C \uCC98\uC74C \uB9CC\uB09C \uC0AC\uB78C\uB3C4 \uC138 \uBCF4\uC774\uB294\uB370 \uC7AC\uBC0C\uB2E4\uB294 \uC778\uC0C1\uC744 \uBC1B\uC8E0. \uB300\uC2E0 \uC138\uAC8C \uB098\uAC00\uBA74 \uC5B4\uB978\uB4E4 \uC0AC\uC774\uC5D0\uC11C \uBBF8\uC6B4 \uC18C\uB9AC\uB97C \uB4E3\uAE30 \uC26C\uC6CC\uC694.",
      \uD3B8\uC7AC: "\uC9D1\uC548\uC5D0 \uB3C8\uC744 \uD06C\uAC8C \uAD74\uB9B0 \uC5B4\uB978\uC774 \uC788\uAC70\uB098, \uC5B4\uB9B4 \uB54C \uC774\uC0AC\uC640 \uC5EC\uD589\uC774 \uC7A6\uC558\uB358 \uCABD\uC774\uC5D0\uC694. \uCCAB\uC778\uC0C1\uC774 \uC2DC\uC6D0\uD558\uACE0 \uD1B5\uC774 \uCEE4 \uBCF4\uC5EC\uC11C \uB0AF\uC120 \uC0AC\uB78C\uB3C4 \uBD80\uB2F4 \uC5C6\uC774 \uB2E4\uAC00\uC640\uC694.",
      \uC815\uC7AC: "\uC5B4\uB9B4 \uB54C\uBD80\uD130 \uACC4\uD68D\uD45C\uB97C \uC9C0\uD0A4\uB294 \uC0AC\uB78C\uC774\uC5C8\uC5B4\uC694. \uC9D1\uC548\uC774 \uC548\uC815\uC801\uC774\uC5C8\uACE0, \uC5B4\uB978\uB4E4\uC774 \uC800 \uC560\uB294 \uC57C\uBB34\uC9C0\uB2E4\uACE0 \uB9D0\uD588\uB358 \uC790\uB9AC\uC8E0. \uCCAB\uC778\uC0C1\uC774 \uBC18\uB4EF\uD574\uC11C \uC0AC\uB78C\uC774 \uBA3C\uC800 \uBBFF\uACE0 \uB9E1\uACA8\uC694.",
      \uD3B8\uAD00: "\uADDC\uCE59\uC774 \uC13C \uC9D1\uC5D0\uC11C \uC790\uB790\uAC70\uB098, \uBAB8\uC73C\uB85C \uBD80\uB52A\uD788\uB294 \uC77C\uC744 \uC77C\uCC0D \uACAA\uC740 \uC0AC\uB78C\uC774\uC5D0\uC694. \uCCAB\uC778\uC0C1\uC774 \uAC15\uD574\uC11C \uC27D\uAC8C \uBB3C\uB7EC\uC11C\uC9C0 \uC54A\uC744 \uAC83\uCC98\uB7FC \uBCF4\uC774\uC8E0. \uB300\uC2E0 \uAE34\uC7A5\uD55C \uD2F0\uAC00 \uB098\uC11C \uC5B4\uB978\uB4E4\uC774 \uBA3C\uC800 \uB2E4\uAC00\uC624\uAE30 \uC5B4\uB824\uC6CC\uD574\uC694.",
      \uC815\uAD00: "\uC5B4\uB978\uB4E4\uC774 \uAE30\uB300\uD558\uB294 \uBAA8\uBC94\uC0DD \uC790\uB9AC\uC608\uC694. \uC9D1\uC548 \uBD84\uC704\uAE30\uAC00 \uBC18\uB4EF\uD574\uC11C \uC5B4\uB978\uB4E4\uC774 \uB298 \uADF8 \uC9D1 \uC544\uC774\uB294 \uBC18\uB4EF\uD558\uB2E4\uACE0 \uB9D0\uD588\uC8E0. \uB300\uC2E0 \uC5B4\uB9B4 \uB54C\uBD80\uD130 \uB0A8\uC758 \uAE30\uC900\uC5D0 \uB098\uB97C \uB9DE\uCD94\uB294 \uC2B5\uAD00\uC774 \uC0DD\uAE30\uAE30 \uC26C\uC6CC\uC694.",
      \uD3B8\uC778: "\uC5B4\uB9B4 \uB54C \uD63C\uC790 \uB178\uB294 \uC2DC\uAC04\uC774 \uB9CE\uC558\uB358 \uC0AC\uB78C\uC774\uC5D0\uC694. \uB0A8\uB4E4\uC774 \uC548 \uBCF4\uB294 \uAC78 \uC624\uB798 \uB4E4\uC5EC\uB2E4\uBCF4\uB294 \uC2B5\uAD00\uC774 \uADF8\uB54C \uC0DD\uACBC\uC8E0. \uCCAB\uC778\uC0C1\uC740 \uCC28\uBD84\uD55C\uB370 \uC5B4\uB518\uAC00 \uB0A8\uB2E4\uB978 \uB290\uB08C\uC744 \uC918\uC694.",
      \uC815\uC778: "\uBC1B\uCCD0\uC8FC\uB294 \uC5B4\uB978\uC774 \uC788\uB294 \uC790\uB9AC\uC608\uC694. \uBD80\uBAA8\uB098 \uC870\uBD80\uBAA8\uC758 \uB3C4\uC6C0\uC744 \uBC1B\uACE0 \uC790\uB780 \uACBD\uC6B0\uAC00 \uB9CE\uACE0, \uCC98\uC74C \uB9CC\uB09C \uC0AC\uB78C\uB3C4 \uB098\uB97C \uCC59\uACA8\uC918\uC57C \uD560 \uC0AC\uB78C\uCC98\uB7FC \uB290\uB07C\uC8E0. \uB300\uC2E0 \uBC1B\uB294 \uB370 \uC775\uC219\uD574\uC9C0\uBA74 \uC2A4\uC2A4\uB85C \uB098\uC11C\uAE30\uAC00 \uB2A6\uC5B4\uC838\uC694."
    },
    month: {
      \uBE44\uACAC: "\uC77C\uC740 \uB0B4\uAC00 \uC815\uD55C \uBC29\uC2DD\uC73C\uB85C \uD560 \uB54C \uC81C\uC77C \uC798 \uD480\uB824\uC694. \uB204\uAC00 \uC2DC\uCF1C\uC11C \uD558\uB294 \uC77C\uC5D0\uB294 \uD798\uC774 \uB35C \uBD99\uC8E0. \uB2E4\uB9CC \uB3D9\uB8CC\uC640 \uD798\uC774 \uBE44\uC2B7\uD558\uBA74 \uC740\uADFC\uD788 \uACAC\uC81C\uAC00 \uC0DD\uAE30\uB2C8, \uB0B4 \uACF5\uC740 \uB9D0\uACFC \uAE30\uB85D\uC73C\uB85C \uB0A8\uAE30\uC138\uC694.",
      \uAC81\uC7AC: "\uD310\uC774 \uD074\uC218\uB85D \uD798\uC774 \uB098\uB294 \uC9C1\uC7A5 \uC0DD\uD65C\uC774\uC5D0\uC694. \uC601\uC5C5\uC774\uB098 \uACBD\uC7C1, \uB3D9\uC5C5\uCC98\uB7FC \uC0AC\uB78C\uACFC \uBD80\uB52A\uD788\uB294 \uC790\uB9AC\uC5D0\uC11C \uC874\uC7AC\uAC10\uC774 \uCEE4\uC838\uC694. \uB2E4\uB9CC \uC2DC\uC791 \uC804\uC5D0 \uBAAB\uC744 \uC815\uD574\uB450\uC9C0 \uC54A\uC73C\uBA74 \uC190\uD574\uAC00 \uB0B4 \uCABD\uC73C\uB85C \uB3CC\uC544\uC640\uC694.",
      \uC2DD\uC2E0: "\uC88B\uC544\uD558\uB294 \uAC78 \uC77C\uB85C \uBC14\uAFB8\uB294 \uC790\uB9AC\uC608\uC694. \uB9CC\uB4E4\uACE0 \uC313\uB294 \uC77C\uC5D0\uC11C \uC131\uACFC\uAC00 \uB0A8\uACE0, \uC0AC\uB78C\uC5D0\uAC8C \uBA39\uC774\uACE0 \uBCF4\uC5EC\uC8FC\uB294 \uC77C\uC774 \uC798 \uBD99\uC5B4\uC694. \uD3B8\uD55C \uCABD\uB9CC \uACE0\uB974\uBA74 \uD310\uC774 \uC548 \uCEE4\uC9C0\uB2C8 \uD55C \uBC88\uC740 \uD06C\uAC8C \uB0B4\uB193\uC544\uC57C \uD574\uC694.",
      \uC0C1\uAD00: "\uC9C1\uC7A5\uC5D0\uC11C \uBB38\uC81C\uB97C \uBA3C\uC800 \uCC3E\uC544\uB0B4\uB294 \uC0AC\uB78C\uC774\uC5D0\uC694. \uB0A8\uC774 \uBABB \uBCF8 \uAC78 \uC9DA\uC5B4\uC11C \uB9D0\uD560 \uB54C \uD3C9\uAC00\uAC00 \uBD99\uC5B4\uC694. \uB2E4\uB9CC \uB9DE\uB294 \uB9D0\uB3C4 \uC138\uAC8C \uD558\uBA74 \uC0AC\uB78C\uC774 \uC0C1\uD558\uB2C8, \uACB0\uB860\uB9CC \uB9D0\uD558\uACE0 \uC774\uC720\uB294 \uBB3B\uB294 \uCABD\uC774 \uC624\uB798 \uAC00\uC694.",
      \uD3B8\uC7AC: "\uB3C8\uC774 \uC0AC\uB78C\uC744 \uB530\uB77C\uC624\uB294 \uC790\uB9AC\uC608\uC694. \uD55C\uC790\uB9AC\uC5D0 \uC549\uC544 \uC788\uB294 \uC77C\uBCF4\uB2E4 \uC5EC\uAE30\uC800\uAE30 \uB2E4\uB2C8\uBA70 \uD310\uC744 \uBCF4\uB294 \uC77C\uC774 \uC798 \uB9DE\uC544\uC694. \uB4E4\uC5B4\uC624\uB294 \uB9CC\uD07C \uC0C8\uB294 \uB3C8\uB3C4 \uCEE4\uC11C \uD1B5\uC7A5\uC744 \uB098\uB220\uB450\uBA74 \uD6E8\uC52C \uB0A8\uC544\uC694.",
      \uC815\uC7AC: "\uC815\uD574\uC9C4 \uB9CC\uD07C \uAFB8\uC900\uD788 \uBC84\uB294 \uC77C\uC774 \uB9DE\uB294 \uC790\uB9AC\uC608\uC694. \uC6D4\uAE09\uACFC \uACC4\uC57D, \uAD00\uB9AC\uCC98\uB7FC \uAE30\uC900\uC774 \uC788\uB294 \uC77C\uC5D0\uC11C \uC624\uB798 \uAC00\uC694. \uD070 \uAE30\uD68C\uAC00 \uC640\uB3C4 \uC548\uC804\uD55C \uCABD\uB9CC \uACE0\uB974\uAE30 \uC26C\uC6B0\uB2C8 \uD55C \uBC88\uC740 \uACC4\uC0B0\uD574\uC11C \uD06C\uAC8C \uC7A1\uC544\uBCF4\uC138\uC694.",
      \uD3B8\uAD00: "\uC555\uBC15\uC774 \uD070 \uC790\uB9AC\uC5D0\uC11C \uC624\uD788\uB824 \uD798\uC774 \uB098\uB294 \uD3B8\uC774\uC5D0\uC694. \uC5B4\uB824\uC6B4 \uC77C\uACFC \uB9C8\uAC10, \uCC45\uC784\uC774 \uAC78\uB9B0 \uC790\uB9AC\uC5D0\uC11C \uD3C9\uAC00\uAC00 \uBD99\uC5B4\uC694. \uC2A4\uC2A4\uB85C\uB97C \uB108\uBB34 \uBAB0\uC544\uBD99\uC5EC\uC11C \uC26C\uB294 \uB54C\uB97C \uB193\uCE58\uAE30 \uC26C\uC6B0\uB2C8 \uC77C\uBD80\uB7EC \uBE44\uC6B0\uB294 \uB0A0\uC774 \uD544\uC694\uD574\uC694.",
      \uC815\uAD00: "\uADDC\uCE59\uACFC \uD3C9\uAC00\uAC00 \uC788\uB294 \uC870\uC9C1\uC5D0\uC11C \uC778\uC815\uBC1B\uB294 \uC790\uB9AC\uC608\uC694. \uC9C1\uD568\uACFC \uCC45\uC784, \uC808\uCC28\uAC00 \uC788\uB294 \uC790\uB9AC\uC5D0\uC11C \uC2E0\uB8B0\uB97C \uC5BB\uC8E0. \uB0A8\uC758 \uAE30\uC900\uC5D0 \uB9DE\uCD94\uB2E4 \uC9C0\uCE58\uAE30 \uC26C\uC6B0\uB2C8 \uB0B4\uAC00 \uC911\uC694\uD558\uAC8C \uC5EC\uAE30\uB294 \uAE30\uC900\uC744 \uB530\uB85C \uC801\uC5B4\uB450\uC138\uC694.",
      \uD3B8\uC778: "\uB0A8\uACFC \uB2E4\uB978 \uBC29\uC2DD\uC73C\uB85C \uC77C\uC744 \uD478\uB294 \uC790\uB9AC\uC608\uC694. \uBD84\uC11D\uACFC \uAE30\uD68D, \uC5F0\uAD6C\uCC98\uB7FC \uD63C\uC790 \uD30C\uACE0\uB4DC\uB294 \uC77C\uC5D0\uC11C \uAC15\uD574\uC694. \uD63C\uC790 \uACB0\uB860\uC744 \uB0B4\uACE0 \uB9D0\uC744 \uC548 \uD558\uBA74 \uB3D9\uB8CC\uAC00 \uBABB \uB530\uB77C\uC624\uB2C8 \uC911\uAC04\uC5D0 \uD55C \uBC88\uC740 \uACF5\uC720\uD558\uC138\uC694.",
      \uC815\uC778: "\uBC30\uC6B0\uACE0 \uB3C4\uC6C0\uBC1B\uB294 \uC77C\uC5D0\uC11C \uC131\uACFC\uAC00 \uB0A8\uC544\uC694. \uB204\uAC00 \uAC00\uB974\uCCD0\uC8FC\uACE0 \uB4A4\uC5D0\uC11C \uBC00\uC5B4\uC8FC\uBA74 \uBE60\uB974\uAC8C \uCEE4\uC694. \uBC30\uC6B4 \uB370\uC11C \uBA48\uCD94\uBA74 \uB0B4 \uAC83\uC774 \uC548 \uB418\uB2C8, \uBC30\uC6B4 \uAC78 \uBC14\uB85C \uD55C \uBC88 \uC368\uBA39\uC5B4\uC57C \uD574\uC694."
    },
    day: {
      \uBE44\uACAC: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C\uB3C4 \uB0B4 \uC790\uB9AC\uB97C \uC9C0\uD0A4\uB294 \uD3B8\uC774\uC5D0\uC694. \uBD99\uC5B4 \uC788\uB294 \uAC83\uBCF4\uB2E4 \uAC01\uC790 \uC790\uB9AC\uB97C \uC778\uC815\uD560 \uB54C \uD3B8\uD558\uC8E0. \uC18D\uC73C\uB85C\uB294 \uB0B4 \uBAAB\uC744 \uC138\uACE0 \uC788\uC73C\uBA74\uC11C \uB9D0\uC744 \uC548 \uD574\uC11C \uC11C\uC6B4\uD568\uC774 \uC313\uC774\uAE30 \uC26C\uC6CC\uC694.",
      \uAC81\uC7AC: "\uC88B\uC544\uD558\uB294 \uC0AC\uB78C\uC5D0\uAC8C \uC544\uB08C\uC5C6\uC774 \uC368\uC694. \uC2DC\uAC04\uB3C4 \uB3C8\uB3C4 \uBA3C\uC800 \uB0B4\uB193\uC8E0. \uB0B4 \uAC83\uC744 \uACC4\uC18D \uB0B4\uC8FC\uB2E4 \uBCF4\uBA74 \uC815\uC791 \uB0B4 \uC790\uB9AC\uAC00 \uBE44\uC5B4 \uBC84\uB9AC\uB2C8, \uB098\uB97C \uC704\uD55C \uBAAB\uC744 \uB530\uB85C \uB0A8\uACA8\uB450\uC138\uC694.",
      \uC2DD\uC2E0: "\uACC1\uC5D0 \uC788\uB294 \uC0AC\uB78C\uC744 \uD3B8\uD558\uAC8C \uB9CC\uB4DC\uB294 \uC0AC\uB78C\uC774\uC5D0\uC694. \uB9D0\uC218\uB294 \uC801\uC5B4\uB3C4 \uD568\uAED8 \uC788\uC73C\uBA74 \uAE34\uC7A5\uC774 \uD480\uB9AC\uC8E0. \uC798 \uBA39\uC774\uACE0 \uCC59\uAE30\uB294 \uAC8C \uB0B4 \uBC29\uC2DD\uC758 \uC560\uC815\uC774\uB77C, \uADF8\uAC78 \uC54C\uC544\uBD10 \uC8FC\uB294 \uC0AC\uB78C\uC774 \uB9DE\uC544\uC694.",
      \uC0C1\uAD00: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C \uC194\uC9C1\uD55C \uD3B8\uC774\uC5D0\uC694. \uC88B\uC740 \uB9D0\uB3C4 \uC11C\uC6B4\uD55C \uB9D0\uB3C4 \uADF8\uB300\uB85C \uD558\uB294 \uCABD\uC774\uB77C, \uB0B4 \uB9D0\uC744 \uBC84\uD2F8 \uC218 \uC788\uB294 \uC0AC\uB78C\uC774 \uB9DE\uC8E0. \uB9D0\uD558\uACE0 \uB098\uC11C \uD55C \uBC88 \uB354 \uCC59\uACA8\uC8FC\uBA74 \uD6E8\uC52C \uD3B8\uD574\uC838\uC694.",
      \uD3B8\uC7AC: "\uD568\uAED8 \uC788\uB294 \uC0AC\uB78C\uC774 \uD3B8\uD558\uAC8C \uC4F0\uB3C4\uB85D \uBA3C\uC800 \uB0B4\uB193\uB294 \uD3B8\uC774\uC5D0\uC694. \uADF8\uB798\uC11C \uC0AC\uB78C\uC774 \uB04A\uAE30\uC9C0 \uC54A\uC8E0. \uB2E4\uB9CC \uB9C8\uC74C\uC744 \uC148\uC73C\uB85C\uB9CC \uBCF4\uC774\uBA74 \uC815\uC774 \uC548 \uB0A8\uC73C\uB2C8, \uB9D0\uB85C \uD55C \uBC88 \uAEBC\uB0B4\uC138\uC694.",
      \uC815\uC7AC: "\uB9D0\uBCF4\uB2E4 \uD589\uB3D9\uC73C\uB85C \uCC59\uAE30\uB294 \uCABD\uC774\uC5D0\uC694. \uD55C\uBC88 \uC815\uD55C \uAD00\uACC4\uB294 \uC624\uB798 \uAC00\uC694. \uD45C\uD604\uC774 \uC801\uC5B4\uC11C \uC0C1\uB300\uAC00 \uC11C\uC6B4\uD574\uD560 \uC218 \uC788\uC73C\uB2C8 \uB9C8\uC74C\uC740 \uD55C \uBC88\uC529 \uB9D0\uB85C \uAEBC\uB0B4\uC57C \uD574\uC694.",
      \uD3B8\uAD00: "\uB9C8\uC74C\uC744 \uC5F4\uAE30\uAE4C\uC9C0 \uC2DC\uAC04\uC774 \uAC78\uB9AC\uC9C0\uB9CC \uD55C\uBC88 \uC5F4\uBA74 \uB05D\uAE4C\uC9C0 \uAC00\uC694. \uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C\uB3C4 \uAE34\uC7A5\uC744 \uB2A6\uCD94\uAE30 \uC5B4\uB824\uC6CC\uC11C, \uACE0\uB9D9\uB2E4\uB294 \uD55C\uB9C8\uB514\uAC00 \uC0DD\uAC01\uBCF4\uB2E4 \uD06C\uAC8C \uB0A8\uC544\uC694.",
      \uC815\uAD00: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C \uC608\uC758\uB97C \uC9C0\uD0A4\uB294 \uD3B8\uC774\uC5D0\uC694. \uD568\uBD80\uB85C \uB9D0\uD558\uC9C0 \uC54A\uC544\uC11C \uBBFF\uC74C\uC774 \uAC00\uC8E0. \uADF8 \uC120\uC774 \uB108\uBB34 \uB192\uC73C\uBA74 \uC0C1\uB300\uAC00 \uBCBD\uC73C\uB85C \uB290\uB07C\uB2C8, \uAC00\uB054\uC740 \uBA3C\uC800 \uB2E4\uAC00\uAC00\uC138\uC694.",
      \uD3B8\uC778: "\uC18D\uC744 \uB2E4 \uBCF4\uC774\uC9C0 \uC54A\uB294 \uD3B8\uC774\uC5D0\uC694. \uD63C\uC790 \uC788\uB294 \uC2DC\uAC04\uC774 \uD544\uC694\uD558\uACE0, \uADF8\uAC78 \uC774\uD574\uD574 \uC8FC\uB294 \uC0AC\uB78C\uC774 \uB9DE\uC8E0. \uC124\uBA85\uC744 \uC544\uB07C\uBA74 \uC0C1\uB300\uB294 \uB098\uB97C \uBAA8\uB978\uB2E4\uACE0 \uB290\uB07C\uB2C8 \uC870\uAE08\uC529 \uC5F4\uC5B4 \uBCF4\uC138\uC694.",
      \uC815\uC778: "\uC0C1\uB300\uAC00 \uD798\uB4E4\uBA74 \uBA3C\uC800 \uCC59\uAE30\uB294 \uC0AC\uB78C\uC774\uC5D0\uC694. \uADF8\uAC8C \uC790\uC5F0\uC2A4\uB7FD\uC8E0. \uB2E4\uB9CC \uB2E4 \uBC1B\uC544\uC8FC\uB2E4 \uC9C0\uCE58\uAE30 \uC26C\uC6B0\uB2C8, \uC548 \uBC1B\uB294 \uC5F0\uC2B5\uB3C4 \uD544\uC694\uD574\uC694."
    },
    hour: {
      \uBE44\uACAC: "\uD63C\uC790 \uC788\uC744 \uB54C \uC81C\uC77C \uD3B8\uD55C \uC0AC\uB78C\uC774\uC5D0\uC694. \uB0A8\uC774 \uBD10\uC8FC\uC9C0 \uC54A\uC544\uB3C4 \uB0B4 \uAE30\uC900\uB300\uB85C \uB05D\uAE4C\uC9C0 \uD574\uB450\uB294 \uD798\uC774 \uC788\uC5B4\uC694. \uB05D\uAE4C\uC9C0 \uD63C\uC790 \uD558\uB824\uB2E4 \uAC19\uC774 \uD560 \uC0AC\uB78C\uC744 \uB193\uCE58\uC9C0 \uC54A\uAC8C\uB9CC \uD558\uC138\uC694.",
      \uAC81\uC7AC: "\uB9D0\uD558\uC9C0 \uC54A\uACE0 \uC870\uC6A9\uD788 \uC900\uBE44\uD588\uB2E4\uAC00 \uD06C\uAC8C \uD55C\uBC88 \uBC8C\uC774\uB294 \uCABD\uC774\uC5D0\uC694. \uD310\uC744 \uD0A4\uC6B0\uB294 \uC7AC\uC8FC\uAC00 \uC788\uC8E0. \uC695\uC2EC\uC774 \uC55E\uC11C\uBA74 \uB9C8\uC9C0\uB9C9 \uC815\uB9AC\uAC00 \uC57D\uD574\uC9C0\uB2C8 \uB05D\uB9FA\uB294 \uC0AC\uB78C\uC744 \uACC1\uC5D0 \uB450\uC138\uC694.",
      \uC2DD\uC2E0: "\uD63C\uC790 \uC870\uC6A9\uD788 \uBB54\uAC00\uB97C \uACC4\uC18D \uB9CC\uB4E4\uC5B4\uC694. \uCDE8\uBBF8\uB85C \uC2DC\uC791\uD55C \uAC8C \uC624\uB798 \uC313\uC5EC \uACB0\uC2E4\uB85C \uB0A8\uB294 \uC790\uB9AC\uC8E0. \uB9CC\uB4E4\uAE30\uB9CC \uD558\uACE0 \uB0B4\uB193\uC9C0 \uC54A\uC73C\uBA74 \uC544\uBB34\uB3C4 \uBAA8\uB974\uB2C8 \uBCF4\uC5EC\uC8FC\uB294 \uC790\uB9AC\uB97C \uB9CC\uB4E4\uC5B4\uB450\uC138\uC694.",
      \uC0C1\uAD00: "\uD63C\uC790 \uC788\uC744 \uB54C \uBA38\uB9BF\uC18D\uC774 \uC81C\uC77C \uBC14\uBE60\uC694. \uB0A8\uC774 \uC548 \uBCF4\uB294 \uAC01\uB3C4\uB85C \uC0DD\uAC01\uD558\uB2E4\uAC00 \uB4A4\uB2A6\uAC8C \uACB0\uACFC\uB85C \uB098\uC640\uC694. \uC0DD\uAC01\uC774 \uB9D0\uB85C\uB9CC \uB3CC\uB2E4 \uB05D\uB098\uC9C0 \uC54A\uAC8C \uD558\uB098\uB97C \uACE8\uB77C \uC801\uC5B4\uB450\uC138\uC694.",
      \uD3B8\uC7AC: "\uAC00\uB9CC\uD788 \uC788\uB294 \uAC83\uBCF4\uB2E4 \uBB54\uAC00 \uAD74\uB9AC\uACE0 \uC788\uC744 \uB54C \uC0B4\uC544 \uC788\uC5B4\uC694. \uC0AC\uB78C\uC744 \uD1B5\uD574 \uC77C\uC774 \uB4E4\uC5B4\uC624\uB294 \uC790\uB9AC\uC8E0. \uB9C8\uC9C0\uB9C9\uAE4C\uC9C0 \uC815\uB9AC\uD574 \uC904 \uC0AC\uB78C\uC744 \uB0A8\uACA8\uB450\uBA74 \uD6E8\uC52C \uD3B8\uD574\uC694.",
      \uC815\uC7AC: "\uC870\uC6A9\uD788 \uBAA8\uC544\uC11C \uB0A8\uAE30\uB294 \uC0AC\uB78C\uC774\uC5D0\uC694. \uD544\uC694\uD55C \uB54C \uAEBC\uB0B4 \uC4F0\uB294 \uC790\uB9AC\uC8E0. \uBAA8\uC73C\uAE30\uB9CC \uD558\uACE0 \uC4F0\uC9C0 \uC54A\uC73C\uBA74 \uC7AC\uBBF8\uAC00 \uC5C6\uC73C\uB2C8, \uBC88 \uB9CC\uD07C \uB098\uB97C \uC704\uD574 \uC4F0\uB294 \uC5F0\uC2B5\uC774 \uD544\uC694\uD574\uC694.",
      \uD3B8\uAD00: "\uC544\uBB34\uB3C4 \uC548 \uBCFC \uB54C\uB3C4 \uC2A4\uC2A4\uB85C\uB97C \uC81C\uC77C \uC2EC\uD558\uAC8C \uCC44\uCC0D\uC9C8\uD574\uC694. \uADF8\uB798\uC11C \uACB0\uACFC\uB294 \uB0A8\uC9C0\uB9CC \uB9C8\uC74C\uC740 \uC790\uC8FC \uC9C0\uCCD0\uC694. \uC798\uD55C \uAC78 \uC2A4\uC2A4\uB85C \uC778\uC815\uD574 \uC8FC\uBA74 \uC624\uB798 \uAC08 \uC218 \uC788\uC5B4\uC694.",
      \uC815\uAD00: "\uC544\uBB34\uB3C4 \uC548 \uBCFC \uB54C\uB3C4 \uC120\uC744 \uC9C0\uCF1C\uC694. \uD63C\uC790 \uC788\uC744 \uB54C\uC758 \uD0DC\uB3C4\uAC00 \uACB0\uAD6D \uB0B4 \uACB0\uACFC\uB97C \uB9CC\uB4E4\uC5B4\uC694. \uBCF4\uC774\uC9C0 \uC54A\uB294\uB2E4\uACE0 \uB300\uCDA9 \uD558\uBA74 \uADF8\uAC8C \uC624\uB798 \uB0A8\uC73C\uB2C8 \uD63C\uC790 \uD558\uB294 \uC77C\uC744 \uC81C\uC77C \uC870\uC2EC\uD558\uC138\uC694.",
      \uD3B8\uC778: "\uD63C\uC790 \uC624\uB798 \uD30C\uACE0\uB4E4\uC5B4 \uB0A8\uB2E4\uB978 \uACB0\uB860\uC5D0 \uB2FF\uC544\uC694. \uB2A6\uAC8C \uC2DC\uC791\uD574\uB3C4 \uAE4A\uC774\uAC00 \uB0A8\uB294 \uC790\uB9AC\uC8E0. \uC644\uBCBD\uD574\uC9C8 \uB54C\uAE4C\uC9C0 \uBBF8\uB8E8\uBA74 \uC544\uBB34\uAC83\uB3C4 \uC548 \uB0A8\uC73C\uB2C8 \uB2E4 \uB418\uAE30 \uC804\uC5D0 \uC77C\uB2E8 \uB0B4\uB193\uC73C\uC138\uC694.",
      \uC815\uC778: "\uC870\uC6A9\uD788 \uB3CC\uBCF4\uACE0 \uAC00\uB974\uCE58\uB294 \uC0AC\uB78C\uC774\uC5D0\uC694. \uB4A4\uC5D0\uC11C \uB204\uAD70\uAC00\uB97C \uD0A4\uC6CC\uB0B4\uB294 \uB370 \uBCF4\uB78C\uC744 \uB290\uAEF4\uC694. \uB0A8\uC744 \uCC59\uAE30\uB2E4 \uB0B4 \uBAAB\uC744 \uB193\uCE58\uAE30 \uC26C\uC6B0\uB2C8 \uB0B4\uAC00 \uBC1B\uC744 \uAC83\uB3C4 \uB9D0\uB85C \uCC59\uAE30\uC138\uC694."
    }
  };
  var DAY_STEM_SELF = {
    \uAC11: {
      plain: "\uD070 \uB098\uBB34\uCC98\uB7FC \uC704\uB85C \uACE7\uAC8C \uBED7\uB294 \uC0AC\uB78C",
      read: "\uD63C\uC790\uC11C\uB3C4 \uBC29\uD5A5\uC774 \uB69C\uB837\uD558\uACE0, \uD55C\uBC88 \uC815\uD558\uBA74 \uACE7\uAC8C \uBC00\uACE0 \uB098\uAC00\uC694. \uB300\uC2E0 \uD718\uC5B4\uC57C \uD560 \uB54C \uBABB \uD718\uC5B4\uC11C \uBD80\uB52A\uD788\uAE30 \uC26C\uC6CC\uC694."
    },
    \uC744: {
      plain: "\uB369\uAD74\uCC98\uB7FC \uD718\uC5B4\uB3C4 \uC548 \uB04A\uAE30\uB294 \uC0AC\uB78C",
      read: "\uC790\uB9AC\uAC00 \uC5C6\uC73C\uBA74 \uB2E4\uB978 \uAC83\uC5D0 \uBD99\uC5B4 \uC62C\uB77C\uAC00\uB294 \uC7AC\uC8FC\uAC00 \uC788\uC5B4\uC694. \uBD80\uB4DC\uB7EC\uC6CC \uBCF4\uC774\uC9C0\uB9CC \uB05D\uAE4C\uC9C0 \uC0B4\uC544\uB0A8\uB294 \uCABD\uC774\uC8E0. \uB300\uC2E0 \uAE30\uB308 \uACF3\uC774 \uC5C6\uC73C\uBA74 \uBC29\uD5A5\uC744 \uC783\uAE30 \uC26C\uC6CC\uC694."
    },
    \uBCD1: {
      plain: "\uD55C\uB0AE \uD0DC\uC591\uCC98\uB7FC \uBE5B\uC744 \uD06C\uAC8C \uBFCC\uB9AC\uB294 \uC0AC\uB78C",
      read: "\uC228\uAE30\uC9C0 \uC54A\uACE0 \uB4DC\uB7EC\uB0B4\uB294 \uCABD\uC774\uB77C \uC0AC\uB78C\uC774 \uBA3C\uC800 \uBAA8\uC5EC\uB4E4\uC5B4\uC694. \uB300\uC2E0 \uC5D0\uB108\uC9C0\uB97C \uB2E4 \uC4F0\uACE0 \uB098\uBA74 \uD145 \uBE44\uC5B4\uC11C, \uD63C\uC790 \uCDA9\uC804\uD558\uB294 \uC2DC\uAC04\uC774 \uAF2D \uD544\uC694\uD574\uC694."
    },
    \uC815: {
      plain: "\uCD1B\uBD88\uCC98\uB7FC \uAC00\uAE4C\uC6B4 \uACF3\uC744 \uB370\uC6B0\uB294 \uC0AC\uB78C",
      read: "\uBA40\uB9AC \uC788\uB294 \uC0AC\uB78C\uBCF4\uB2E4 \uACC1\uC5D0 \uC788\uB294 \uC0AC\uB78C\uC744 \uCC59\uAE30\uB294 \uD3B8\uC774\uC5D0\uC694. \uC791\uC9C0\uB9CC \uC624\uB798 \uAC00\uB294 \uC628\uB3C4\uAC00 \uC788\uC8E0. \uB300\uC2E0 \uADF8 \uC628\uB3C4\uAC00 \uC548 \uBCF4\uC774\uB294 \uC0AC\uB78C\uC5D0\uAC8C\uB294 \uBB34\uC2EC\uD574 \uBCF4\uC77C \uC218 \uC788\uC5B4\uC694."
    },
    \uBB34: {
      plain: "\uD070 \uC0B0\uCC98\uB7FC \uC790\uB9AC\uB97C \uC9C0\uD0A4\uB294 \uC0AC\uB78C",
      read: "\uC27D\uAC8C \uD754\uB4E4\uB9AC\uC9C0 \uC54A\uACE0 \uADF8 \uC790\uB9AC\uB97C \uC9C0\uD0A4\uB294 \uAC8C \uD798\uC774\uC5D0\uC694. \uC0AC\uB78C\uB4E4\uC774 \uAE30\uB300\uB294 \uCABD\uC774\uC8E0. \uB300\uC2E0 \uC18D\uC744 \uC798 \uC548 \uBCF4\uC5EC\uC11C \uB2F5\uB2F5\uD558\uB2E4\uB294 \uB9D0\uC744 \uB4E3\uAE30 \uC26C\uC6CC\uC694."
    },
    \uAE30: {
      plain: "\uAE30\uB984\uC9C4 \uBC2D\uCC98\uB7FC \uB0A8\uC744 \uD0A4\uC6B0\uB294 \uC0AC\uB78C",
      read: "\uB0B4 \uC55E\uC5D0 \uC788\uB294 \uC0AC\uB78C\uC744 \uC790\uB77C\uAC8C \uD558\uB294 \uC7AC\uC8FC\uAC00 \uC788\uC5B4\uC694. \uB4A4\uC5D0\uC11C \uCC59\uAE30\uB294 \uCABD\uC774\uC8E0. \uB300\uC2E0 \uB0B4 \uBAAB\uC744 \uCC59\uAE30\uB294 \uB370\uB294 \uC11C\uD234\uB7EC\uC11C \uC190\uD574\uB97C \uBCF4\uAE30 \uC26C\uC6CC\uC694."
    },
    \uACBD: {
      plain: "\uBC14\uC704\uCC98\uB7FC \uB2E8\uB2E8\uD558\uAC8C \uBC84\uD2F0\uB294 \uC0AC\uB78C",
      read: "\uD55C\uBC88 \uC815\uD55C \uAC78 \uC27D\uAC8C \uC548 \uBC14\uAFB8\uACE0 \uB05D\uAE4C\uC9C0 \uBC84\uD168\uC694. \uB300\uC2E0 \uB2E8\uB2E8\uD55C \uAC8C \uACE0\uC9D1\uC73C\uB85C \uBCF4\uC5EC\uC11C, \uB9D0\uC744 \uBD80\uB4DC\uB7FD\uAC8C \uD558\uB294 \uC5F0\uC2B5\uC774 \uD544\uC694\uD574\uC694."
    },
    \uC2E0: {
      plain: "\uBCBC\uB9B0 \uCE7C\uCC98\uB7FC \uB05D\uC744 \uC815\uB9AC\uD558\uB294 \uC0AC\uB78C",
      read: "\uC815\uD655\uD558\uACE0 \uB9C8\uBB34\uB9AC\uAC00 \uAE54\uB054\uD55C \uD3B8\uC774\uC5D0\uC694. \uC5B4\uC124\uD508 \uAC78 \uBABB \uACAC\uB38C\uC11C \uAE30\uC900\uC774 \uB192\uC8E0. \uB300\uC2E0 \uADF8 \uAE30\uC900\uC744 \uB0A8\uC5D0\uAC8C\uB3C4 \uB300\uBA74 \uC0AC\uB78C\uC774 \uAE34\uC7A5\uD574\uC694."
    },
    \uC784: {
      plain: "\uD070 \uBC14\uB2E4\uCC98\uB7FC \uB113\uAC8C \uD488\uB294 \uC0AC\uB78C",
      read: "\uD06C\uAC8C \uBC1B\uC544\uB4E4\uC774\uACE0 \uD06C\uAC8C \uD758\uB824\uBCF4\uB0B4\uB294 \uCABD\uC774\uB77C \uC2A4\uCF00\uC77C\uC774 \uCEE4\uC694. \uB300\uC2E0 \uB113\uC5B4\uC11C \uC5B4\uB514\uC5D0 \uC9D1\uC911\uD560\uC9C0\uB294 \uB0B4\uAC00 \uC815\uD574\uC57C \uD574\uC694."
    },
    \uACC4: {
      plain: "\uC774\uC2AC\uBE44\uCC98\uB7FC \uC870\uC6A9\uD788 \uC2A4\uBA70\uB4DC\uB294 \uC0AC\uB78C",
      read: "\uC18C\uB9AC \uC5C6\uC774 \uC624\uB798 \uC2A4\uBA70\uB4E4\uC5B4 \uACB0\uAD6D \uC790\uB9AC\uB97C \uB9CC\uB4E4\uC5B4\uC694. \uB208\uC5D0 \uC798 \uC548 \uB744\uC9C0\uB9CC \uBE60\uC838\uB098\uAC00\uBA74 \uC544\uC26C\uC6C0\uC774 \uD06C\uC8E0. \uB300\uC2E0 \uB9D0\uC744 \uC544\uAEF4\uC11C \uC18D\uC744 \uBAA8\uB974\uAC8C \uD574\uC694."
    }
  };

  // src/content/sajuAdvanced.js
  var GEUKGUK = {
    \uC885\uC655\uACA9: {
      plain: "\uB0B4 \uD798 \uD558\uB098\uB85C \uBC00\uACE0 \uAC00\uB294 \uD310",
      desc: "\uAE30\uC6B4\uC774 \uD55C\uCABD\uC73C\uB85C \uC544\uC8FC \uC3E0\uB824 \uC788\uC5B4\uC694. \uB0A8\uC758 \uD310\uC5D0 \uC5B9\uD600 \uAC00\uAE30\uBCF4\uB2E4 \uB0B4 \uC0C9\uC744 \uADF8\uB300\uB85C \uB0B4\uB294 \uCABD\uC774 \uB9DE\uC8E0. \uB0B4\uAC00 \uC815\uD55C \uBC29\uC2DD\uC774 \uACE7 \uBB34\uAE30\uAC00 \uB418\uACE0, \uB300\uC2E0 \uB0B4 \uB9D0\uC744 \uB4E4\uC5B4\uC904 \uC0AC\uB78C\uC744 \uACC1\uC5D0 \uB450\uBA74 \uD6E8\uC52C \uBA40\uB9AC \uAC00\uC694.",
      fit: "\uB0B4 \uC774\uB984 \uAC78\uACE0 \uD558\uB294 \uC77C \xB7 \uC804\uBB38\uC9C1 \xB7 \uCC3D\uC5C5 \xB7 \uAC1C\uC778 \uBE0C\uB79C\uB4DC"
    },
    \uC885\uC57D\uACA9: {
      plain: "\uC8FC\uBCC0 \uD310\uC744 \uD0C0\uACE0 \uD06C\uB294 \uCABD",
      desc: "\uD63C\uC790 \uBC00\uAE30\uBCF4\uB2E4 \uC88B\uC740 \uD310\uACFC \uC88B\uC740 \uC0AC\uB78C\uC744 \uB9CC\uB0AC\uC744 \uB54C \uC2E4\uB825\uC774 \uD655 \uCEE4\uC9C0\uB294 \uCABD\uC774\uC5D0\uC694. \uC5B4\uB514\uC5D0 \uC11C \uC788\uB290\uB0D0\uAC00 \uB098\uB97C \uAC70\uC758 \uB2E4 \uC815\uD558\uB2C8, \uC790\uB9AC\uB97C \uACE0\uB974\uB294 \uB208\uC774 \uC81C\uC77C \uC911\uC694\uD574\uC694.",
      fit: "\uC88B\uC740 \uC870\uC9C1\xB7\uC88B\uC740 \uD300\uC5D0 \uBD99\uB294 \uC790\uB9AC \xB7 \uAE30\uD68D\xB7\uC6B4\uC601\xB7\uC870\uC728"
    },
    \uAD00\uACA9: {
      plain: "\uD2C0 \uC548\uC5D0\uC11C \uC778\uC815\uBC1B\uB294 \uCABD",
      desc: "\uD3C9\uAC00\uD558\uB294 \uC0AC\uB78C\uC774 \uC788\uACE0 \uAE30\uC900\uC774 \uBD84\uBA85\uD55C \uC790\uB9AC\uC5D0\uC11C \uD798\uC774 \uB098\uC694. \uC9C1\uD568\uACFC \uCC45\uC784, \uC808\uCC28\uAC00 \uC788\uB294 \uC77C\uC5D0\uC11C \uC2E0\uB8B0\uB97C \uC5BB\uACE0, \uADF8 \uD2C0\uC744 \uB0B4 \uAC83\uC73C\uB85C \uB9CC\uB4E4\uBA74 \uC624\uB798 \uAC00\uC694.",
      fit: "\uC870\uC9C1\xB7\uAD00\uB9AC\xB7\uACF5\uACF5\xB7\uC804\uBB38 \uC790\uACA9\uC774 \uC788\uB294 \uC77C"
    },
    \uC7AC\uACA9: {
      plain: "\uC22B\uC790\uC640 \uACB0\uACFC\uB85C \uB9D0\uD558\uB294 \uCABD",
      desc: "\uB3C8\uC774 \uAC78\uB9B0 \uC77C\uC5D0\uC11C \uD310\uB2E8\uC774 \uBE68\uB77C\uC9C0\uB294 \uCABD\uC774\uC5D0\uC694. \uACC4\uD68D\uC11C\uBCF4\uB2E4 \uB9E4\uCD9C\uACFC \uC9C0\uD45C\uAC00 \uB208\uC5D0 \uBCF4\uC774\uBA74 \uBAB8\uC774 \uBA3C\uC800 \uC6C0\uC9C1\uC774\uC8E0. \uB300\uC2E0 \uC131\uACFC\uAC00 \uC548 \uBCF4\uC774\uB294 \uC77C\uC5D0\uB294 \uD765\uBBF8\uAC00 \uAE08\uBC29 \uC2DD\uC5B4\uC694.",
      fit: "\uC601\uC5C5\xB7\uC0AC\uC5C5\xB7\uD22C\uC790\xB7\uAD6C\uB9E4\xB7\uC131\uACFC\uAC00 \uC22B\uC790\uB85C \uB0A8\uB294 \uC77C"
    },
    \uC778\uC218\uACA9: {
      plain: "\uBC30\uC6CC\uC11C \uC815\uB9AC\uD558\uB294 \uCABD",
      desc: "\uC0C8\uB85C \uBC30\uC6B4 \uAC78 \uAD6C\uC870\uB85C \uBB36\uB294 \uB370 \uAC15\uD574\uC694. \uB0A8\uC774 \uB9CC\uB4E0 \uC2DC\uC2A4\uD15C\uC744 \uB0B4 \uAC83\uC73C\uB85C \uB9CC\uB4DC\uB294 \uC18D\uB3C4\uAC00 \uBE60\uB974\uACE0, \uC544\uB294 \uAC8C \uC313\uC77C\uC218\uB85D \uB9D0\uC5D0 \uBB34\uAC8C\uAC00 \uBD99\uC5B4\uC694. \uB300\uC2E0 \uBC30\uC6B0\uB294 \uB370\uC11C \uBA48\uCD94\uBA74 \uBC16\uC73C\uB85C \uC548 \uB098\uAC00\uAC8C \uB418\uC8E0.",
      fit: "\uC5F0\uAD6C\xB7\uAD50\uC721\xB7\uBD84\uC11D\xB7\uAE30\uD68D\xB7\uBB38\uC11C\uB85C \uB0A8\uAE30\uB294 \uC77C"
    },
    \uC2DD\uC0C1\uACA9: {
      plain: "\uB9CC\uB4E4\uC5B4\uC11C \uBCF4\uC5EC\uC8FC\uB294 \uCABD",
      desc: "\uB0B4 \uC190\uC73C\uB85C \uACB0\uACFC\uBB3C\uC744 \uB9CC\uB4DC\uB294 \uC77C\uC5D0\uC11C \uC81C\uC77C \uC798 \uB098\uC694. \uC124\uBA85\uBCF4\uB2E4 \uACB0\uACFC\uBB3C\uB85C \uB9D0\uD558\uB294 \uAC8C \uD3B8\uD558\uACE0, \uB9CC\uB4E0 \uAC8C \uC313\uC774\uBA74 \uADF8\uAC8C \uACE7 \uB0B4 \uC774\uB825\uC774 \uB3FC\uC694. \uB300\uC2E0 \uB9C8\uBB34\uB9AC \uC804\uC5D0 \uB2E4\uC74C \uAC78 \uBC8C\uC5EC\uC11C \uB05D\uC774 \uC548 \uB0A8\uAE30 \uC26C\uC6CC\uC694.",
      fit: "\uCF58\uD150\uCE20\xB7\uB514\uC790\uC778\xB7\uAC1C\uBC1C\xB7\uC694\uB9AC\xB7\uAC15\uC758\uCC98\uB7FC \uACB0\uACFC\uBB3C\uC774 \uB0A8\uB294 \uC77C"
    },
    \uBE44\uAC81\uACA9: {
      plain: "\uB0B4 \uD310\uC744 \uC5EC\uB294 \uCABD",
      desc: "\uB204\uAC00 \uC2DC\uD0A4\uB294 \uC77C\uBCF4\uB2E4 \uB0B4\uAC00 \uC815\uD55C \uC77C\uC5D0\uC11C \uC624\uB798 \uBC84\uD168\uC694. \uB3D9\uB8CC\uC640 \uAC19\uC774 \uD310\uC744 \uD0A4\uC6B0\uB294 \uC790\uB9AC\uB3C4 \uC798 \uB9DE\uC544\uC694. \uB300\uC2E0 \uD63C\uC790 \uB2E4 \uD558\uB824\uB2E4 \uBAB8\uC774 \uBA3C\uC800 \uC9C0\uCE58\uB294 \uAC8C \uD568\uC815\uC774\uC5D0\uC694.",
      fit: "\uD504\uB85C\uC81D\uD2B8 \uB9AC\uB4DC\xB7\uB3D9\uC5C5\xB7\uD300\uC744 \uB9CC\uB4DC\uB294 \uC77C"
    },
    \uAE30\uD0C0: {
      plain: "\uD55C\uCABD\uC73C\uB85C \uC548 \uCE58\uC6B0\uCE5C \uCABD",
      desc: "\uC5B4\uB290 \uD55C \uAE30\uC6B4\uC774 \uC555\uB3C4\uD558\uC9C0 \uC54A\uC544\uC11C \uC5EC\uB7EC \uC790\uB9AC\uC5D0 \uBD99\uB294 \uCABD\uC774\uC5D0\uC694. \uB300\uC2E0 \uD655\uC2E4\uD788 \uC798\uD558\uB294 \uAC78 \uD558\uB098 \uC815\uD574\uB450\uC9C0 \uC54A\uC73C\uBA74 \uC5B4\uB514\uC11C\uB4E0 \uB450 \uBC88\uC9F8\uAC00 \uB418\uAE30 \uC26C\uC6CC\uC694.",
      fit: "\uC5EC\uB7EC \uC5ED\uD560\uC744 \uB118\uB098\uB4DC\uB294 \uC77C \xB7 \uC911\uAC04\uC5D0\uC11C \uC787\uB294 \uC790\uB9AC"
    }
  };
  var DAY_STRENGTH = {
    strong: {
      label: "\uD63C\uC790 \uBC00\uACE0 \uB098\uAC00\uB294 \uD798",
      plain: "\uB0B4 \uD798\uC774 \uC13C \uD3B8",
      desc: "\uB0B4 \uAE30\uC900\uC774 \uB610\uB837\uD558\uACE0 \uD55C\uBC88 \uC815\uD558\uBA74 \uBC00\uACE0 \uAC00\uC694. \uB0A8\uC5D0\uAC8C \uAE30\uB300\uAE30\uBCF4\uB2E4 \uB0B4\uAC00 \uACB0\uC815\uD558\uB294 \uCABD\uC774 \uD3B8\uD558\uC8E0. \uB300\uC2E0 \uB0B4 \uB9D0\uC774 \uC138\uAC8C \uB4E4\uB9B4 \uB54C\uAC00 \uC788\uC5B4\uC11C, \uD55C \uBC88 \uBB3C\uC5B4\uBCF4\uACE0 \uB9D0\uD558\uBA74 \uD6E8\uC52C \uC88B\uC544\uC838\uC694."
    },
    weak: {
      label: "\uC8FC\uBCC0 \uD310\uC744 \uD0C0\uB294 \uD798",
      plain: "\uC8FC\uBCC0\uC744 \uD0C0\uACE0 \uD06C\uB294 \uD3B8",
      desc: "\uD63C\uC790 \uBC00\uAE30\uBCF4\uB2E4 \uC88B\uC740 \uC0AC\uB78C\uACFC \uC88B\uC740 \uD658\uACBD\uC744 \uB9CC\uB0AC\uC744 \uB54C \uD798\uC774 \uD655 \uCEE4\uC838\uC694. \uB204\uAC00 \uBC1B\uCCD0\uC8FC\uBA74 \uB450 \uBC30\uB85C \uB098\uC624\uACE0, \uB300\uC2E0 \uD63C\uC790 \uBC84\uD2F0\uB77C\uB294 \uC790\uB9AC\uC5D0\uC11C\uB294 \uC27D\uAC8C \uC9C0\uCCD0\uC694."
    },
    neutral: {
      label: "\uB458 \uB2E4 \uB418\uB294 \uD798",
      plain: "\uD55C\uCABD\uC73C\uB85C \uC548 \uCE58\uC6B0\uCE5C \uD3B8",
      desc: "\uD63C\uC790 \uBC00 \uB54C\uC640 \uAC19\uC774 \uAC08 \uB54C\uAC00 \uBC18\uBC18\uC774\uC5D0\uC694. \uADF8\uB798\uC11C \uC5B4\uB290 \uC790\uB9AC\uC5D0\uB3C4 \uBD99\uC9C0\uB9CC \uCEE8\uB514\uC158\uC5D0 \uB530\uB77C \uD3B8\uCC28\uAC00 \uCEE4\uC694. \uC7A0\uC744 \uCC59\uAE30\uBA74 \uC774 \uD3B8\uCC28\uAC00 \uC81C\uC77C \uC904\uC5B4\uB4E4\uC8E0."
    }
  };
  var STAGES12 = {
    \uC7A5\uC0DD: "\uB9C9 \uD0DC\uC5B4\uB098 \uC790\uB77C\uAE30 \uC2DC\uC791\uD558\uB294 \uB2E8\uACC4\uC608\uC694. \uB0AF\uC124\uC5B4\uB3C4 \uBC30\uC6B0\uB294 \uC18D\uB3C4\uAC00 \uBE60\uB978 \uC790\uB9AC\uC8E0.",
    \uBAA9\uC695: "\uBB3C\uC5D0 \uCC98\uC74C \uB4E4\uC5B4\uAC00 \uC5B4\uB9AC\uAD11\uB3C4 \uBD80\uB9AC\uB294 \uB2E8\uACC4\uC608\uC694. \uAC10\uC815 \uAE30\uBCF5\uC774 \uC788\uC9C0\uB9CC \uC0AC\uB78C\uC744 \uB044\uB294 \uD798\uC774 \uC788\uC5B4\uC694.",
    \uAD00\uB300: "\uC637\uC744 \uAC16\uCDB0 \uC785\uACE0 \uC0AC\uD68C\uC5D0 \uB098\uC11C\uB294 \uB2E8\uACC4\uC608\uC694. \uC790\uC2E0\uAC10\uC774 \uBD99\uACE0 \uD3C9\uAC00\uB97C \uBC1B\uAE30 \uC2DC\uC791\uD574\uC694.",
    \uAC74\uB85D: "\uB0B4 \uC790\uB9AC\uB97C \uC7A1\uACE0 \uC2E4\uB825\uC744 \uC4F0\uB294 \uB2E8\uACC4\uC608\uC694. \uAFB8\uC900\uD788 \uD558\uBA74 \uADF8\uB300\uB85C \uC131\uACFC\uAC00 \uB0A8\uC544\uC694.",
    \uC81C\uC655: "\uAE30\uC138\uAC00 \uC815\uC810\uC778 \uB2E8\uACC4\uC608\uC694. \uBC00\uBA74 \uBC00\uB9AC\uB294 \uB9CC\uD07C \uAC00\uC9C0\uB9CC, \uAEBE\uC77C \uB54C\uB3C4 \uD06C\uAC8C \uAEBE\uC774\uC8E0.",
    \uC1E0: "\uC815\uC810\uC744 \uC9C0\uB098 \uC548\uC815\uC73C\uB85C \uB0B4\uB824\uC624\uB294 \uB2E8\uACC4\uC608\uC694. \uC18D\uB3C4\uBCF4\uB2E4 \uC644\uC131\uB3C4\uAC00 \uAC12\uC744 \uB9CC\uB4E4\uC5B4\uC694.",
    \uBCD1: "\uBAB8\uC744 \uB0AE\uCD94\uACE0 \uB3CC\uC544\uBCF4\uB294 \uB2E8\uACC4\uC608\uC694. \uC548\uC73C\uB85C \uAE4A\uC5B4\uC9C0\uC9C0\uB9CC \uBC16\uC73C\uB85C \uB098\uC11C\uAE34 \uADC0\uCC2E\uC544\uC838\uC694.",
    \uC0AC: "\uD55C \uC0AC\uC774\uD074\uC744 \uB9C8\uAC10\uD558\uB294 \uB2E8\uACC4\uC608\uC694. \uC815\uB9AC\uD558\uACE0 \uB118\uAE30\uB294 \uC77C\uC5D0\uC11C \uD798\uC774 \uB098\uC694.",
    \uBB18: "\uC528\uC557\uC744 \uBB3B\uC5B4\uB450\uB294 \uB2E8\uACC4\uC608\uC694. \uAC89\uC73C\uB860 \uC870\uC6A9\uD55C\uB370 \uB2E4\uC74C \uD310\uC744 \uC548\uC5D0\uC11C \uC900\uBE44\uD558\uACE0 \uC788\uC8E0.",
    \uC808: "\uB04A\uACE0 \uB2E4\uC2DC \uC2DC\uC791\uD558\uB294 \uB2E8\uACC4\uC608\uC694. \uBE44\uC6B0\uBA74 \uBE68\uB9AC \uCC28\uACE0, \uBD99\uC7A1\uC73C\uBA74 \uB354\uB38C\uC838\uC694.",
    \uD0DC: "\uC0C8 \uAE30\uC6B4\uC774 \uC789\uD0DC\uB418\uB294 \uB2E8\uACC4\uC608\uC694. \uC544\uC9C1 \uBAA8\uC591\uC774 \uC5C6\uC5B4\uC11C \uC8FC\uBCC0 \uB3C4\uC6C0\uC774 \uD06C\uAC8C \uC791\uC6A9\uD574\uC694.",
    \uC591: "\uC138\uC0C1\uC5D0 \uB098\uC624\uAE30 \uC9C1\uC804\uC758 \uB2E8\uACC4\uC608\uC694. \uAE30\uB300\uC640 \uAE34\uC7A5\uC774 \uAC19\uC774 \uC788\uC5B4\uC11C \uCCAB \uB2E8\uCD94\uAC00 \uC911\uC694\uD574\uC694."
  };
  var SINSAL_INFO = {
    \uCC9C\uC744\uADC0\uC778: {
      good: true,
      plain: "\uB9C9\uD790 \uB54C \uB204\uAC00 \uB3C4\uC640\uC8FC\uB294 \uBCF5",
      desc: "\uC77C\uC774 \uB9C9\uD614\uC744 \uB54C \uC774\uC0C1\uD558\uAC8C \uB204\uAC00 \uB098\uD0C0\uB098 \uAE38\uC744 \uC5F4\uC5B4\uC8FC\uB294 \uC790\uB9AC\uC608\uC694. \uD070 \uD798\uC740 \uC5C6\uC5B4\uB3C4 \uACB0\uC815\uC801\uC778 \uC21C\uAC04\uC5D0 \uC0AC\uB78C\uC774 \uBD99\uC5B4\uC694.",
      at: {
        year: "\uC5B4\uB9B4 \uB54C \uC9D1\uC548\uC774\uB098 \uC717\uC0AC\uB78C \uC911\uC5D0 \uB098\uB97C \uD2B9\uBCC4\uD788 \uBD10\uC900 \uC0AC\uB78C\uC774 \uC788\uC5C8\uC5B4\uC694. \uCCAB\uC778\uC0C1\uC5D0\uB3C4 \uC660\uC9C0 \uC190\uC744 \uB0B4\uBC00\uC5B4 \uC8FC\uACE0 \uC2F6\uC740 \uACB0\uC774 \uB0A8\uC544\uC694.",
        month: "\uC9C1\uC7A5\uC5D0\uC11C \uB9C9\uD788\uBA74 \uC717\uC0AC\uB78C\uC774\uB098 \uC120\uBC30\uAC00 \uBA3C\uC800 \uC190\uC744 \uB0B4\uBC00\uC5B4\uC694. \uC77C\uC774 \uAF2C\uC600\uC744 \uB54C \uD63C\uC790 \uD480\uB824\uACE0 \uD558\uC9C0 \uB9D0\uACE0 \uD55C \uBC88 \uBB3C\uC5B4\uBCF4\uC138\uC694.",
        day: "\uAC00\uAE4C\uC6B4 \uC0AC\uC774\uC5D0\uC11C \uB0B4\uAC00 \uD798\uB4E4 \uB54C \uC870\uC6A9\uD788 \uCC59\uACA8\uC8FC\uB294 \uC0AC\uB78C\uC774 \uBD99\uC5B4\uC694. \uBC30\uC6B0\uC790\uB098 \uB2E8\uC9DD\uC774 \uC704\uAE30\uC5D0\uC11C \uC81C\uC77C \uD070 \uD798\uC774 \uB3FC\uC694.",
        hour: "\uB9D0\uB144\uC5D0 \uD63C\uC790 \uD480\uAE30 \uC5B4\uB824\uC6B4 \uC77C\uC774 \uC0DD\uAE30\uBA74 \uB204\uAC00 \uB098\uD0C0\uB098 \uAE38\uC744 \uC5F4\uC5B4\uC918\uC694. \uB2A6\uAC8C\uB77C\uB3C4 \uC0AC\uB78C\uC744 \uACC1\uC5D0 \uB450\uB294 \uAC8C \uC774 \uBCF5\uC744 \uC4F0\uB294 \uBC29\uBC95\uC774\uC5D0\uC694."
      }
    },
    \uC6D4\uB355\uADC0\uC778: {
      good: true,
      plain: "\uC8FC\uBCC0\uC5D0\uC11C \uB355\uC744 \uBCF4\uB294 \uBCF5",
      desc: "\uB0B4\uAC00 \uBB58 \uD06C\uAC8C \uC548 \uD574\uB3C4 \uC8FC\uBCC0\uC5D0\uC11C \uC88B\uAC8C \uBD10\uC8FC\uB294 \uC790\uB9AC\uC608\uC694. \uC0AC\uB78C \uC0AC\uC774\uC5D0\uC11C \uBBF8\uC6C0\uC744 \uB35C \uC0AC\uACE0, \uC704\uAE30\uC5D0\uC11C \uD55C \uBC88\uC529 \uBE60\uC838\uB098\uAC00\uC694.",
      at: {
        year: "\uC9D1\uC548 \uC5B4\uB978\uB4E4\uC758 \uD3C9\uD310\uC774 \uB098\uB97C \uD55C \uBC88 \uAC10\uC2F8\uC918\uC694. \uC5B4\uB9B4 \uB54C \uC720\uB09C\uD788 \uBBF8\uC6C0\uC744 \uB35C \uC0B0 \uD3B8\uC774\uACE0, \uCCAB\uC778\uC0C1\uC774 \uC58C\uC804\uD574 \uBCF4\uC5EC\uC694.",
        month: "\uC9C1\uC7A5\uC5D0\uC11C \uC801\uC744 \uB9CC\uB4E4\uAE30\uBCF4\uB2E4 \uD3B8\uC774 \uB9CE\uC544\uC9C0\uB294 \uCABD\uC774\uC5D0\uC694. \uD68C\uC758\uC5D0\uC11C \uD280\uC9C0 \uC54A\uC544\uB3C4 \uD3C9\uAC00\uB294 \uB098\uC058\uC9C0 \uC54A\uAC8C \uB0A8\uC544\uC694.",
        day: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uB4E4\uC774 \uB098\uB97C \uB098\uC058\uAC8C \uBCF4\uC9C0 \uC54A\uC544\uC694. \uB2E4\uD230 \uB4A4\uC5D0\uB3C4 \uAD00\uACC4\uAC00 \uC27D\uAC8C \uB04A\uAE30\uC9C0 \uC54A\uB294 \uD3B8\uC774\uC5D0\uC694.",
        hour: "\uB9D0\uB144\uC5D0 \uC8FC\uBCC0\uC5D0\uC11C \uB355\uC744 \uBD10\uC694. \uB0B4\uAC00 \uBB58 \uD06C\uAC8C \uC548 \uD574\uB3C4 \uC0AC\uB78C\uB4E4\uC774 \uC54C\uC544\uC11C \uCC59\uACA8\uC8FC\uB294 \uC790\uB9AC\uC608\uC694."
      }
    },
    \uCC9C\uB355\uADC0\uC778: {
      good: true,
      plain: "\uD558\uB298\uC774 \uD55C \uBC88\uC740 \uBD10\uC8FC\uB294 \uBCF5",
      desc: "\uC815\uB9D0 \uAE09\uD560 \uB54C \uC774\uC0C1\uD558\uAC8C \uD480\uB9AC\uB294 \uC790\uB9AC\uC608\uC694. \uB300\uC2E0 \uAE30\uB300\uACE0\uB9CC \uC788\uC73C\uBA74 \uADF8 \uBCF5\uB3C4 \uC544\uAEF4\uC838\uC694.",
      at: {
        year: "\uC9D1\uC548\uC774 \uC5B4\uB824\uC6B4 \uC77C\uC744 \uD55C \uBC88\uC740 \uB118\uAE34 \uC790\uB9AC\uC608\uC694. \uC5B4\uB9B4 \uB54C \uD070 \uC704\uAE30\uB97C \uC774\uC0C1\uD558\uAC8C \uBE44\uAEF4\uAC04 \uACBD\uC6B0\uAC00 \uB9CE\uC544\uC694.",
        month: "\uC9C1\uC7A5\uC5D0\uC11C \uD070 \uC2E4\uC218\uAC00 \uCEE4\uC9C0\uC9C0 \uC54A\uACE0 \uB118\uC5B4\uAC00\uC694. \uC815\uB9D0 \uAE09\uD55C \uC21C\uAC04\uC5D0 \uD55C \uBC88\uC740 \uBD10\uC8FC\uB294 \uC790\uB9AC\uAC00 \uC0DD\uACA8\uC694.",
        day: "\uAC00\uAE4C\uC6B4 \uC0AC\uC774\uC5D0\uC11C \uD070 \uC2F8\uC6C0\uC774 \uD30C\uAD6D\uAE4C\uC9C0 \uC548 \uAC00\uC694. \uD55C \uBC88\uC740 \uC11C\uB85C \uBD10\uC8FC\uACE0 \uB3CC\uC544\uC624\uB294 \uACB0\uC774\uC5D0\uC694.",
        hour: "\uB9D0\uB144\uC5D0 \uAE09\uD55C \uC77C\uC774 \uD55C \uBC88\uC529 \uD480\uB824\uC694. \uB2E4\uB9CC \uAE30\uB300\uACE0\uB9CC \uC788\uC73C\uBA74 \uADF8 \uBCF5\uB3C4 \uC544\uAEF4\uC838\uC694."
      }
    },
    \uBB38\uCC3D\uADC0\uC778: {
      good: true,
      plain: "\uAE00\uB85C \uC778\uC815\uBC1B\uB294 \uC7AC\uC8FC",
      desc: "\uB9D0\uBCF4\uB2E4 \uAE00\uB85C \uC124\uB4DD\uD560 \uB54C \uD798\uC774 \uB098\uB294 \uC790\uB9AC\uC608\uC694. \uBB38\uC11C\uC640 \uAE30\uD68D, \uBC1C\uD45C \uC790\uB8CC\uC5D0\uC11C \uD3C9\uAC00\uAC00 \uBD99\uC5B4\uC694.",
      at: {
        year: "\uC5B4\uB9B4 \uB54C \uB9D0\uBCF4\uB2E4 \uAE00\uB85C \uCE6D\uCC2C\uBC1B\uC740 \uAE30\uC5B5\uC774 \uC788\uC744 \uAC70\uC608\uC694. \uCCAB\uC778\uC0C1\uC774 \uCC28\uBD84\uD558\uACE0 \uC815\uB3C8\uB3FC \uBCF4\uC5EC\uC694.",
        month: "\uC9C1\uC7A5\uC5D0\uC11C \uBB38\uC11C\uC640 \uAE30\uD68D\uC73C\uB85C \uD3C9\uAC00\uBC1B\uB294 \uC790\uB9AC\uC608\uC694. \uB9D0\uB85C \uC124\uBA85\uD558\uB294 \uAC83\uBCF4\uB2E4 \uD55C \uC7A5\uC73C\uB85C \uC815\uB9AC\uD574 \uBCF4\uC5EC\uC904 \uB54C \uD6E8\uC52C \uC138\uC838\uC694.",
        day: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C \uB0B4 \uB9C8\uC74C\uC744 \uAE00\uB85C \uC804\uD560 \uB54C \uC798 \uD1B5\uD574\uC694. \uB9D0\uB85C \uD558\uBA74 \uC5B4\uC0C9\uD55C \uAC83\uB3C4 \uBA54\uC2DC\uC9C0\uB85C\uB294 \uBD84\uBA85\uD558\uAC8C \uB0A8\uC544\uC694.",
        hour: "\uB9D0\uB144\uC5D0 \uC4F0\uAC70\uB098 \uAC00\uB974\uCE58\uB294 \uC77C\uB85C \uC774\uB984\uC774 \uB0A8\uC544\uC694. \uC9C0\uAE08\uBD80\uD130 \uAE30\uB85D\uC744 \uBAA8\uC544\uB450\uBA74 \uADF8\uAC8C \uB098\uC911\uC5D0 \uB0B4 \uAC83\uC774 \uB3FC\uC694."
      }
    },
    \uD559\uB2F9\uADC0\uC778: {
      good: true,
      plain: "\uBC30\uC6B4 \uAC78 \uB0A8\uC5D0\uAC8C \uD480\uC5B4\uC8FC\uB294 \uC7AC\uC8FC",
      desc: "\uAC00\uB974\uCE58\uAC70\uB098 \uC124\uBA85\uD558\uB294 \uC790\uB9AC\uC5D0\uC11C \uBE5B\uC774 \uB098\uC694. \uB0B4\uAC00 \uC544\uB294 \uAC78 \uB0A8\uC5D0\uAC8C \uB118\uAE38 \uB54C \uAC12\uC774 \uBD99\uC5B4\uC694.",
      at: {
        year: "\uC5B4\uB9B4 \uB54C \uBC30\uC6B4 \uAC78 \uB0A8\uC5D0\uAC8C \uC124\uBA85\uD558\uB294 \uAC78 \uC88B\uC544\uD588\uC5B4\uC694. \uC9D1\uC548\uC5D0\uC11C \uC791\uC740 \uC120\uC0DD \uB178\uB987\uC744 \uD55C \uAE30\uC5B5\uC774 \uC788\uC744 \uAC70\uC608\uC694.",
        month: "\uC9C1\uC7A5\uC5D0\uC11C \uD6C4\uBC30\uB97C \uAC00\uB974\uCE58\uAC70\uB098 \uBC1C\uD45C\uD560 \uB54C \uC874\uC7AC\uAC10\uC774 \uBD99\uC5B4\uC694. \uB0B4\uAC00 \uC544\uB294 \uAC78 \uB118\uAE38 \uB54C \uD3C9\uAC00\uAC00 \uC62C\uB77C\uAC00\uC694.",
        day: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC758 \uACE0\uBBFC\uC744 \uC815\uB9AC\uD574\uC8FC\uB294 \uC790\uB9AC\uC608\uC694. \uB4E4\uC5B4\uC8FC\uACE0 \uC124\uBA85\uD574\uC8FC\uB294 \uC0AC\uC774\uC5D0\uC11C \uC2E0\uB8B0\uAC00 \uC313\uC5EC\uC694.",
        hour: "\uB9D0\uB144\uC5D0 \uAC00\uB974\uCE58\uAC70\uB098 \uC815\uB9AC\uD574 \uB0A8\uAE30\uB294 \uC77C\uC774 \uB0A8\uC544\uC694. \uB0B4 \uBC29\uC2DD\uB300\uB85C \uD480\uC5B4 \uC4F4 \uAE30\uB85D\uC774 \uC624\uB798 \uAC00\uC694."
      }
    },
    \uD0DC\uADF9\uADC0\uC778: {
      good: true,
      plain: "\uC5B4\uB824\uC6B4 \uAC78 \uC774\uD574\uD558\uB294 \uB208",
      desc: "\uB0A8\uB4E4\uC774 \uC798 \uBAA8\uB974\uB294 \uC774\uCE58\uB97C \uD63C\uC790 \uD30C\uACE0\uB4E4\uC5B4 \uC774\uD574\uD558\uB294 \uC790\uB9AC\uC608\uC694. \uCC98\uC74C\uC5D4 \uC774\uC0C1\uD55C \uC0AC\uB78C\uC73C\uB85C \uBCF4\uC5EC\uB3C4 \uACB0\uAD6D \uADF8\uAC8C \uBB34\uAE30\uAC00 \uB3FC\uC694.",
      at: {
        year: "\uC5B4\uB9B4 \uB54C \uB0A8\uB4E4\uC774 \uC548 \uAD81\uAE08\uD574\uD558\uB294 \uAC78 \uD63C\uC790 \uD30C\uACE0\uB4E4\uC5C8\uC5B4\uC694. \uCCAB\uC778\uC0C1\uC774 \uBB54\uAC00 \uB0A8\uB2E4\uB974\uC8E0.",
        month: "\uC9C1\uC7A5\uC5D0\uC11C \uB0A8\uB4E4\uC774 \uBAA8\uB974\uB294 \uC774\uCE58\uB97C \uC774\uD574\uD558\uB294 \uB208\uC73C\uB85C \uC778\uC815\uBC1B\uC544\uC694. \uB2E4\uB9CC \uC124\uBA85\uC744 \uC544\uB07C\uBA74 \uC774\uC0C1\uD55C \uC0AC\uB78C\uC73C\uB85C \uBCF4\uC5EC\uC694.",
        day: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uB3C4 \uB0B4 \uC18D\uC744 \uB2E4 \uC548\uB2E4\uACE0 \uC0DD\uAC01\uD558\uC9C0 \uC54A\uC544\uC694. \uAE4A\uC740 \uC598\uAE30\uB97C \uB098\uB20C\uC218\uB85D \uAD00\uACC4\uAC00 \uD3B8\uD574\uC838\uC694.",
        hour: "\uB9D0\uB144\uC5D0 \uD63C\uC790 \uD30C\uACE0\uB4E0 \uAC83\uC774 \uACB0\uC2E4\uB85C \uB0A8\uC544\uC694. \uC624\uB798 \uBD99\uC7A1\uC740 \uC8FC\uC81C \uD558\uB098\uAC00 \uB098\uC911\uC5D0 \uB0B4 \uC774\uB984\uC774 \uB3FC\uC694."
      }
    },
    \uB3C4\uD654\uC0B4: {
      good: true,
      plain: "\uC0AC\uB78C\uC744 \uB044\uB294 \uD798",
      desc: "\uB531\uD788 \uC560\uC4F0\uC9C0 \uC54A\uC544\uB3C4 \uB208\uC5D0 \uB4E4\uC5B4\uC624\uB294 \uC790\uB9AC\uC608\uC694. \uC0AC\uB78C\uC774 \uBAA8\uC774\uB294 \uC77C\uC5D0\uC11C\uB294 \uD070 \uD798\uC774 \uB418\uC9C0\uB9CC, \uAC00\uAE4C\uC6B4 \uC0AC\uC774\uC5D0\uC11C\uB294 \uC624\uD574\uB97C \uC0AC\uAE30 \uC26C\uC6CC\uC694.",
      at: {
        year: "\uC5B4\uB9B4 \uB54C\uBD80\uD130 \uB208\uC5D0 \uB744\uB294 \uC544\uC774\uC600\uC5B4\uC694. \uCCAB\uC778\uC0C1\uC5D0\uC11C \uC0AC\uB78C\uC774 \uBA3C\uC800 \uB9D0\uC744 \uAC78\uC5B4\uC624\uB294 \uACBD\uC6B0\uAC00 \uB9CE\uC544\uC694.",
        month: "\uC9C1\uC7A5\uC5D0\uC11C \uC0AC\uB78C\uC744 \uB04C\uC5B4\uB2F9\uAE30\uB294 \uD798\uC774 \uC77C\uC774 \uB3FC\uC694. \uC601\uC5C5\uC774\uB098 \uB300\uC678 \uC790\uB9AC\uC5D0\uC11C \uC720\uB9AC\uD558\uC9C0\uB9CC, \uAC00\uAE4C\uC6B4 \uC0AC\uC774\uC5D0\uC11C\uB294 \uC624\uD574\uB97C \uC0AC\uAE30 \uC26C\uC6CC\uC694.",
        day: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC774 \uB098\uC5D0\uAC8C \uBA3C\uC800 \uB9C8\uC74C\uC744 \uC5EC\uB294 \uD3B8\uC774\uC5D0\uC694. \uB2E4\uB9CC \uD638\uC758\uAC00 \uC560\uC815\uC73C\uB85C \uC77D\uD788\uC9C0 \uC54A\uAC8C \uC120\uC744 \uD55C \uBC88\uC740 \uBD84\uBA85\uD788 \uD574\uB450\uC138\uC694.",
        hour: "\uB9D0\uB144\uC5D0\uB3C4 \uC0AC\uB78C\uC774 \uB04A\uAE30\uC9C0 \uC54A\uC544\uC694. \uC5B4\uB514\uC5D0 \uAC00\uB4E0 \uB204\uAC00 \uC54C\uC544\uBCF4\uB294 \uC790\uB9AC\uB77C, \uAD00\uACC4\uB97C \uC815\uB9AC\uD574\uB450\uBA74 \uD3B8\uD574\uC694."
      }
    },
    \uD64D\uC5FC\uC0B4: {
      good: true,
      plain: "\uC740\uADFC\uD788 \uB9E4\uB825\uC774 \uC0C8\uB294 \uD798",
      desc: "\uB9D0\uC774\uB098 \uD45C\uC815\uC5D0\uC11C \uBD84\uC704\uAE30\uAC00 \uBB3B\uC5B4\uB098\uB294 \uC790\uB9AC\uC608\uC694. \uCC98\uC74C \uB9CC\uB09C \uC0AC\uB78C\uC774 \uB098\uB97C \uAE30\uC5B5\uD558\uB294 \uC774\uC720\uAC00 \uC5EC\uAE30\uC778 \uACBD\uC6B0\uAC00 \uB9CE\uC544\uC694.",
      at: {
        year: "\uC5B4\uB9B4 \uB54C\uBD80\uD130 \uD45C\uC815\uC774\uB098 \uB9D0\uD22C\uC5D0 \uBD84\uC704\uAE30\uAC00 \uBB3B\uC5B4\uB0AC\uC5B4\uC694. \uCC98\uC74C \uB9CC\uB09C \uC0AC\uB78C\uC774 \uB098\uB97C \uAE30\uC5B5\uD558\uB294 \uC774\uC720\uAC00 \uC5EC\uAE30 \uC788\uC5B4\uC694.",
        month: "\uC9C1\uC7A5\uC5D0\uC11C \uB9D0\uACFC \uD45C\uC815\uC73C\uB85C \uBD84\uC704\uAE30\uB97C \uB9CC\uB4DC\uB294 \uCABD\uC774\uC5D0\uC694. \uBC1C\uD45C\uB098 \uC0C1\uB2F4\uCC98\uB7FC \uC0AC\uB78C\uC744 \uC0C1\uB300\uD558\uB294 \uC790\uB9AC\uC5D0\uC11C \uD798\uC774 \uB098\uC694.",
        day: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C \uC740\uADFC\uD55C \uB9E4\uB825\uC73C\uB85C \uC791\uC6A9\uD574\uC694. \uB2E4\uB9CC \uB9D0\uD22C\uAC00 \uC138\uAC8C \uB098\uAC00\uBA74 \uAC19\uC740 \uB9E4\uB825\uC774 \uBD80\uB2F4\uC73C\uB85C \uBC14\uB00C\uC5B4\uC694.",
        hour: "\uB9D0\uB144\uC5D0\uB3C4 \uC0AC\uB78C\uC744 \uB044\uB294 \uACB0\uC774 \uB0A8\uC544\uC694. \uB098\uC774 \uB4E4\uC218\uB85D \uB9D0\uD22C\uB97C \uBD80\uB4DC\uB7FD\uAC8C \uC4F0\uBA74 \uC774 \uACB0\uC774 \uC624\uB798 \uAC00\uC694."
      }
    },
    \uC5ED\uB9C8\uC0B4: {
      good: true,
      plain: "\uC6C0\uC9C1\uC5EC\uC57C \uD480\uB9AC\uB294 \uD798",
      desc: "\uD55C\uC790\uB9AC\uC5D0 \uC624\uB798 \uC788\uAE30\uBCF4\uB2E4 \uC62E\uACA8 \uB2E4\uB2D0 \uB54C \uC77C\uC774 \uD480\uB9AC\uB294 \uC790\uB9AC\uC608\uC694. \uC774\uC0AC\uC640 \uCD9C\uC7A5, \uC5EC\uD589\uCC98\uB7FC \uC790\uB9AC\uAC00 \uBC14\uB00C\uB294 \uC77C\uC774 \uC624\uD788\uB824 \uAE30\uD68C\uAC00 \uB3FC\uC694.",
      at: {
        year: "\uC5B4\uB9B4 \uB54C \uC774\uC0AC\uB098 \uC5EC\uD589\uC774 \uC7A6\uC558\uB358 \uC790\uB9AC\uC608\uC694. \uD55C \uACF3\uC5D0 \uC624\uB798 \uBD99\uC5B4 \uC788\uAE30\uBCF4\uB2E4 \uC790\uB9AC\uAC00 \uBC14\uB014 \uB54C \uAE30\uC6B4\uC774 \uC0B4\uC544\uB098\uC694.",
        month: "\uC9C1\uC7A5\uC5D0\uC11C \uD55C\uC790\uB9AC\uC5D0 \uC549\uC544 \uC788\uB294 \uC77C\uBCF4\uB2E4 \uC62E\uACA8 \uB2E4\uB2C8\uB294 \uC77C\uC774 \uC798 \uB9DE\uC544\uC694. \uCD9C\uC7A5\uC774\uB098 \uC774\uB3D9\uC774 \uB9CE\uC740 \uC790\uB9AC\uC5D0\uC11C \uC131\uACFC\uAC00 \uB098\uC694.",
        day: "\uAC00\uAE4C\uC6B4 \uC0AC\uC774\uC5D0\uC11C\uB3C4 \uC801\uB2F9\uD55C \uAC70\uB9AC\uAC00 \uD544\uC694\uD574\uC694. \uBD99\uC5B4 \uC788\uC73C\uBA74 \uB2F5\uB2F5\uD574\uC9C0\uACE0, \uB5A8\uC5B4\uC84C\uB2E4 \uB9CC\uB098\uBA74 \uC624\uD788\uB824 \uAC00\uAE4C\uC6CC\uC838\uC694.",
        hour: "\uB9D0\uB144\uC5D0\uB3C4 \uD55C \uACF3\uC5D0 \uBA38\uBB34\uB974\uAE30\uBCF4\uB2E4 \uC624\uAC00\uB294 \uC0B6\uC774 \uD3B8\uD574\uC694. \uAC70\uC810\uC744 \uD558\uB098 \uC815\uD574\uB450\uB418 \uC790\uC8FC \uC6C0\uC9C1\uC774\uBA74 \uAE30\uC6B4\uC774 \uD480\uB824\uC694."
      }
    },
    \uD654\uAC1C\uC0B4: {
      good: true,
      plain: "\uD63C\uC790 \uD30C\uACE0\uB4DC\uB294 \uD798",
      desc: "\uC0AC\uB78C \uB9CE\uC740 \uC790\uB9AC\uBCF4\uB2E4 \uD63C\uC790 \uBAB0\uC785\uD560 \uB54C \uACB0\uC2E4\uC774 \uB0A8\uB294 \uC790\uB9AC\uC608\uC694. \uC885\uAD50\uC640 \uC608\uC220, \uC5F0\uAD6C\uCC98\uB7FC \uC548\uC73C\uB85C \uAE4A\uC5B4\uC9C0\uB294 \uC77C\uC774 \uC798 \uBD99\uC5B4\uC694.",
      at: {
        year: "\uC5B4\uB9B4 \uB54C \uD63C\uC790 \uBAB0\uC785\uD558\uB294 \uC2DC\uAC04\uC774 \uB9CE\uC558\uC5B4\uC694. \uC0AC\uB78C \uB9CE\uC740 \uC790\uB9AC\uBCF4\uB2E4 \uC790\uAE30 \uBC29\uC5D0\uC11C \uBB54\uAC00\uB97C \uB05D\uB0B4\uB294 \uCABD\uC774\uC5C8\uC8E0.",
        month: "\uC9C1\uC7A5\uC5D0\uC11C \uD63C\uC790 \uAE4A\uAC8C \uD30C\uACE0\uB4DC\uB294 \uC77C\uC774 \uAC15\uD574\uC694. \uB2E4\uB9CC \uACB0\uACFC\uB97C \uD63C\uC790 \uB4E4\uACE0 \uC788\uC73C\uBA74 \uD3C9\uAC00\uB85C \uC774\uC5B4\uC9C0\uC9C0 \uC54A\uC544\uC694.",
        day: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C\uB3C4 \uD63C\uC790\uB9CC\uC758 \uBC29\uC774 \uD544\uC694\uD574\uC694. \uADF8 \uC2DC\uAC04\uC744 \uC774\uD574\uD574 \uC8FC\uB294 \uC0AC\uB78C\uACFC \uC624\uB798 \uAC00\uC694.",
        hour: "\uB9D0\uB144\uC5D0 \uD63C\uC790 \uBAB0\uC785\uD55C \uAC83\uC774 \uACB0\uC2E4\uB85C \uB0A8\uC544\uC694. \uC885\uAD50\uB098 \uC608\uC220, \uC5F0\uAD6C\uCC98\uB7FC \uC548\uC73C\uB85C \uAE4A\uC5B4\uC9C0\uB294 \uC77C\uC774 \uC798 \uBD99\uC5B4\uC694."
      }
    },
    \uC7A5\uC131\uC0B4: {
      good: true,
      plain: "\uD310\uC744 \uB04C\uACE0 \uAC00\uB294 \uD798",
      desc: "\uC5EC\uB7FF\uC774 \uC788\uC744 \uB54C \uC55E\uC5D0 \uC11C\uAC8C \uB418\uB294 \uC790\uB9AC\uC608\uC694. \uB300\uC2E0 \uC55E\uC5D0 \uC11C\uBA74 \uB4A4\uC5D0\uC11C \uB9D0\uC774 \uB098\uC624\uB2C8, \uACF5\uC744 \uB098\uB220\uC57C \uC624\uB798 \uAC00\uC694.",
      at: {
        year: "\uC5B4\uB9B4 \uB54C\uBD80\uD130 \uC55E\uC5D0 \uC11C\uB294 \uC5ED\uD560\uC744 \uB9E1\uC558\uC5B4\uC694. \uD615\uC81C\uB098 \uCE5C\uAD6C \uC0AC\uC774\uC5D0\uC11C\uB3C4 \uC790\uC5F0\uC2A4\uB7FD\uAC8C \uC911\uC2EC\uC774 \uB410\uC8E0.",
        month: "\uC9C1\uC7A5\uC5D0\uC11C \uC5EC\uB7FF\uC744 \uB04C\uACE0 \uAC00\uB294 \uC790\uB9AC\uC5D0 \uC11C\uC694. \uB300\uC2E0 \uC55E\uC5D0 \uC11C\uBA74 \uB4A4\uC5D0\uC11C \uB9D0\uC774 \uB098\uC624\uB2C8 \uACF5\uC744 \uB098\uB220\uC57C \uC624\uB798 \uAC00\uC694.",
        day: "\uAC00\uAE4C\uC6B4 \uC0AC\uC774\uC5D0\uC11C\uB3C4 \uB0B4\uAC00 \uACB0\uC815\uD558\uB294 \uCABD\uC774\uC5D0\uC694. \uC0C1\uB300 \uC758\uACAC\uC744 \uD55C \uBC88 \uB354 \uBB3C\uC73C\uBA74 \uAD00\uACC4\uAC00 \uD6E8\uC52C \uBD80\uB4DC\uB7EC\uC6CC\uC838\uC694.",
        hour: "\uB9D0\uB144\uC5D0 \uD310\uC744 \uB04C\uACE0 \uAC00\uB294 \uC5ED\uD560\uC774 \uB0A8\uC544\uC694. \uB098\uC774 \uB4E4\uC5B4\uC11C\uB3C4 \uB204\uAD70\uAC00\uB97C \uC774\uB044\uB294 \uC790\uB9AC\uAC00 \uC790\uC5F0\uC2A4\uB7FD\uAC8C \uC0DD\uACA8\uC694."
      }
    },
    \uBC18\uC548\uC0B4: {
      good: true,
      plain: "\uC790\uB9AC\uB97C \uC7A1\uC73C\uBA74 \uD3B8\uD574\uC9C0\uB294 \uBCF5",
      desc: "\uD55C\uBC88 \uC790\uB9AC\uB97C \uC7A1\uC73C\uBA74 \uADF8 \uC704\uC5D0\uC11C \uC548\uC815\uB418\uB294 \uC790\uB9AC\uC608\uC694. \uC62E\uAE30\uB294 \uAC83\uBCF4\uB2E4 \uB20C\uB7EC\uC549\uB294 \uCABD\uC774 \uC774\uB4DD\uC774\uC5D0\uC694.",
      at: {
        year: "\uC5B4\uB9B4 \uB54C \uC0B4\uB358 \uC790\uB9AC\uB098 \uC9D1\uC548\uC774 \uB098\uB97C \uC548\uC815\uC2DC\uCF1C \uC92C\uC5B4\uC694. \uB0AF\uC120 \uACF3\uBCF4\uB2E4 \uC775\uC219\uD55C \uACF3\uC5D0\uC11C \uD798\uC774 \uB098\uC694.",
        month: "\uC9C1\uC7A5\uC5D0\uC11C \uC790\uB9AC\uB97C \uC7A1\uC73C\uBA74 \uADF8 \uC704\uC5D0\uC11C \uC548\uC815\uB418\uB294 \uD3B8\uC774\uC5D0\uC694. \uC62E\uAE30\uB294 \uAC83\uBCF4\uB2E4 \uB20C\uB7EC\uC549\uC544 \uAE4A\uC5B4\uC9C0\uB294 \uCABD\uC774 \uC774\uB4DD\uC774\uC5D0\uC694.",
        day: "\uAC00\uAE4C\uC6B4 \uC0AC\uC774\uC5D0\uC11C\uB3C4 \uD55C\uBC88 \uC815\uD55C \uC0AC\uB78C\uACFC \uC624\uB798 \uAC00\uC694. \uC0C8\uB85C \uB9CC\uB098\uAE30\uBCF4\uB2E4 \uC775\uC219\uD55C \uAD00\uACC4\uAC00 \uB098\uB97C \uD3B8\uD558\uAC8C \uD574\uC694.",
        hour: "\uB9D0\uB144\uC5D0 \uC790\uB9AC\uB97C \uC7A1\uC73C\uBA74 \uD3B8\uC548\uD574\uC694. \uC774\uC0AC\uBCF4\uB2E4 \uC815\uCC29\uC774 \uB9DE\uACE0, \uC9D1\uACFC \uC0DD\uD65C \uAE30\uBC18\uC744 \uB2E8\uB2E8\uD788 \uD574\uB450\uBA74 \uC88B\uC544\uC694."
      }
    },
    \uAE08\uC5EC: {
      good: true,
      plain: "\uCC59\uAE40\uC744 \uBC1B\uB294 \uBCF5",
      desc: "\uB0B4\uAC00 \uC544\uAEF4\uB3C4 \uB204\uAC00 \uCC44\uC6CC\uC8FC\uB294 \uC790\uB9AC\uC608\uC694. \uB300\uC2E0 \uADF8\uAC8C \uB2F9\uC5F0\uD574\uC9C0\uBA74 \uBCF5\uC774 \uC904\uC5B4\uB4E4\uC5B4\uC694.",
      at: {
        year: "\uC5B4\uB9B4 \uB54C \uB0B4\uAC00 \uC544\uAEF4\uB3C4 \uB204\uAC00 \uCC44\uC6CC\uC8FC\uB294 \uC790\uB9AC\uC600\uC5B4\uC694. \uD544\uC694\uD55C \uAC83\uC744 \uB9D0 \uC548 \uD574\uB3C4 \uCC59\uACA8\uBC1B\uC740 \uAE30\uC5B5\uC774 \uC788\uC744 \uAC70\uC608\uC694.",
        month: "\uC9C1\uC7A5\uC5D0\uC11C \uBCF5\uC9C0\uB098 \uC9C0\uC6D0\uC774 \uC798 \uBD99\uC5B4\uC694. \uC870\uAC74\uC744 \uC54C\uC544\uBCF4\uACE0 \uCC59\uAE30\uB294 \uC0AC\uB78C\uC774 \uB418\uBA74 \uB354 \uB9CE\uC774 \uBC1B\uC544\uC694.",
        day: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC774 \uB098\uB97C \uCC59\uACA8\uC8FC\uB294 \uD3B8\uC774\uC5D0\uC694. \uB2E4\uB9CC \uB2F9\uC5F0\uD574\uC9C0\uBA74 \uADF8 \uBCF5\uC774 \uC904\uC5B4\uB4DC\uB2C8 \uACE0\uB9D9\uB2E4\uB294 \uB9D0\uC744 \uC544\uB07C\uC9C0 \uB9C8\uC138\uC694.",
        hour: "\uB9D0\uB144\uC5D0 \uCC59\uAE40\uC744 \uBC1B\uB294 \uC790\uB9AC\uC608\uC694. \uBBF8\uB9AC \uC0AC\uB78C\uC744 \uB0A8\uACA8\uB450\uBA74 \uB298 \uB204\uAD70\uAC00 \uC190\uC744 \uB0B4\uBC00\uC5B4\uC694."
      }
    },
    \uC591\uC778\uC0B4: {
      good: false,
      plain: "\uCE7C\uC744 \uC954 \uAE30\uC138",
      desc: "\uACB0\uB2E8\uC774 \uBE60\uB974\uACE0 \uBC00\uC5B4\uBD99\uC774\uB294 \uD798\uC774 \uC13C \uC790\uB9AC\uC608\uC694. \uADF8 \uD798\uC744 \uC77C\uC5D0 \uC4F0\uBA74 \uD798\uC774 \uB418\uACE0, \uC0AC\uB78C\uC5D0\uAC8C \uC4F0\uBA74 \uC0AC\uB78C\uC774 \uC0C1\uD574\uC694.",
      at: {
        year: "\uC5B4\uB9B4 \uB54C\uBD80\uD130 \uACB0\uB2E8\uC774 \uBE60\uB974\uACE0 \uBC00\uC5B4\uBD99\uC774\uB294 \uD798\uC774 \uC788\uC5C8\uC5B4\uC694. \uC717\uC0AC\uB78C\uACFC \uBD80\uB52A\uD78C \uAE30\uC5B5\uB3C4 \uD55C \uBC88\uCBE4 \uC788\uC744 \uAC70\uC608\uC694.",
        month: "\uC9C1\uC7A5\uC5D0\uC11C \uACB0\uB2E8\uC774 \uD544\uC694\uD55C \uC790\uB9AC\uC5D0\uC11C \uC55E\uC5D0 \uC11C\uC694. \uADF8 \uD798\uC744 \uC77C\uC5D0 \uC4F0\uBA74 \uD798\uC774 \uB418\uACE0, \uC0AC\uB78C\uC5D0\uAC8C \uC4F0\uBA74 \uC0AC\uB78C\uC774 \uC0C1\uD574\uC694.",
        day: "\uAC00\uAE4C\uC6B4 \uC0AC\uC774\uC5D0\uC11C \uB9D0\uC774 \uCE7C\uCC98\uB7FC \uB098\uAC08 \uB54C\uAC00 \uC788\uC5B4\uC694. \uB9DE\uB294 \uB9D0\uB3C4 \uB9D0\uB05D\uC744 \uBD80\uB4DC\uB7FD\uAC8C \uD558\uBA74 \uD3C9\uAC00\uAC00 \uB2EC\uB77C\uC838\uC694.",
        hour: "\uB9D0\uB144\uC5D0\uB3C4 \uACB0\uB2E8\uC774 \uBE60\uB978 \uD3B8\uC774\uC5D0\uC694. \uAE09\uD558\uAC8C \uC790\uB974\uBA74 \uC815\uB9AC\uD560 \uAC83\uC744 \uB193\uCE58\uB2C8 \uB9C8\uBB34\uB9AC\uB294 \uCC9C\uCC9C\uD788 \uD558\uC138\uC694."
      }
    },
    \uD604\uCE68\uC0B4: {
      good: false,
      plain: "\uB05D\uC774 \uBFB0\uC871\uD55C \uB9D0\uD22C",
      desc: "\uC815\uD655\uD558\uC9C0\uB9CC \uD55C\uB9C8\uB514\uAC00 \uC138\uAC8C \uB4E4\uC5B4\uAC00\uB294 \uC790\uB9AC\uC608\uC694. \uB9DE\uB294 \uB9D0\uB3C4 \uB9D0\uB05D\uB9CC \uBD80\uB4DC\uB7FD\uAC8C \uD558\uBA74 \uD3C9\uAC00\uAC00 \uB2EC\uB77C\uC838\uC694.",
      at: {
        year: "\uC5B4\uB9B4 \uB54C \uB9D0\uC774 \uACE7\uC544\uC11C \uC5B4\uB978\uB4E4\uC774 \uB2F9\uD669\uD55C \uC801\uC774 \uC788\uC5B4\uC694. \uCCAB\uC778\uC0C1\uC774 \uB610\uB837\uD558\uACE0 \uC815\uD655\uD574 \uBCF4\uC5EC\uC694.",
        month: "\uC9C1\uC7A5\uC5D0\uC11C \uC815\uD655\uD55C \uD55C\uB9C8\uB514\uB85C \uC77C\uC744 \uC815\uB9AC\uD574\uC694. \uB300\uC2E0 \uB9D0\uB05D\uC774 \uBFB0\uC871\uD558\uBA74 \uAC19\uC740 \uB0B4\uC6A9\uB3C4 \uB2E4\uB974\uAC8C \uB4E4\uB824\uC694.",
        day: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C \uD55C\uB9C8\uB514\uAC00 \uC138\uAC8C \uAF42\uD600\uC694. \uC815\uD655\uD55C \uAC83\uACFC \uB530\uB73B\uD55C \uAC83\uC740 \uB530\uB85C \uCC59\uACA8\uC57C \uD574\uC694.",
        hour: "\uB9D0\uB144\uC5D0\uB3C4 \uB9D0\uC774 \uC815\uD655\uD574\uC694. \uAE30\uB85D\uC73C\uB85C \uB0A8\uAE30\uB294 \uCABD\uC5D0 \uC4F0\uBA74 \uADF8 \uC815\uD655\uD568\uC774 \uADF8\uB300\uB85C \uBB34\uAE30\uAC00 \uB3FC\uC694."
      }
    },
    \uB9DD\uC2E0\uC0B4: {
      good: false,
      plain: "\uB4DC\uB7EC\uB098\uC11C \uBD80\uB52A\uD788\uB294 \uC790\uB9AC",
      desc: "\uC55E\uC5D0 \uB098\uC11C\uBA74 \uC2DC\uC120\uC774 \uBAB0\uB9AC\uB294 \uC790\uB9AC\uC608\uC694. \uC798\uD558\uBA74 \uD06C\uAC8C \uCE6D\uCC2C\uBC1B\uACE0, \uC2E4\uC218\uD558\uBA74 \uD06C\uAC8C \uB4DC\uB7EC\uB098\uC694.",
      at: {
        year: "\uC5B4\uB9B4 \uB54C \uB208\uC5D0 \uB744\uC5B4\uC11C \uCE6D\uCC2C\uB3C4 \uC2E4\uC218\uB3C4 \uD06C\uAC8C \uB4DC\uB7EC\uB0AC\uC5B4\uC694. \uCCAB\uC778\uC0C1\uC774 \uD654\uB824\uD558\uAC70\uB098 \uAC15\uD55C \uD3B8\uC774\uC5D0\uC694.",
        month: "\uC9C1\uC7A5\uC5D0\uC11C \uC55E\uC5D0 \uB098\uC11C\uBA74 \uC2DC\uC120\uC774 \uBAB0\uB824\uC694. \uC798\uD558\uBA74 \uD06C\uAC8C \uCE6D\uCC2C\uBC1B\uACE0, \uC2E4\uC218\uD558\uBA74 \uD06C\uAC8C \uB4DC\uB7EC\uB098\uB294 \uC790\uB9AC\uC8E0.",
        day: "\uAC00\uAE4C\uC6B4 \uC0AC\uC774\uC5D0\uC11C \uB0B4 \uC77C\uC774 \uBC16\uC73C\uB85C \uC0C8\uAE30 \uC26C\uC6CC\uC694. \uB9D0\uC744 \uC544\uB07C\uBA74 \uAD00\uACC4\uAC00 \uD3B8\uD574\uC838\uC694.",
        hour: "\uB9D0\uB144\uC5D0 \uC774\uB984\uC774 \uB4DC\uB7EC\uB098\uB294 \uC77C\uC774 \uC788\uC5B4\uC694. \uC55E\uC5D0 \uC11C\uB294 \uC790\uB9AC\uB97C \uC77C\uBD80\uB7EC \uACE0\uB974\uBA74 \uC624\uD788\uB824 \uC798 \uD480\uB824\uC694."
      }
    },
    \uC721\uD574\uC0B4: {
      good: false,
      plain: "\uC911\uAC04\uC5D0 \uB04A\uAE30\uB294 \uC790\uB9AC",
      desc: "\uC77C\uC774 \uB05D\uAE4C\uC9C0 \uC548 \uAC00\uACE0 \uD55C \uBC88\uC529 \uAC78\uB9AC\uB294 \uC790\uB9AC\uC608\uC694. \uB9C8\uBB34\uB9AC \uB2E8\uACC4\uC5D0\uC11C \uD55C \uBC88 \uB354 \uD655\uC778\uD558\uBA74 \uB300\uBD80\uBD84 \uB118\uC5B4\uAC00\uC694.",
      at: {
        year: "\uC5B4\uB9B4 \uB54C \uC9D1\uC548\uC77C\uC5D0 \uD55C \uBC88\uC529 \uAC78\uB9B0 \uAE30\uC5B5\uC774 \uC788\uC5B4\uC694. \uC2DC\uC791\uC740 \uC88B\uC740\uB370 \uC911\uAC04\uC5D0 \uBA48\uCD98 \uC77C\uC774 \uC788\uC5C8\uC744 \uAC70\uC608\uC694.",
        month: "\uC9C1\uC7A5\uC5D0\uC11C \uC77C\uC774 \uB9C8\uBB34\uB9AC \uB2E8\uACC4\uC5D0\uC11C \uD55C \uBC88\uC529 \uAC78\uB824\uC694. \uB9C8\uC9C0\uB9C9 \uD655\uC778\uC744 \uD55C \uBC88 \uB354 \uD558\uBA74 \uB300\uBD80\uBD84 \uB118\uC5B4\uAC00\uC694.",
        day: "\uAC00\uAE4C\uC6B4 \uC0AC\uC774\uC5D0\uC11C \uC57D\uC18D\uC774 \uC5B4\uAE0B\uB098\uAE30 \uC26C\uC6CC\uC694. \uC2DC\uAC04\uACFC \uC7A5\uC18C\uB294 \uD55C \uBC88 \uB354 \uD655\uC778\uD558\uB294 \uAC8C \uC88B\uC544\uC694.",
        hour: "\uB9D0\uB144\uC5D0\uB3C4 \uB9C8\uBB34\uB9AC\uC5D0\uC11C \uAC78\uB9AC\uB294 \uC77C\uC774 \uC788\uC5B4\uC694. \uB05D\uAE4C\uC9C0 \uD655\uC778\uD558\uB294 \uC2B5\uAD00 \uD558\uB098\uAC00 \uC774 \uC790\uB9AC\uB97C \uB36E\uC5B4\uC694."
      }
    },
    \uAD34\uAC15: {
      good: false,
      plain: "\uC13C \uAE30\uC6B4\uC758 \uC591\uB0A0",
      desc: "\uAE30\uC138\uAC00 \uC138\uC11C \uBC00\uC5B4\uBD99\uC774\uB294 \uD798\uC774 \uD06C\uC9C0\uB9CC, \uAEBE\uC77C \uB54C\uB3C4 \uD06C\uAC8C \uAEBE\uC5EC\uC694. \uC18D\uB3C4\uB97C \uC870\uC808\uD558\uB294 \uAC8C \uAD00\uAC74\uC774\uC5D0\uC694.",
      at: {
        year: "\uC5B4\uB9B4 \uB54C\uBD80\uD130 \uAE30\uC138\uAC00 \uC138\uC11C \uC27D\uAC8C \uC548 \uAEBE\uC600\uC5B4\uC694. \uC9D1\uC548\uC5D0\uC11C\uB3C4 \uB0B4 \uB73B\uC744 \uAD7D\uD788\uC9C0 \uC54A\uC558\uC744 \uAC70\uC608\uC694.",
        month: "\uC9C1\uC7A5\uC5D0\uC11C \uBC00\uC5B4\uBD99\uC774\uB294 \uD798\uC774 \uD070 \uC790\uB9AC\uC608\uC694. \uD06C\uAC8C \uC131\uCDE8\uD558\uC9C0\uB9CC \uAEBE\uC77C \uB54C\uB3C4 \uD06C\uAC8C \uAEBE\uC774\uB2C8 \uC18D\uB3C4\uB97C \uC870\uC808\uD558\uC138\uC694.",
        day: "\uAC00\uAE4C\uC6B4 \uC0AC\uC774\uC5D0\uC11C \uAE30\uC138\uAC00 \uC138\uAC8C \uB098\uAC00\uC694. \uC774\uAE30\uB824\uB294 \uC21C\uAC04 \uAD00\uACC4\uAC00 \uC0C1\uD55C\uB2E4\uB294 \uAC78 \uAE30\uC5B5\uD558\uBA74 \uD3B8\uD574\uC838\uC694.",
        hour: "\uB9D0\uB144\uC5D0\uB3C4 \uAE30\uC138\uAC00 \uB0A8\uC544\uC694. \uADF8 \uD798\uC744 \uC6B4\uB3D9\uC774\uB098 \uCDE8\uBBF8\uB85C \uB3CC\uB9AC\uBA74 \uBAB8\uACFC \uB9C8\uC74C\uC774 \uAC19\uC774 \uD480\uB824\uC694."
      }
    },
    \uACE0\uC2E0: {
      good: false,
      plain: "\uD63C\uC790 \uC788\uB294 \uC2DC\uAC04\uC774 \uD544\uC694\uD55C \uC790\uB9AC",
      desc: "\uBD90\uBE44\uB294 \uC790\uB9AC\uBCF4\uB2E4 \uD63C\uC790 \uC815\uB9AC\uD558\uB294 \uC2DC\uAC04\uC5D0\uC11C \uB2F5\uC774 \uB098\uC640\uC694. \uC678\uB85C\uC6C0\uC774\uB77C\uAE30\uBCF4\uB2E4 \uB0B4 \uBC29\uC774 \uD544\uC694\uD55C \uACB0\uC774\uC5D0\uC694.",
      at: {
        year: "\uC5B4\uB9B4 \uB54C \uD63C\uC790 \uC788\uB294 \uC2DC\uAC04\uC774 \uB9CE\uC558\uC5B4\uC694. \uC0AC\uB78C\uB4E4 \uC0AC\uC774\uC5D0\uC11C\uB3C4 \uD55C \uBC1C \uBB3C\uB7EC\uB098 \uC788\uC5C8\uB358 \uAE30\uC5B5\uC774 \uC788\uC744 \uAC70\uC608\uC694.",
        month: "\uC9C1\uC7A5\uC5D0\uC11C \uD63C\uC790 \uD558\uB294 \uC77C\uC774 \uD3B8\uD574\uC694. \uB2E4\uB9CC \uD611\uC5C5\uC774 \uD544\uC694\uD55C \uC790\uB9AC\uC5D0\uC11C\uB294 \uBA3C\uC800 \uB9D0\uC744 \uAEBC\uB0B4\uC57C \uD574\uC694.",
        day: "\uAC00\uAE4C\uC6B4 \uC0AC\uC774\uC5D0\uC11C\uB3C4 \uD63C\uC790\uB9CC\uC758 \uC2DC\uAC04\uC774 \uD544\uC694\uD574\uC694. \uADF8\uAC78 \uC774\uD574\uD574 \uC8FC\uB294 \uC0AC\uB78C\uACFC \uC624\uB798 \uAC00\uC694.",
        hour: "\uB9D0\uB144\uC5D0 \uD63C\uC790 \uC815\uB9AC\uD558\uB294 \uC2DC\uAC04\uC774 \uB9CE\uC544\uC694. \uC678\uB85C\uC6C0\uC774\uB77C\uAE30\uBCF4\uB2E4 \uB0B4 \uBC29\uC774 \uD544\uC694\uD55C \uACB0\uC774\uB2C8 \uCDE8\uBBF8\uB97C \uD558\uB098 \uBD99\uC5EC\uB450\uC138\uC694."
      }
    },
    \uACFC\uC219: {
      good: false,
      plain: "\uD63C\uC790 \uACB0\uC815\uD558\uB294 \uC790\uB9AC",
      desc: "\uAC19\uC774 \uC815\uD558\uAE30\uBCF4\uB2E4 \uB0B4\uAC00 \uC815\uD560 \uB54C \uD3B8\uD55C \uC790\uB9AC\uC608\uC694. \uB300\uC2E0 \uB9D0\uC744 \uC544\uB07C\uBA74 \uC0AC\uB78C\uC774 \uC11C\uC6B4\uD574\uD574\uC694.",
      at: {
        year: "\uC5B4\uB9B4 \uB54C \uC5B4\uB978\uB4E4 \uC0AC\uC774\uC5D0\uC11C \uD63C\uC790 \uACB0\uB860\uC744 \uB0B4\uB9AC\uB294 \uC544\uC774\uC600\uC5B4\uC694. \uB9D0\uC5C6\uC774 \uD310\uB2E8\uD558\uB294 \uC2B5\uAD00\uC774 \uC5EC\uAE30\uC11C \uC0DD\uACBC\uC5B4\uC694.",
        month: "\uC9C1\uC7A5\uC5D0\uC11C \uAC19\uC774 \uC815\uD558\uAE30\uBCF4\uB2E4 \uB0B4\uAC00 \uC815\uD560 \uB54C \uD3B8\uD574\uC694. \uB300\uC2E0 \uD63C\uC790 \uC815\uD55C \uC77C\uC740 \uC911\uAC04\uC5D0 \uD55C \uBC88 \uACF5\uC720\uD574\uC57C \uD574\uC694.",
        day: "\uAC00\uAE4C\uC6B4 \uC0AC\uC774\uC5D0\uC11C \uB9D0\uC744 \uC544\uB07C\uBA74 \uC0C1\uB300\uAC00 \uC11C\uC6B4\uD574\uD574\uC694. \uACB0\uC815\uC740 \uB0B4\uAC00 \uD558\uB418 \uC774\uC720\uB294 \uB9D0\uD574\uC8FC\uC138\uC694.",
        hour: "\uB9D0\uB144\uC5D0 \uD63C\uC790 \uACB0\uC815\uD558\uB294 \uC790\uB9AC\uAC00 \uB0A8\uC544\uC694. \uBBF8\uB9AC \uB9D0\uD574\uB450\uB294 \uC2B5\uAD00\uC774 \uC774 \uC790\uB9AC\uB97C \uBD80\uB4DC\uB7FD\uAC8C \uB9CC\uB4E4\uC5B4\uC694."
      }
    },
    \uADC0\uBB38: {
      good: false,
      plain: "\uCD09\uC774 \uC608\uBBFC\uD55C \uC790\uB9AC",
      desc: "\uB0A8\uB4E4\uC774 \uBABB \uB290\uB07C\uB294 \uAC78 \uBA3C\uC800 \uB290\uB07C\uB294 \uC790\uB9AC\uC608\uC694. \uCD09\uC774 \uC88B\uC740 \uB300\uC2E0 \uC0DD\uAC01\uC774 \uB9CE\uC544\uC838 \uC7A0\uC774 \uC595\uC544\uC9C0\uAE30 \uC26C\uC6CC\uC694.",
      at: {
        year: "\uC5B4\uB9B4 \uB54C \uB0A8\uB4E4\uC774 \uBABB \uB290\uB07C\uB294 \uAC78 \uBA3C\uC800 \uB290\uAF08\uC5B4\uC694. \uADF8\uB798\uC11C \uD63C\uC790 \uAC81\uC774 \uB9CE\uAC70\uB098 \uB208\uCE58\uAC00 \uBE68\uB790\uC744 \uAC70\uC608\uC694.",
        month: "\uC9C1\uC7A5\uC5D0\uC11C \uCD09\uC774 \uC88B\uC544 \uBA3C\uC800 \uC54C\uC544\uCC44\uC694. \uB2E4\uB9CC \uC0DD\uAC01\uC774 \uB9CE\uC544\uC838 \uACB0\uC815\uC744 \uBBF8\uB8E8\uAE30 \uC26C\uC6B0\uB2C8 \uD55C \uBC88 \uC815\uD558\uBA74 \uBBF8\uB8E8\uC9C0 \uB9C8\uC138\uC694.",
        day: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC758 \uAE30\uBD84 \uBCC0\uD654\uB97C \uBA3C\uC800 \uC54C\uC544\uCC44\uC694. \uD63C\uC790 \uD574\uC11D\uD558\uC9C0 \uB9D0\uACE0 \uBB3C\uC5B4\uBCF4\uBA74 \uC624\uD574\uAC00 \uC904\uC5B4\uB4E4\uC5B4\uC694.",
        hour: "\uB9D0\uB144\uC5D0 \uC0DD\uAC01\uC774 \uAE4A\uC5B4\uC838 \uC7A0\uC774 \uC595\uC544\uC9C0\uAE30 \uC26C\uC6CC\uC694. \uC790\uAE30 \uC804\uC5D0 \uC815\uB9AC\uD558\uB294 \uC2DC\uAC04\uC744 \uB450\uBA74 \uD6E8\uC52C \uD3B8\uD574\uC838\uC694."
      }
    },
    \uBC31\uD638: {
      good: false,
      plain: "\uAE09\uD558\uAC8C \uD130\uC9C0\uB294 \uAE30\uC138",
      desc: "\uD3C9\uC18C\uC5D4 \uC870\uC6A9\uD55C\uB370 \uACB0\uC815\uC801\uC778 \uC21C\uAC04\uC5D0 \uD06C\uAC8C \uB098\uAC00\uB294 \uC790\uB9AC\uC608\uC694. \uADF8 \uD798\uC744 \uC6B4\uB3D9\uC774\uB098 \uC77C\uC5D0 \uC4F0\uBA74 \uC798 \uD480\uB824\uC694.",
      at: {
        year: "\uC5B4\uB9B4 \uB54C \uBAB8\uC73C\uB85C \uBD80\uB52A\uD788\uB294 \uC77C\uC774 \uC788\uC5C8\uC5B4\uC694. \uD3C9\uC18C\uC5D4 \uC870\uC6A9\uD55C\uB370 \uACB0\uC815\uC801\uC778 \uC21C\uAC04\uC5D0 \uD06C\uAC8C \uB098\uAC00\uB294 \uC544\uC774\uC600\uC8E0.",
        month: "\uC9C1\uC7A5\uC5D0\uC11C \uAE09\uD55C \uC21C\uAC04\uC5D0 \uD06C\uAC8C \uB098\uAC00\uB294 \uC790\uB9AC\uC608\uC694. \uADF8 \uD798\uC744 \uC77C\uC774\uB098 \uC6B4\uB3D9\uC5D0 \uC4F0\uBA74 \uC798 \uD480\uB824\uC694.",
        day: "\uAC00\uAE4C\uC6B4 \uC0AC\uC774\uC5D0\uC11C \uAC10\uC815\uC774 \uAE09\uD558\uAC8C \uD130\uC9C8 \uB54C\uAC00 \uC788\uC5B4\uC694. \uB9D0\uBCF4\uB2E4 \uBAB8\uC744 \uBA3C\uC800 \uC6C0\uC9C1\uC5EC \uD480\uBA74 \uB35C \uC0C1\uD574\uC694.",
        hour: "\uB9D0\uB144\uC5D0 \uAE09\uD558\uAC8C \uD130\uC9C0\uB294 \uC77C\uC774 \uD55C \uBC88\uC529 \uC788\uC5B4\uC694. \uADF8 \uAE30\uC138\uB97C \uCDE8\uBBF8\uB098 \uC6B4\uB3D9\uC73C\uB85C \uB3CC\uB824\uB450\uBA74 \uC548\uC804\uD574\uC694."
      }
    }
  };
  var GONGMANG = {
    metaphor: "\uC774\uC0AC \uC628 \uC9D1\uC5D0 \uC544\uC9C1 \uAC00\uAD6C\uAC00 \uC548 \uB4E4\uC5B4\uAC04 \uBC29\uC774 \uD558\uB098 \uC788\uB294 \uAC83\uACFC \uAC19\uC544\uC694. \uBABB \uC4F0\uB294 \uBC29\uC774 \uC544\uB2C8\uB77C, \uB0A8\uC774 \uB193\uC544\uB454 \uAC00\uAD6C\uBCF4\uB2E4 \uB0B4\uAC00 \uACE0\uB978 \uAC83\uC73C\uB85C \uCC44\uC6CC\uC57C \uD3B8\uD55C \uBC29\uC774\uC8E0.",
    desc: "\uB124 \uC0AC\uC8FC\uD310\uC5D0\uC11C \uAE30\uC6B4\uC774 \uC0B4\uC9DD \uBE44\uCF1C\uB09C \uB450 \uCE78\uC774\uC5D0\uC694. \uC774 \uC790\uB9AC\uC5D0\uC11C\uB294 \uB0A8\uC758 \uAE30\uC900\uC744 \uB530\uB77C\uAC00\uB294 \uC77C\uC774 \uC798 \uC548 \uD480\uB9AC\uACE0, \uB0B4\uAC00 \uACE0\uB978 \uAC83\uC73C\uB85C \uCC44\uC6B8 \uB54C \uC624\uD788\uB824 \uD3B8\uD574\uC838\uC694. \uB098\uC05C \uC790\uB9AC\uAC00 \uC544\uB2C8\uB77C \uBE44\uC6CC\uB454 \uC790\uB9AC\uB77C\uACE0 \uBCF4\uBA74 \uB3FC\uC694.",
    how: [
      "\uC5EC\uAE30\uB294 \uC5B5\uC9C0\uB85C \uCC44\uC6B0\uAE30\uBCF4\uB2E4 \uBE44\uC6CC\uB450\uB294 \uD3B8\uC774 \uD3B8\uD574\uC694. \uB0A8\uC774 \uAE30\uB300\uD558\uB294 \uBAA8\uC591\uC744 \uB9DE\uCD94\uB824 \uC560\uC4F0\uBA74 \uC624\uD788\uB824 \uC190\uD574\uAC00 \uB098\uC694.",
      "\uC774 \uC790\uB9AC\uC5D0 \uAC78\uB9B0 \uC57D\uC18D\uC740 \uC0C8\uB85C \uD06C\uAC8C \uC7A1\uAE30\uBCF4\uB2E4, \uC774\uBBF8 \uC7A1\uD78C \uAC83\uC744 \uC9C0\uD0A4\uB294 \uCABD\uC774 \uC548\uC804\uD574\uC694.",
      "\uBE44\uC5B4 \uC788\uC5B4\uB3C4 \uB2E4\uB978 \uC138 \uC790\uB9AC\uC5D0\uC11C \uAE30\uC6B4\uC774 \uB3CC\uC544\uC640\uC694. \uD55C \uCE78\uB9CC \uBCF4\uACE0 \uD310\uB2E8\uD558\uC9C0 \uB9D0\uACE0 \uC804\uCCB4\uB97C \uAC19\uC774 \uBCF4\uC138\uC694."
    ],
    areas: {
      year: {
        label: "\uCD08\uB144 \xB7 \uC717\uC0AC\uB78C",
        what: "\uC5B4\uB9B4 \uB54C \uAE30\uB300\uD588\uB358 \uAC83, \uBD80\uBAA8\uB098 \uC717\uC0AC\uB78C\uC5D0\uAC8C \uBC1B\uC740 \uC790\uB9AC\uAC00 \uC0B4\uC9DD \uBE44\uC5B4 \uC788\uC5B4\uC694.",
        how: "\uC9D1\uC548\uC774\uB098 \uC717\uC0AC\uB78C\uC5D0\uAC8C \uAE30\uB300\uB294 \uC77C\uC740 \uD06C\uAC8C \uAE30\uB300\uD558\uC9C0 \uB9D0\uACE0 \uB0B4\uAC00 \uBA3C\uC800 \uC11C\uB294 \uCABD\uC774 \uD3B8\uD574\uC694. \uADF8 \uB300\uC2E0 \uB0B4\uAC00 \uB9CC\uB4E0 \uC2E0\uB8B0\uB294 \uC624\uB798 \uAC00\uC694."
      },
      month: {
        label: "\uC77C \xB7 \uC9C1\uC7A5",
        what: "\uC9C1\uC7A5\uC5D0\uC11C \uC8FC\uC5B4\uC9C4 \uC790\uB9AC\uB098 \uADDC\uCE59\uC774 \uB0B4 \uD3B8\uC73C\uB85C \uB531 \uB9DE\uC544\uB5A8\uC5B4\uC9C0\uC9C0\uB294 \uC54A\uC544\uC694.",
        how: "\uC870\uC9C1\uC758 \uAE30\uB300\uC5D0 \uB098\uB97C \uB2E4 \uB9DE\uCD94\uAE30\uBCF4\uB2E4 \uB0B4\uAC00 \uC798\uD558\uB294 \uC77C \uD558\uB098\uB97C \uC815\uD574 \uBBF8\uB294 \uCABD\uC774 \uB9DE\uC544\uC694. \uC774\uC9C1\uC774\uB098 \uBD80\uC11C \uC774\uB3D9\uC740 \uB0A8\uC758 \uAD8C\uC720\uBCF4\uB2E4 \uB0B4 \uAE30\uC900\uC73C\uB85C \uACE0\uB974\uC138\uC694."
      },
      day: {
        label: "\uB098 \xB7 \uBC30\uC6B0\uC790",
        what: "\uAC00\uAE4C\uC6B4 \uAD00\uACC4\uC5D0\uC11C \uC0C1\uB300\uAC00 \uB098\uB97C \uB2E4 \uCC44\uC6CC\uC8FC\uC9C0\uB294 \uC54A\uC544\uC694. \uADF8\uAC8C \uC774 \uC790\uB9AC\uC758 \uACB0\uC774\uC5D0\uC694.",
        how: "\uBC30\uC6B0\uC790\uB098 \uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C \uB2E4 \uAE30\uB300\uC9C0 \uB9D0\uACE0, \uB0B4 \uBC29\uACFC \uB0B4 \uC2DC\uAC04\uC744 \uB530\uB85C \uB450\uC138\uC694. \uADF8 \uC5EC\uBC31\uC774 \uC624\uD788\uB824 \uAD00\uACC4\uB97C \uD3B8\uD558\uAC8C \uB9CC\uB4E4\uC5B4\uC694."
      },
      hour: {
        label: "\uB9D0\uB144 \xB7 \uACB0\uC2E4",
        what: "\uB9D0\uB144\uC758 \uACB0\uC2E4\uC774\uB098 \uC790\uB140 \uCABD\uC5D0\uC11C \uAE30\uB300\uD55C \uB9CC\uD07C \uCC44\uC6CC\uC9C0\uC9C0 \uC54A\uB294 \uC790\uB9AC\uC608\uC694.",
        how: "\uB9D0\uB144\uC744 \uB0A8\uC5D0\uAC8C \uAE30\uB300\uAE30\uBCF4\uB2E4 \uB0B4\uAC00 \uC990\uAE38 \uAC83\uC744 \uC9C0\uAE08\uBD80\uD130 \uB9CC\uB4E4\uC5B4\uB450\uC138\uC694. \uC790\uB140\uC5D0\uAC8C \uBC14\uB77C\uB294 \uAC83\uB3C4 \uD55C \uBC1C\uC9DD \uB0B4\uB824\uB193\uC73C\uBA74 \uAD00\uACC4\uAC00 \uD3B8\uD574\uC838\uC694."
      },
      none: {
        label: "\uC790\uB9AC \uBC16",
        what: "\uBE44\uC5B4 \uC788\uB294 \uB450 \uAE00\uC790\uAC00 \uB124 \uAE30\uB465\uC5D0\uB294 \uC9C1\uC811 \uC549\uC9C0 \uC54A\uC558\uC5B4\uC694. \uADF8\uB798\uC11C \uD2B9\uC815 \uC601\uC5ED\uBCF4\uB2E4 \uC804\uCCB4\uC5D0 \uC605\uAC8C \uC791\uC6A9\uD574\uC694.",
        how: "\uC911\uC694\uD55C \uACB0\uC815\uC744 \uB0A8\uC5D0\uAC8C \uB9E1\uAE30\uAE30\uBCF4\uB2E4 \uB0B4\uAC00 \uD55C \uBC88 \uB354 \uD655\uC778\uD558\uB294 \uC815\uB3C4\uB85C\uB9CC \uB300\uD558\uBA74 \uCDA9\uBD84\uD574\uC694."
      }
    }
  };
  var YONGSIN = {
    \uBAA9: {
      plain: "\uB098\uBB34 \uAE30\uC6B4",
      why: "\uB124 \uC0AC\uC8FC\uAC00 \uBA48\uCDB0 \uC788\uC744 \uB54C \uC55E\uC73C\uB85C \uBED7\uAC8C \uD574\uC8FC\uB294 \uAE30\uC6B4\uC774\uC5D0\uC694. \uC0C8\uB85C \uC2DC\uC791\uD558\uACE0 \uAD00\uACC4\uB97C \uB113\uD788\uB294 \uCABD\uC774 \uB098\uB97C \uC0B4\uB824\uC694.",
      how: ["\uC544\uCE68\uC5D0 \uBC16\uC73C\uB85C \uB098\uAC00 \uAC77\uAE30", "\uC548 \uD574\uBCF8 \uAC70 \uD558\uB098\uC529 \uC2DC\uB3C4\uD558\uAE30", "\uD654\uCD08 \uD558\uB098 \uD0A4\uC6B0\uAE30"]
    },
    \uD654: {
      plain: "\uBD88 \uAE30\uC6B4",
      why: "\uB124 \uC0AC\uC8FC\uAC00 \uAC00\uB77C\uC549\uC544 \uC788\uC744 \uB54C \uC628\uB3C4\uB97C \uC62C\uB824\uC8FC\uB294 \uAE30\uC6B4\uC774\uC5D0\uC694. \uB4DC\uB7EC\uB0B4\uACE0 \uB9D0\uD558\uB294 \uCABD\uC774 \uB098\uB97C \uC0B4\uB824\uC694.",
      how: ["\uC88B\uC740 \uB9D0\uC744 \uC18C\uB9AC \uB0B4\uC5B4 \uD558\uAE30", "\uD587\uBCD5 \uD55C \uBC88 \uCB10\uAE30", "\uC0AC\uB78C \uB9CE\uC740 \uC790\uB9AC\uC5D0 \uC77C\uBD80\uB7EC \uB098\uAC00\uAE30"]
    },
    \uD1A0: {
      plain: "\uD759 \uAE30\uC6B4",
      why: "\uB124 \uC0AC\uC8FC\uAC00 \uD754\uB4E4\uB9B4 \uB54C \uC911\uC2EC\uC744 \uC7A1\uC544\uC8FC\uB294 \uAE30\uC6B4\uC774\uC5D0\uC694. \uC0DD\uD65C\uC744 \uACE0\uC815\uD558\uB294 \uCABD\uC774 \uB098\uB97C \uC0B4\uB824\uC694.",
      how: ["\uC815\uD574\uC9C4 \uC2DC\uAC04\uC5D0 \uBC25 \uBA39\uAE30", "\uC57D\uC18D\uC740 \uCE98\uB9B0\uB354\uC5D0 \uC801\uC5B4\uB450\uAE30", "\uC0AC\uB294 \uB3D9\uB124 \uD55C \uBC14\uD034 \uB3CC\uAE30"]
    },
    \uAE08: {
      plain: "\uC1E0 \uAE30\uC6B4",
      why: "\uB124 \uC0AC\uC8FC\uAC00 \uBC8C\uC5EC\uB193\uAE30\uB9CC \uD560 \uB54C \uB05D\uC744 \uB9FA\uAC8C \uD574\uC8FC\uB294 \uAE30\uC6B4\uC774\uC5D0\uC694. \uC815\uB9AC\uD558\uACE0 \uB04A\uB294 \uCABD\uC774 \uB098\uB97C \uC0B4\uB824\uC694.",
      how: ["\uCC45\uC0C1 \uC704\uBD80\uD130 \uC815\uB9AC\uD558\uAE30", "\uC548 \uC4F0\uB294 \uBB3C\uAC74 \uD558\uB098 \uBC84\uB9AC\uAE30", "\uD560 \uC77C\uC744 \uC21C\uC11C\uB300\uB85C \uC801\uAE30"]
    },
    \uC218: {
      plain: "\uBB3C \uAE30\uC6B4",
      why: "\uB124 \uC0AC\uC8FC\uAC00 \uB9C8\uB97C \uB54C \uCC44\uC6CC\uC8FC\uB294 \uAE30\uC6B4\uC774\uC5D0\uC694. \uC26C\uACE0 \uC77D\uB294 \uCABD\uC774 \uB098\uB97C \uC0B4\uB824\uC694.",
      how: ["\uBB3C \uC790\uC8FC \uB9C8\uC2DC\uAE30", "\uD63C\uC790 \uC870\uC6A9\uD55C \uC2DC\uAC04 \uAC16\uAE30", "\uBC24\uC5D0 \uC77C\uCC0D \uB215\uAE30"]
    }
  };
  var DAEUN_TIP = {
    \uC815\uAD00: "\uC774\uB984\uC774 \uBD99\uB294 10\uB144\uC774\uC5D0\uC694. \uD3C9\uAC00\uC640 \uC9C1\uD568, \uCC45\uC784\uC774 \uC62C\uB77C\uC624\uACE0, \uADF8 \uC790\uB9AC\uB97C \uC9C0\uD0A4\uB294 \uAC8C \uACFC\uC81C\uAC00 \uB3FC\uC694.",
    \uD3B8\uAD00: "\uC555\uBC15\uC774 \uC13C 10\uB144\uC774\uC5D0\uC694. \uD798\uB4E0 \uC790\uB9AC\uB97C \uB9E1\uC544 \uB05D\uB0B4\uBA74 \uADF8\uAC8C \uC81C\uC77C \uD070 \uC774\uB825\uC774 \uB3FC\uC694.",
    \uC815\uC7AC: "\uD604\uC2E4\uC774 \uC7A1\uD788\uB294 10\uB144\uC774\uC5D0\uC694. \uC6D4\uAE09\uACFC \uC800\uCD95, \uC0DD\uD65C \uAE30\uBC18\uCC98\uB7FC \uC190\uC5D0 \uC7A1\uD788\uB294 \uAC8C \uB298\uC5B4\uB098\uC694.",
    \uD3B8\uC7AC: "\uB3C8\uC774 \uD06C\uAC8C \uB3C4\uB294 10\uB144\uC774\uC5D0\uC694. \uB4E4\uC5B4\uC624\uB294 \uB9CC\uD07C \uB098\uAC00\uAE30\uB3C4 \uC26C\uC6B0\uB2C8 \uD1B5\uC7A5\uC744 \uB098\uB220\uB450\uBA74 \uC548\uC804\uD574\uC694.",
    \uC2DD\uC2E0: "\uD3B8\uC548\uD788 \uD37C\uC9C0\uB294 10\uB144\uC774\uC5D0\uC694. \uD558\uB358 \uC77C\uC774 \uC220\uC220 \uD480\uB9AC\uACE0, \uB300\uC2E0 \uC548 \uC6C0\uC9C1\uC774\uBA74 \uADF8\uB300\uB85C \uD758\uB7EC\uAC00\uC694.",
    \uC0C1\uAD00: "\uD560 \uB9D0\uC774 \uB9CE\uC544\uC9C0\uB294 10\uB144\uC774\uC5D0\uC694. \uC0C8\uB85C \uC2DC\uB3C4\uD558\uB294 \uD798\uC774 \uC138\uACE0, \uB300\uC2E0 \uC717\uC0AC\uB78C\uACFC \uBD80\uB52A\uD788\uAE30 \uC26C\uC6CC\uC694.",
    \uBE44\uACAC: "\uB3D9\uB8CC\uAC00 \uB298\uC5B4\uB098\uB294 10\uB144\uC774\uC5D0\uC694. \uD611\uC5C5\uC774 \uC798 \uD480\uB9AC\uACE0, \uB300\uC2E0 \uC8FC\uB3C4\uAD8C \uB2E4\uD23C\uC774 \uC0DD\uACA8\uC694.",
    \uAC81\uC7AC: "\uACBD\uC7C1\uC774 \uAC70\uC138\uC9C0\uB294 10\uB144\uC774\uC5D0\uC694. \uB0B4 \uC2E4\uB825\uC744 \uBC16\uC73C\uB85C \uC99D\uBA85\uD558\uB294 \uC790\uB9AC\uC5D0 \uC9D1\uC911\uD558\uBA74 \uC88B\uC544\uC694.",
    \uC815\uC778: "\uBC30\uC6C0\uACFC \uBCF4\uD638\uAC00 \uB4E4\uC5B4\uC624\uB294 10\uB144\uC774\uC5D0\uC694. \uACF5\uBD80\uC640 \uC790\uACA9, \uAC74\uAC15\uCC98\uB7FC \uB098\uB97C \uCC44\uC6B0\uB294 \uCABD\uC774 \uC798 \uB3FC\uC694.",
    \uD3B8\uC778: "\uC0DD\uAC01\uC774 \uAE4A\uC5B4\uC9C0\uB294 10\uB144\uC774\uC5D0\uC694. \uB0A8\uB4E4\uC774 \uC548 \uBCF4\uB294 \uAC78 \uCC3E\uC544\uB0B4\uACE0, \uB300\uC2E0 \uC2E4\uD589\uC774 \uB2A6\uC5B4\uC9C0\uAE30 \uC26C\uC6CC\uC694."
  };

  // src/content/pillarStory.js
  var PILLAR_STORY = {
    year: {
      \uBE44\uAC81: {
        title: "\uC9D1\uC548\uC5D0\uC11C\uBD80\uD130 \uB0B4 \uB73B\uC774 \uB610\uB837\uD588\uC5B4\uC694",
        body: "\uC5B4\uB9B4 \uB54C\uBD80\uD130 \uB0B4 \uC8FC\uC7A5\uC774 \uBD84\uBA85\uD55C \uC0AC\uB78C\uC774\uC5C8\uC5B4\uC694. \uC9D1\uC548\uC5D0 \uB098\uCC98\uB7FC \uACE0\uC9D1 \uC13C \uC5B4\uB978\uC774 \uC788\uC5B4\uC11C \uADF8\uAC78 \uBCF4\uBA70 \uC790\uB780 \uACBD\uC6B0\uAC00 \uB9CE\uC8E0. \uADF8\uB798\uC11C \uCC98\uC74C \uBCF4\uB294 \uC0AC\uB78C\uB3C4 \uB098\uB97C \uD63C\uC790 \uC798 \uD574\uB0BC \uC0AC\uB78C\uC73C\uB85C \uBD10\uC694.",
        clause: "\uC9D1\uC548\uC5D0\uC11C\uBD80\uD130 \uB0B4 \uB73B\uC774 \uB610\uB837\uD55C \uCABD"
      },
      \uAC81\uC7AC: {
        title: "\uD06C\uAC8C \uC4F0\uB294 \uC5B4\uB978 \uBC11\uC5D0\uC11C \uC790\uB790\uC5B4\uC694",
        body: "\uC9D1\uC548 \uC0AC\uC815\uACFC \uC0C1\uAD00\uC5C6\uC774 \uD1B5 \uD06C\uAC8C \uC4F0\uB294 \uC5B4\uB978\uC774 \uC788\uC5C8\uC5B4\uC694. \uC5B4\uB9B4 \uB54C\uBD80\uD130 \uB0A8\uC5D0\uAC8C \uBA3C\uC800 \uBCA0\uD478\uB294 \uC2B5\uAD00\uC774 \uBD99\uC5B4\uC11C \uC778\uC0C1\uC740 \uC88B\uC740\uB370, \uC815\uC791 \uB0B4 \uBAAB\uC740 \uB098\uC911\uC5D0 \uCC59\uAE30\uAC8C \uB3FC\uC694.",
        clause: "\uC5B4\uB9B4 \uB54C\uBD80\uD130 \uB0A8\uC5D0\uAC8C \uBA3C\uC800 \uB0B4\uC8FC\uB294 \uCABD"
      },
      \uC2DD\uC2E0: {
        title: "\uC88B\uC544\uD558\uB294 \uAC78 \uC624\uB798 \uBD99\uC7A1\uC558\uC5B4\uC694",
        body: "\uC5B4\uB9B4 \uB54C \uC88B\uC544\uD55C \uAC78 \uC624\uB798 \uB193\uC9C0 \uC54A\uC558\uC5B4\uC694. \uC9D1\uC548\uC5D0\uC11C \uBA39\uACE0 \uB9CC\uB4DC\uB294 \uBD84\uC704\uAE30\uB97C \uBCF4\uACE0 \uC790\uB77C\uC11C \uC190\uC73C\uB85C \uD558\uB294 \uC77C\uC774 \uB0AF\uC124\uC9C0 \uC54A\uC8E0. \uCCAB\uC778\uC0C1\uC740 \uC21C\uD558\uACE0 \uD3B8\uC548\uD55C \uCABD\uC73C\uB85C \uB0A8\uC544\uC694.",
        clause: "\uC88B\uC544\uD558\uB294 \uAC78 \uC624\uB798 \uBD99\uC7A1\uACE0 \uC788\uB358 \uCABD"
      },
      \uC0C1\uAD00: {
        title: "\uB9D0\uB85C \uC5B4\uB978\uC744 \uB2F9\uD669\uC2DC\uD0A8 \uC801\uC774 \uC788\uC5B4\uC694",
        body: "\uC5B4\uB9B4 \uB54C \uB9D0\uB85C \uC5B4\uB978\uC744 \uB2F9\uD669\uC2DC\uD0A8 \uAE30\uC5B5\uC774 \uC788\uC744 \uAC70\uC608\uC694. \uB208\uC5D0 \uB744\uB294 \uC7AC\uC8FC\uAC00 \uC788\uC5B4\uC11C \uCCAB\uC778\uC0C1\uC774 \uC138\uACE0 \uC7AC\uBC0C\uAC8C \uB0A8\uC8E0. \uB300\uC2E0 \uADF8 \uB9D0\uC774 \uBBF8\uC6B4 \uC18C\uB9AC\uB85C \uB3CC\uC544\uC628 \uC801\uB3C4 \uC788\uC744 \uAC70\uC608\uC694.",
        clause: "\uC5B4\uB9B4 \uB54C\uBD80\uD130 \uB208\uC5D0 \uB744\uACE0 \uB9D0\uC774 \uC13C \uCABD"
      },
      \uD3B8\uC7AC: {
        title: "\uC774\uC0AC\uC640 \uC5EC\uD589\uC774 \uC7A6\uC558\uC5B4\uC694",
        body: "\uC9D1\uC548\uC5D0 \uB3C8\uC744 \uD06C\uAC8C \uAD74\uB9B0 \uC5B4\uB978\uC774 \uC788\uAC70\uB098, \uC5B4\uB9B4 \uB54C \uC774\uC0AC\uC640 \uC5EC\uD589\uC774 \uC7A6\uC558\uC5B4\uC694. \uADF8\uB798\uC11C \uCCAB\uC778\uC0C1\uC774 \uC2DC\uC6D0\uD558\uACE0 \uD1B5\uC774 \uCEE4 \uBCF4\uC5EC\uC694. \uB0AF\uC120 \uC0AC\uB78C\uB3C4 \uBD80\uB2F4 \uC5C6\uC774 \uB2E4\uAC00\uC624\uC8E0.",
        clause: "\uB0AF\uC120 \uACF3\uACFC \uC0AC\uB78C\uC5D0 \uC775\uC219\uD55C \uCABD"
      },
      \uC815\uC7AC: {
        title: "\uACC4\uD68D\uD45C\uB97C \uC9C0\uD0A4\uB294 \uC544\uC774\uC600\uC5B4\uC694",
        body: "\uC5B4\uB9B4 \uB54C\uBD80\uD130 \uACC4\uD68D\uD45C\uB97C \uC9C0\uD0A4\uB294 \uC544\uC774\uC600\uC5B4\uC694. \uC9D1\uC548\uC774 \uC548\uC815\uC801\uC774\uC5C8\uACE0, \uC5B4\uB978\uB4E4\uC774 \uC57C\uBB34\uC9C0\uB2E4\uACE0 \uB9D0\uD588\uC8E0. \uCCAB\uC778\uC0C1\uC774 \uBC18\uB4EF\uD574\uC11C \uC0AC\uB78C\uC774 \uBA3C\uC800 \uBBFF\uACE0 \uB9E1\uACA8\uC694.",
        clause: "\uC5B4\uB9B4 \uB54C\uBD80\uD130 \uBC18\uB4EF\uD558\uACE0 \uC57C\uBB34\uC9C4 \uCABD"
      },
      \uD3B8\uAD00: {
        title: "\uADDC\uCE59\uC774 \uC13C \uC9D1\uC5D0\uC11C \uC790\uB790\uC5B4\uC694",
        body: "\uADDC\uCE59\uC774 \uC13C \uC9D1\uC5D0\uC11C \uC790\uB790\uAC70\uB098, \uBAB8\uC73C\uB85C \uBD80\uB52A\uD788\uB294 \uC77C\uC744 \uC77C\uCC0D \uACAA\uC5C8\uC5B4\uC694. \uCCAB\uC778\uC0C1\uC774 \uAC15\uD574\uC11C \uC27D\uAC8C \uBB3C\uB7EC\uC11C\uC9C0 \uC54A\uC744 \uAC83\uCC98\uB7FC \uBCF4\uC774\uC8E0. \uB300\uC2E0 \uAE34\uC7A5\uD55C \uD2F0\uAC00 \uB098\uC11C \uC5B4\uB978\uB4E4\uC774 \uBA3C\uC800 \uB2E4\uAC00\uC624\uAE30 \uC5B4\uB824\uC6CC\uD574\uC694.",
        clause: "\uC5B4\uB9B4 \uB54C\uBD80\uD130 \uAC15\uD558\uACE0 \uBB3C\uB7EC\uC11C\uC9C0 \uC54A\uB294 \uCABD"
      },
      \uC815\uAD00: {
        title: "\uAE30\uB300\uBC1B\uB294 \uBAA8\uBC94\uC0DD \uC790\uB9AC\uC600\uC5B4\uC694",
        body: "\uC5B4\uB978\uB4E4\uC774 \uAE30\uB300\uD558\uB294 \uBAA8\uBC94\uC0DD \uC790\uB9AC\uC600\uC5B4\uC694. \uC9D1\uC548 \uBD84\uC704\uAE30\uAC00 \uBC18\uB4EF\uD574\uC11C \uC5B4\uB978\uB4E4\uC774 \uB298 \uADF8 \uC9D1 \uC544\uC774\uB294 \uBC18\uB4EF\uD558\uB2E4\uACE0 \uB9D0\uD588\uC8E0. \uB300\uC2E0 \uC5B4\uB9B4 \uB54C\uBD80\uD130 \uB0A8\uC758 \uAE30\uC900\uC5D0 \uB098\uB97C \uB9DE\uCD94\uB294 \uC2B5\uAD00\uC774 \uC0DD\uACBC\uC5B4\uC694.",
        clause: "\uC5B4\uB978\uB4E4\uC758 \uAE30\uB300\uC5D0 \uB9DE\uCDB0 \uC790\uB780 \uCABD"
      },
      \uD3B8\uC778: {
        title: "\uD63C\uC790 \uB178\uB294 \uC2DC\uAC04\uC774 \uB9CE\uC558\uC5B4\uC694",
        body: "\uC5B4\uB9B4 \uB54C \uD63C\uC790 \uB178\uB294 \uC2DC\uAC04\uC774 \uB9CE\uC558\uC5B4\uC694. \uB0A8\uB4E4\uC774 \uC548 \uBCF4\uB294 \uAC78 \uC624\uB798 \uB4E4\uC5EC\uB2E4\uBCF4\uB294 \uC2B5\uAD00\uC774 \uADF8\uB54C \uC0DD\uACBC\uC8E0. \uADF8\uB798\uC11C \uCCAB\uC778\uC0C1\uC774 \uCC28\uBD84\uD55C\uB370 \uC5B4\uB518\uAC00 \uB0A8\uB2E4\uB974\uAC8C \uB0A8\uC544\uC694.",
        clause: "\uD63C\uC790 \uD30C\uACE0\uB4DC\uB294 \uC2DC\uAC04\uC774 \uB9CE\uC558\uB358 \uCABD"
      },
      \uC815\uC778: {
        title: "\uBC1B\uCCD0\uC8FC\uB294 \uC5B4\uB978\uC774 \uC788\uC5C8\uC5B4\uC694",
        body: "\uBD80\uBAA8\uB098 \uC870\uBD80\uBAA8\uAC00 \uBC1B\uCCD0\uC8FC\uB294 \uC790\uB9AC\uC5D0\uC11C \uC790\uB790\uC5B4\uC694. \uADF8\uB798\uC11C \uCC98\uC74C \uB9CC\uB09C \uC0AC\uB78C\uB3C4 \uB098\uB97C \uCC59\uACA8\uC918\uC57C \uD560 \uC0AC\uB78C\uCC98\uB7FC \uB290\uAEF4\uC694. \uB300\uC2E0 \uBC1B\uB294 \uB370 \uC775\uC219\uD574\uC9C0\uBA74 \uC2A4\uC2A4\uB85C \uB098\uC11C\uAE30\uAC00 \uB2A6\uC5B4\uC9C8 \uC218 \uC788\uC5B4\uC694.",
        clause: "\uBC1B\uCCD0\uC8FC\uB294 \uC5B4\uB978 \uBC11\uC5D0\uC11C \uD070 \uCABD"
      }
    },
    month: {
      \uBE44\uAC81: {
        title: "\uB0B4 \uBC29\uC2DD\uC73C\uB85C \uC77C\uD560 \uB54C \uD798\uC774 \uB098\uC694",
        body: "\uC77C\uC740 \uB0B4\uAC00 \uC815\uD55C \uBC29\uC2DD\uC73C\uB85C \uD560 \uB54C \uC81C\uC77C \uC798 \uD480\uB824\uC694. \uB204\uAC00 \uC2DC\uCF1C\uC11C \uD558\uB294 \uC77C\uC5D0\uB294 \uD798\uC774 \uB35C \uBD99\uC8E0. \uB2E4\uB9CC \uB3D9\uB8CC\uC640 \uD798\uC774 \uBE44\uC2B7\uD558\uBA74 \uC740\uADFC\uD788 \uACAC\uC81C\uAC00 \uC0DD\uAE30\uB2C8, \uB0B4 \uACF5\uC740 \uB9D0\uACFC \uAE30\uB85D\uC73C\uB85C \uB0A8\uAE30\uC138\uC694.",
        clause: "\uB0B4 \uBC29\uC2DD\uC73C\uB85C \uC77C\uD560 \uB54C \uD798\uC774 \uB098\uB294 \uCABD"
      },
      \uAC81\uC7AC: {
        title: "\uD310\uC774 \uD074\uC218\uB85D \uD798\uC774 \uB098\uC694",
        body: "\uC601\uC5C5\uACFC \uACBD\uC7C1, \uB3D9\uC5C5\uCC98\uB7FC \uC0AC\uB78C\uACFC \uBD80\uB52A\uD788\uB294 \uC790\uB9AC\uC5D0\uC11C \uC874\uC7AC\uAC10\uC774 \uCEE4\uC838\uC694. \uD310\uC774 \uD074\uC218\uB85D \uD798\uC774 \uB098\uB294 \uB300\uC2E0, \uC2DC\uC791 \uC804\uC5D0 \uBAAB\uC744 \uC815\uD574\uB450\uC9C0 \uC54A\uC73C\uBA74 \uC190\uD574\uAC00 \uB0B4 \uCABD\uC73C\uB85C \uC640\uC694.",
        clause: "\uC0AC\uB78C\uACFC \uBD80\uB52A\uD788\uB294 \uD070 \uD310\uC5D0\uC11C \uAC15\uD55C \uCABD"
      },
      \uC2DD\uC2E0: {
        title: "\uC88B\uC544\uD558\uB294 \uAC78 \uC77C\uB85C \uBC14\uAFD4\uC694",
        body: "\uB9CC\uB4E4\uACE0 \uC313\uB294 \uC77C\uC5D0\uC11C \uC131\uACFC\uAC00 \uB0A8\uC544\uC694. \uC0AC\uB78C\uC5D0\uAC8C \uBA39\uC774\uACE0 \uBCF4\uC5EC\uC8FC\uB294 \uC77C\uC774 \uC798 \uBD99\uC8E0. \uD3B8\uD55C \uCABD\uB9CC \uACE0\uB974\uBA74 \uD310\uC774 \uC548 \uCEE4\uC9C0\uB2C8 \uD55C \uBC88\uC740 \uD06C\uAC8C \uB0B4\uB193\uC544\uC57C \uD574\uC694.",
        clause: "\uC88B\uC544\uD558\uB294 \uAC78 \uC77C\uB85C \uBC14\uAFB8\uB294 \uCABD"
      },
      \uC0C1\uAD00: {
        title: "\uBB38\uC81C\uB97C \uBA3C\uC800 \uCC3E\uC544\uB0B4\uC694",
        body: "\uC9C1\uC7A5\uC5D0\uC11C \uB0A8\uC774 \uBABB \uBCF8 \uAC78 \uBA3C\uC800 \uC9DA\uC5B4\uC694. \uADF8 \uB9D0\uC774 \uB9DE\uC73C\uBA74 \uD3C9\uAC00\uAC00 \uBD99\uC8E0. \uB2E4\uB9CC \uB9DE\uB294 \uB9D0\uB3C4 \uC138\uAC8C \uD558\uBA74 \uC0AC\uB78C\uC774 \uC0C1\uD558\uB2C8, \uACB0\uB860\uB9CC \uB9D0\uD558\uACE0 \uC774\uC720\uB294 \uBB3B\uB294 \uCABD\uC774 \uC624\uB798 \uAC00\uC694.",
        clause: "\uB0A8\uC774 \uBABB \uBCF8 \uAC83\uC744 \uBA3C\uC800 \uC9DA\uB294 \uCABD"
      },
      \uD3B8\uC7AC: {
        title: "\uB3C8\uC774 \uC0AC\uB78C\uC744 \uB530\uB77C\uC640\uC694",
        body: "\uD55C\uC790\uB9AC\uC5D0 \uC549\uC544 \uC788\uB294 \uC77C\uBCF4\uB2E4 \uC5EC\uAE30\uC800\uAE30 \uB2E4\uB2C8\uBA70 \uD310\uC744 \uBCF4\uB294 \uC77C\uC774 \uB9DE\uC544\uC694. \uB3C8\uC774 \uC0AC\uB78C\uC744 \uB530\uB77C\uC624\uB294 \uC790\uB9AC\uC8E0. \uB4E4\uC5B4\uC624\uB294 \uB9CC\uD07C \uC0C8\uB294 \uB3C8\uB3C4 \uCEE4\uC11C \uD1B5\uC7A5\uC744 \uB098\uB220\uB450\uBA74 \uD6E8\uC52C \uB0A8\uC544\uC694.",
        clause: "\uC0AC\uB78C\uC744 \uB530\uB77C \uB3C8\uC774 \uB3C4\uB294 \uCABD"
      },
      \uC815\uC7AC: {
        title: "\uAFB8\uC900\uD788 \uBC84\uB294 \uC77C\uC774 \uB9DE\uC544\uC694",
        body: "\uC6D4\uAE09\uACFC \uACC4\uC57D, \uAD00\uB9AC\uCC98\uB7FC \uAE30\uC900\uC774 \uC788\uB294 \uC77C\uC5D0\uC11C \uC624\uB798 \uAC00\uC694. \uD070 \uAE30\uD68C\uAC00 \uC640\uB3C4 \uC548\uC804\uD55C \uCABD\uB9CC \uACE0\uB974\uAE30 \uC26C\uC6B0\uB2C8, \uD55C \uBC88\uC740 \uACC4\uC0B0\uD574\uC11C \uD06C\uAC8C \uC7A1\uC544\uBCFC \uD544\uC694\uAC00 \uC788\uC5B4\uC694.",
        clause: "\uAE30\uC900\uC774 \uC788\uB294 \uC77C\uC5D0\uC11C \uAFB8\uC900\uD788 \uBC84\uB294 \uCABD"
      },
      \uD3B8\uAD00: {
        title: "\uC555\uBC15\uC774 \uD070 \uC790\uB9AC\uC5D0\uC11C \uAC15\uD574\uC694",
        body: "\uC5B4\uB824\uC6B4 \uC77C\uACFC \uB9C8\uAC10, \uCC45\uC784\uC774 \uAC78\uB9B0 \uC790\uB9AC\uC5D0\uC11C \uC624\uD788\uB824 \uD798\uC774 \uB098\uC694. \uC2A4\uC2A4\uB85C\uB97C \uB108\uBB34 \uBAB0\uC544\uBD99\uC5EC\uC11C \uC26C\uB294 \uB54C\uB97C \uB193\uCE58\uAE30 \uC26C\uC6B0\uB2C8 \uC77C\uBD80\uB7EC \uBE44\uC6B0\uB294 \uB0A0\uC774 \uD544\uC694\uD574\uC694.",
        clause: "\uCC45\uC784\uC774 \uAC78\uB9B0 \uC790\uB9AC\uC5D0\uC11C \uAC15\uD574\uC9C0\uB294 \uCABD"
      },
      \uC815\uAD00: {
        title: "\uC870\uC9C1\uC5D0\uC11C \uC2E0\uB8B0\uB97C \uC5BB\uC5B4\uC694",
        body: "\uC9C1\uD568\uACFC \uCC45\uC784, \uC808\uCC28\uAC00 \uC788\uB294 \uC790\uB9AC\uC5D0\uC11C \uC2E0\uB8B0\uB97C \uC5BB\uC5B4\uC694. \uBC18\uB4EF\uD558\uAC8C \uC77C\uD558\uB294 \uAC8C \uAC15\uC810\uC774\uC8E0. \uB0A8\uC758 \uAE30\uC900\uC5D0 \uB9DE\uCD94\uB2E4 \uC9C0\uCE58\uAE30 \uC26C\uC6B0\uB2C8 \uB0B4 \uAE30\uC900\uC744 \uB530\uB85C \uC801\uC5B4\uB450\uC138\uC694.",
        clause: "\uC870\uC9C1 \uC548\uC5D0\uC11C \uC2E0\uB8B0\uB97C \uC313\uB294 \uCABD"
      },
      \uD3B8\uC778: {
        title: "\uB0A8\uACFC \uB2E4\uB978 \uBC29\uC2DD\uC73C\uB85C \uD480\uC5B4\uC694",
        body: "\uBD84\uC11D\uACFC \uAE30\uD68D, \uC5F0\uAD6C\uCC98\uB7FC \uD63C\uC790 \uD30C\uACE0\uB4DC\uB294 \uC77C\uC5D0\uC11C \uAC15\uD574\uC694. \uB0A8\uACFC \uB2E4\uB978 \uBC29\uC2DD\uC73C\uB85C \uB2F5\uC744 \uCC3E\uC8E0. \uD63C\uC790 \uACB0\uB860\uC744 \uB0B4\uACE0 \uB9D0\uC744 \uC548 \uD558\uBA74 \uB3D9\uB8CC\uAC00 \uBABB \uB530\uB77C\uC624\uB2C8 \uC911\uAC04\uC5D0 \uD55C \uBC88\uC740 \uACF5\uC720\uD558\uC138\uC694.",
        clause: "\uD63C\uC790 \uAE4A\uAC8C \uD30C\uACE0\uB4E4\uC5B4 \uB2F5\uC744 \uCC3E\uB294 \uCABD"
      },
      \uC815\uC778: {
        title: "\uBC30\uC6B0\uBA74\uC11C \uD06C\uB294 \uCABD\uC774\uC5D0\uC694",
        body: "\uB204\uAC00 \uAC00\uB974\uCCD0\uC8FC\uACE0 \uB4A4\uC5D0\uC11C \uBC00\uC5B4\uC8FC\uBA74 \uBE60\uB974\uAC8C \uCEE4\uC694. \uBC30\uC6B0\uACE0 \uB3C4\uC6C0\uBC1B\uB294 \uC77C\uC5D0\uC11C \uC131\uACFC\uAC00 \uB0A8\uC8E0. \uBC30\uC6B4 \uB370\uC11C \uBA48\uCD94\uBA74 \uB0B4 \uAC83\uC774 \uC548 \uB418\uB2C8, \uBC30\uC6B4 \uAC78 \uBC14\uB85C \uD55C \uBC88 \uC368\uBA39\uC5B4\uC57C \uD574\uC694.",
        clause: "\uBC30\uC6B0\uACE0 \uB3C4\uC6C0\uBC1B\uC73C\uBA70 \uD06C\uB294 \uCABD"
      }
    },
    day: {
      \uBE44\uAC81: {
        title: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C\uB3C4 \uB0B4 \uC790\uB9AC\uAC00 \uD544\uC694\uD574\uC694",
        body: "\uBD99\uC5B4 \uC788\uB294 \uAC83\uBCF4\uB2E4 \uAC01\uC790 \uC790\uB9AC\uB97C \uC778\uC815\uD560 \uB54C \uD3B8\uD55C \uC0AC\uB78C\uC774\uC5D0\uC694. \uC18D\uC73C\uB85C\uB294 \uB0B4 \uBAAB\uC744 \uC138\uACE0 \uC788\uC73C\uBA74\uC11C \uB9D0\uC744 \uC548 \uD574\uC11C \uC11C\uC6B4\uD568\uC774 \uC313\uC774\uAE30 \uC27D\uC8E0. \uADF8 \uD55C\uB9C8\uB514\uB9CC \uAEBC\uB0B4\uBA74 \uAD00\uACC4\uAC00 \uD6E8\uC52C \uAC00\uBCBC\uC6CC\uC838\uC694.",
        clause: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C\uB3C4 \uAC01\uC790 \uC790\uB9AC\uB97C \uC778\uC815\uD558\uB294 \uCABD"
      },
      \uAC81\uC7AC: {
        title: "\uC88B\uC544\uD558\uB294 \uC0AC\uB78C\uC5D0\uAC8C \uC544\uB08C\uC5C6\uC774 \uC368\uC694",
        body: "\uC2DC\uAC04\uB3C4 \uB3C8\uB3C4 \uBA3C\uC800 \uB0B4\uB193\uB294 \uC0AC\uB78C\uC774\uC5D0\uC694. \uADF8\uB798\uC11C \uACC1\uC5D0 \uC0AC\uB78C\uC774 \uB04A\uAE30\uC9C0 \uC54A\uC8E0. \uB2E4\uB9CC \uB0B4 \uAC83\uC744 \uACC4\uC18D \uB0B4\uC8FC\uB2E4 \uBCF4\uBA74 \uC815\uC791 \uB0B4 \uC790\uB9AC\uAC00 \uBE44\uC5B4 \uBC84\uB9AC\uB2C8, \uB098\uB97C \uC704\uD55C \uBAAB\uC740 \uB530\uB85C \uB0A8\uACA8\uB450\uC138\uC694.",
        clause: "\uC88B\uC544\uD558\uB294 \uC0AC\uB78C\uC5D0\uAC8C \uBA3C\uC800 \uB0B4\uC8FC\uB294 \uCABD"
      },
      \uC2DD\uC2E0: {
        title: "\uACC1\uC5D0 \uC788\uB294 \uC0AC\uB78C\uC744 \uD3B8\uD558\uAC8C \uB9CC\uB4E4\uC5B4\uC694",
        body: "\uB9D0\uC218\uB294 \uC801\uC5B4\uB3C4 \uD568\uAED8 \uC788\uC73C\uBA74 \uAE34\uC7A5\uC774 \uD480\uB9AC\uB294 \uC0AC\uB78C\uC774\uC5D0\uC694. \uC798 \uBA39\uC774\uACE0 \uCC59\uAE30\uB294 \uAC8C \uB0B4 \uBC29\uC2DD\uC758 \uC560\uC815\uC774\uC8E0. \uADF8\uAC78 \uC54C\uC544\uBD10 \uC8FC\uB294 \uC0AC\uB78C\uACFC \uC624\uB798 \uAC00\uC694.",
        clause: "\uACC1\uC5D0 \uC788\uB294 \uC0AC\uB78C\uC744 \uD3B8\uD558\uAC8C \uB9CC\uB4DC\uB294 \uCABD"
      },
      \uC0C1\uAD00: {
        title: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C \uC194\uC9C1\uD574\uC694",
        body: "\uC88B\uC740 \uB9D0\uB3C4 \uC11C\uC6B4\uD55C \uB9D0\uB3C4 \uADF8\uB300\uB85C \uD558\uB294 \uD3B8\uC774\uC5D0\uC694. \uADF8\uB798\uC11C \uB0B4 \uB9D0\uC744 \uBC84\uD2F8 \uC218 \uC788\uB294 \uC0AC\uB78C\uC774 \uB9DE\uC544\uC694. \uB9D0\uD558\uACE0 \uB098\uC11C \uD55C \uBC88 \uB354 \uCC59\uACA8\uC8FC\uBA74 \uD6E8\uC52C \uD3B8\uD574\uC9C0\uC8E0.",
        clause: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C \uC194\uC9C1\uD558\uAC8C \uB9D0\uD558\uB294 \uCABD"
      },
      \uD3B8\uC7AC: {
        title: "\uD568\uAED8 \uC788\uB294 \uC0AC\uB78C\uC774 \uD3B8\uD558\uAC8C \uC368\uC694",
        body: "\uB0B4\uAC00 \uBA3C\uC800 \uB0B4\uB193\uC544\uC11C \uC0AC\uB78C\uC774 \uB04A\uAE30\uC9C0 \uC54A\uB294 \uD3B8\uC774\uC5D0\uC694. \uB2E4\uB9CC \uB9C8\uC74C\uC744 \uC148\uC73C\uB85C\uB9CC \uBCF4\uC774\uBA74 \uC815\uC774 \uC548 \uB0A8\uC73C\uB2C8, \uB9D0\uB85C \uD55C \uBC88 \uAEBC\uB0B4\uC138\uC694.",
        clause: "\uD568\uAED8 \uC788\uB294 \uC0AC\uB78C\uC5D0\uAC8C \uBA3C\uC800 \uB0B4\uB193\uB294 \uCABD"
      },
      \uC815\uC7AC: {
        title: "\uB9D0\uBCF4\uB2E4 \uD589\uB3D9\uC73C\uB85C \uCC59\uACA8\uC694",
        body: "\uD55C\uBC88 \uC815\uD55C \uAD00\uACC4\uB294 \uC624\uB798 \uAC00\uB294 \uC0AC\uB78C\uC774\uC5D0\uC694. \uB2E4\uB9CC \uD45C\uD604\uC774 \uC801\uC5B4\uC11C \uC0C1\uB300\uAC00 \uC11C\uC6B4\uD574\uD560 \uC218 \uC788\uC73C\uB2C8, \uB9C8\uC74C\uC740 \uD55C \uBC88\uC529 \uB9D0\uB85C \uAEBC\uB0B4\uC138\uC694.",
        clause: "\uB9D0\uBCF4\uB2E4 \uD589\uB3D9\uC73C\uB85C \uC624\uB798 \uCC59\uAE30\uB294 \uCABD"
      },
      \uD3B8\uAD00: {
        title: "\uB9C8\uC74C\uC744 \uC5F4\uAE30\uAE4C\uC9C0 \uC2DC\uAC04\uC774 \uAC78\uB824\uC694",
        body: "\uD55C\uBC88 \uC5F4\uBA74 \uB05D\uAE4C\uC9C0 \uAC00\uB294 \uC0AC\uB78C\uC774\uC5D0\uC694. \uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C\uB3C4 \uAE34\uC7A5\uC744 \uB2A6\uCD94\uAE30 \uC5B4\uB824\uC6CC\uC11C, \uACE0\uB9D9\uB2E4\uB294 \uD55C\uB9C8\uB514\uAC00 \uC0DD\uAC01\uBCF4\uB2E4 \uD06C\uAC8C \uB0A8\uC544\uC694.",
        clause: "\uD55C\uBC88 \uC5F4\uBA74 \uB05D\uAE4C\uC9C0 \uAC00\uB294 \uCABD"
      },
      \uC815\uAD00: {
        title: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C \uC608\uC758\uB97C \uC9C0\uCF1C\uC694",
        body: "\uD568\uBD80\uB85C \uB9D0\uD558\uC9C0 \uC54A\uC544\uC11C \uBBFF\uC74C\uC774 \uAC00\uB294 \uC0AC\uB78C\uC774\uC5D0\uC694. \uADF8 \uC120\uC774 \uB108\uBB34 \uB192\uC73C\uBA74 \uC0C1\uB300\uAC00 \uBCBD\uC73C\uB85C \uB290\uB07C\uB2C8, \uAC00\uB054\uC740 \uBA3C\uC800 \uB2E4\uAC00\uAC00\uC57C \uC815\uC774 \uBD99\uC5B4\uC694.",
        clause: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C \uC608\uC758\uB97C \uC9C0\uD0A4\uB294 \uCABD"
      },
      \uD3B8\uC778: {
        title: "\uC18D\uC744 \uB2E4 \uBCF4\uC774\uC9C0 \uC54A\uB294 \uD3B8\uC774\uC5D0\uC694",
        body: "\uD63C\uC790 \uC788\uB294 \uC2DC\uAC04\uC774 \uD544\uC694\uD558\uACE0, \uADF8\uAC78 \uC774\uD574\uD574 \uC8FC\uB294 \uC0AC\uB78C\uC774 \uB9DE\uC544\uC694. \uC124\uBA85\uC744 \uC544\uB07C\uBA74 \uC0C1\uB300\uB294 \uB098\uB97C \uBAA8\uB978\uB2E4\uACE0 \uB290\uB07C\uB2C8 \uC870\uAE08\uC529 \uC5F4\uC5B4 \uBCF4\uC138\uC694.",
        clause: "\uD63C\uC790\uB9CC\uC758 \uC2DC\uAC04\uC774 \uD544\uC694\uD55C \uCABD"
      },
      \uC815\uC778: {
        title: "\uC0C1\uB300\uAC00 \uD798\uB4E4\uBA74 \uBA3C\uC800 \uCC59\uACA8\uC694",
        body: "\uB2E4 \uBC1B\uC544\uC8FC\uB294 \uAC8C \uC790\uC5F0\uC2A4\uB7EC\uC6B4 \uC0AC\uB78C\uC774\uC5D0\uC694. \uB2E4\uB9CC \uADF8\uB807\uAC8C \uD558\uB2E4 \uC9C0\uCE58\uAE30 \uC26C\uC6B0\uB2C8, \uC548 \uBC1B\uB294 \uC5F0\uC2B5\uB3C4 \uD544\uC694\uD574\uC694.",
        clause: "\uC0C1\uB300\uB97C \uBA3C\uC800 \uCC59\uAE30\uB294 \uCABD"
      }
    },
    hour: {
      \uBE44\uAC81: {
        title: "\uD63C\uC790 \uC788\uC744 \uB54C \uC81C\uC77C \uD3B8\uD574\uC694",
        body: "\uB0A8\uC774 \uBD10\uC8FC\uC9C0 \uC54A\uC544\uB3C4 \uB0B4 \uAE30\uC900\uB300\uB85C \uB05D\uAE4C\uC9C0 \uD574\uB450\uB294 \uD798\uC774 \uC788\uC5B4\uC694. \uB05D\uAE4C\uC9C0 \uD63C\uC790 \uD558\uB824\uB2E4 \uAC19\uC774 \uD560 \uC0AC\uB78C\uC744 \uB193\uCE58\uC9C0 \uC54A\uAC8C\uB9CC \uD558\uBA74, \uB2A6\uAC8C \uC2DC\uC791\uD55C \uC77C\uC5D0\uC11C\uB3C4 \uACB0\uACFC\uAC00 \uB0A8\uC544\uC694.",
        clause: "\uD63C\uC790 \uC788\uC744 \uB54C \uC81C\uC77C \uD3B8\uD55C \uCABD"
      },
      \uAC81\uC7AC: {
        title: "\uC870\uC6A9\uD788 \uC900\uBE44\uD574 \uD06C\uAC8C \uD55C\uBC88 \uBC8C\uC5EC\uC694",
        body: "\uB9D0\uD558\uC9C0 \uC54A\uACE0 \uC900\uBE44\uD588\uB2E4\uAC00 \uD310\uC744 \uD0A4\uC6B0\uB294 \uC7AC\uC8FC\uAC00 \uC788\uC5B4\uC694. \uB2E4\uB9CC \uC695\uC2EC\uC774 \uC55E\uC11C\uBA74 \uB9C8\uC9C0\uB9C9 \uC815\uB9AC\uAC00 \uC57D\uD574\uC9C0\uB2C8, \uB05D\uB9FA\uB294 \uC0AC\uB78C\uC744 \uACC1\uC5D0 \uB450\uC138\uC694.",
        clause: "\uC870\uC6A9\uD788 \uC900\uBE44\uD574 \uD06C\uAC8C \uBC8C\uC774\uB294 \uCABD"
      },
      \uC2DD\uC2E0: {
        title: "\uD63C\uC790 \uBB54\uAC00\uB97C \uACC4\uC18D \uB9CC\uB4E4\uC5B4\uC694",
        body: "\uCDE8\uBBF8\uB85C \uC2DC\uC791\uD55C \uAC8C \uC624\uB798 \uC313\uC5EC \uACB0\uC2E4\uB85C \uB0A8\uB294 \uC790\uB9AC\uC608\uC694. \uB9CC\uB4E4\uAE30\uB9CC \uD558\uACE0 \uB0B4\uB193\uC9C0 \uC54A\uC73C\uBA74 \uC544\uBB34\uB3C4 \uBAA8\uB974\uB2C8 \uBCF4\uC5EC\uC8FC\uB294 \uC790\uB9AC\uB97C \uB9CC\uB4E4\uC5B4\uB450\uC138\uC694.",
        clause: "\uD63C\uC790 \uC870\uC6A9\uD788 \uB9CC\uB4E4\uC5B4 \uC313\uB294 \uCABD"
      },
      \uC0C1\uAD00: {
        title: "\uBA38\uB9BF\uC18D\uC774 \uC81C\uC77C \uBC14\uBE60\uC694",
        body: "\uB0A8\uC774 \uC548 \uBCF4\uB294 \uAC01\uB3C4\uB85C \uC0DD\uAC01\uD558\uB2E4\uAC00 \uB4A4\uB2A6\uAC8C \uACB0\uACFC\uB85C \uAEBC\uB0B4\uC694. \uC0DD\uAC01\uC774 \uB9D0\uB85C\uB9CC \uB3CC\uB2E4 \uB05D\uB098\uC9C0 \uC54A\uAC8C \uD558\uB098\uB97C \uACE8\uB77C \uC801\uC5B4\uB450\uC138\uC694.",
        clause: "\uD63C\uC790 \uC0DD\uAC01\uC774 \uB9CE\uC740 \uCABD"
      },
      \uD3B8\uC7AC: {
        title: "\uAC00\uB9CC\uD788 \uC788\uC73C\uBA74 \uAE30\uC6B4\uC774 \uC548 \uB098\uC694",
        body: "\uBB54\uAC00 \uAD74\uB9AC\uACE0 \uC788\uC744 \uB54C \uC0B4\uC544 \uC788\uB294 \uC0AC\uB78C\uC774\uC5D0\uC694. \uC0AC\uB78C\uC744 \uD1B5\uD574 \uC77C\uC774 \uB4E4\uC5B4\uC624\uB294 \uC790\uB9AC\uC8E0. \uB9C8\uC9C0\uB9C9\uAE4C\uC9C0 \uC815\uB9AC\uD574 \uC904 \uC0AC\uB78C\uC744 \uB0A8\uACA8\uB450\uBA74 \uD6E8\uC52C \uD3B8\uD574\uC694.",
        clause: "\uD63C\uC790\uC11C\uB3C4 \uBB54\uAC00 \uAD74\uB9AC\uACE0 \uC788\uB294 \uCABD"
      },
      \uC815\uC7AC: {
        title: "\uC870\uC6A9\uD788 \uBAA8\uC544\uC11C \uB0A8\uACA8\uC694",
        body: "\uD544\uC694\uD55C \uB54C \uAEBC\uB0B4 \uC4F0\uB294 \uC790\uB9AC\uC608\uC694. \uB2E4\uB9CC \uBAA8\uC73C\uAE30\uB9CC \uD558\uACE0 \uC4F0\uC9C0 \uC54A\uC73C\uBA74 \uC7AC\uBBF8\uAC00 \uC5C6\uC73C\uB2C8, \uBC88 \uB9CC\uD07C \uB098\uB97C \uC704\uD574 \uC4F0\uB294 \uC5F0\uC2B5\uC774 \uD544\uC694\uD574\uC694.",
        clause: "\uC870\uC6A9\uD788 \uBAA8\uC544 \uB0A8\uAE30\uB294 \uCABD"
      },
      \uD3B8\uAD00: {
        title: "\uC544\uBB34\uB3C4 \uC548 \uBCFC \uB54C \uC81C\uC77C \uCC44\uCC0D\uC9C8\uD574\uC694",
        body: "\uAE30\uC900\uC744 \uB0AE\uCD94\uC9C0 \uC54A\uC544\uC11C \uACB0\uACFC\uB294 \uB0A8\uC9C0\uB9CC \uB9C8\uC74C\uC740 \uC790\uC8FC \uC9C0\uCCD0\uC694. \uC798\uD55C \uAC78 \uC2A4\uC2A4\uB85C \uC778\uC815\uD574 \uC8FC\uBA74 \uC624\uB798 \uAC08 \uC218 \uC788\uC5B4\uC694.",
        clause: "\uD63C\uC790\uC11C\uB3C4 \uAE30\uC900\uC744 \uB0AE\uCD94\uC9C0 \uC54A\uB294 \uCABD"
      },
      \uC815\uAD00: {
        title: "\uC544\uBB34\uB3C4 \uC548 \uBCFC \uB54C\uB3C4 \uC120\uC744 \uC9C0\uCF1C\uC694",
        body: "\uD63C\uC790 \uC788\uC744 \uB54C\uC758 \uD0DC\uB3C4\uAC00 \uACB0\uAD6D \uB0B4 \uACB0\uACFC\uB97C \uB9CC\uB4DC\uB294 \uC790\uB9AC\uC608\uC694. \uBCF4\uC774\uC9C0 \uC54A\uB294\uB2E4\uACE0 \uB300\uCDA9 \uD558\uBA74 \uADF8\uAC8C \uC624\uB798 \uB0A8\uC73C\uB2C8 \uD63C\uC790 \uD558\uB294 \uC77C\uC744 \uC81C\uC77C \uC870\uC2EC\uD558\uC138\uC694.",
        clause: "\uD63C\uC790 \uC788\uC744 \uB54C\uB3C4 \uC120\uC744 \uC9C0\uD0A4\uB294 \uCABD"
      },
      \uD3B8\uC778: {
        title: "\uD63C\uC790 \uC624\uB798 \uD30C\uACE0\uB4E4\uC5B4\uC694",
        body: "\uB2A6\uAC8C \uC2DC\uC791\uD574\uB3C4 \uAE4A\uC774\uAC00 \uB0A8\uB294 \uC790\uB9AC\uC608\uC694. \uC644\uBCBD\uD574\uC9C8 \uB54C\uAE4C\uC9C0 \uBBF8\uB8E8\uBA74 \uC544\uBB34\uAC83\uB3C4 \uC548 \uB0A8\uC73C\uB2C8 \uB2E4 \uB418\uAE30 \uC804\uC5D0 \uC77C\uB2E8 \uB0B4\uB193\uC73C\uC138\uC694.",
        clause: "\uD63C\uC790 \uC624\uB798 \uD30C\uACE0\uB4DC\uB294 \uCABD"
      },
      \uC815\uC778: {
        title: "\uB4A4\uC5D0\uC11C \uB3CC\uBCF4\uACE0 \uAC00\uB974\uCCD0\uC694",
        body: "\uB204\uAD70\uAC00\uB97C \uD0A4\uC6CC\uB0B4\uB294 \uB370 \uBCF4\uB78C\uC744 \uB290\uB07C\uB294 \uC790\uB9AC\uC608\uC694. \uB0A8\uC744 \uCC59\uAE30\uB2E4 \uB0B4 \uBAAB\uC744 \uB193\uCE58\uAE30 \uC26C\uC6B0\uB2C8 \uB0B4\uAC00 \uBC1B\uC744 \uAC83\uB3C4 \uB9D0\uB85C \uCC59\uAE30\uC138\uC694.",
        clause: "\uB4A4\uC5D0\uC11C \uB3CC\uBCF4\uACE0 \uAC00\uB974\uCE58\uB294 \uCABD"
      }
    }
  };
  var HIDDEN_LAYER = {
    \uBE44\uAC81: "\uC18D\uC73C\uB85C\uB294 \uB0B4 \uBAAB\uC774 \uC5BC\uB9C8\uC778\uC9C0 \uB298 \uC138\uACE0 \uC788\uC5B4\uC694.",
    \uC2DD\uC0C1: "\uD558\uACE0 \uC2F6\uC740 \uB9D0\uC744 \uC18D\uC5D0\uC11C \uC21C\uC11C \uB9E4\uAE30\uACE0 \uC788\uC5B4\uC694.",
    \uC7AC\uC131: "\uC774\uAC8C \uB0A8\uB294 \uC7A5\uC0AC\uC778\uC9C0 \uC18D\uC73C\uB85C \uACC4\uC0B0\uD558\uACE0 \uC788\uC5B4\uC694.",
    \uAD00\uC131: "\uAE30\uC900\uC5D0 \uB9DE\uB294\uC9C0 \uC18D\uC73C\uB85C \uCC44\uC810\uD558\uACE0 \uC788\uC5B4\uC694.",
    \uC778\uC131: "\uC65C \uADF8\uB7F0\uC9C0 \uC18D\uC73C\uB85C \uC774\uD574\uD558\uB824\uACE0 \uBD99\uC7A1\uACE0 \uC788\uC5B4\uC694."
  };
  var SUMMARY = {
    lead: "\uB124 \uD310\uC744 \uD55C \uC7A5\uC73C\uB85C \uC811\uC73C\uBA74 \uC774\uB807\uAC8C \uB9D0\uD560 \uC218 \uC788\uC5B4\uC694. {image}\uC774\uC5D0\uC694. {strengthLine}. \uADF8\uB798\uC11C {geukgukLine} \uCABD\uC73C\uB85C \uC0B6\uC774 \uAD74\uB7EC\uAC00\uC694.",
    strengthLine: {
      strong: "\uD55C\uBC88 \uC815\uD55C \uAC78 \uB0B4\uAC00 \uBC00\uACE0 \uAC00\uB294 \uD798\uC774 \uC138\uC694",
      weak: "\uC88B\uC740 \uC0AC\uB78C\uACFC \uC88B\uC740 \uC790\uB9AC\uB97C \uB9CC\uB0A0 \uB54C \uD06C\uAC8C \uCEE4\uC9C0\uB294 \uCABD\uC774\uC5D0\uC694",
      neutral: "\uD63C\uC790 \uBC00 \uB54C\uC640 \uAC19\uC774 \uAC08 \uB54C\uAC00 \uBC18\uBC18\uC774\uC5D0\uC694"
    },
    geukgukLine: {
      \uC885\uC655\uACA9: "\uB0B4 \uC774\uB984\uC744 \uAC78\uACE0 \uB0B4 \uBC29\uC2DD\uC73C\uB85C \uD558\uB294 \uC77C",
      \uC885\uC57D\uACA9: "\uC88B\uC740 \uD310\uACFC \uC88B\uC740 \uC0AC\uB78C\uC744 \uACE8\uB77C \uBD99\uB294 \uC77C",
      \uAD00\uACA9: "\uAE30\uC900\uC774 \uC788\uB294 \uC870\uC9C1\uC5D0\uC11C \uC778\uC815\uBC1B\uB294 \uC77C",
      \uC7AC\uACA9: "\uC22B\uC790\uC640 \uACB0\uACFC\uB85C \uC99D\uBA85\uD558\uB294 \uC77C",
      \uC778\uC218\uACA9: "\uBC30\uC6B0\uACE0 \uC815\uB9AC\uD574\uC11C \uB0A8\uAE30\uB294 \uC77C",
      \uC2DD\uC0C1\uACA9: "\uB9CC\uB4E4\uC5B4\uC11C \uBCF4\uC5EC\uC8FC\uB294 \uC77C",
      \uBE44\uAC81\uACA9: "\uB0B4\uAC00 \uD310\uC744 \uC5F4\uACE0 \uC0AC\uB78C\uC744 \uBAA8\uC73C\uB294 \uC77C",
      \uAE30\uD0C0: "\uC5EC\uB7EC \uC5ED\uD560\uC744 \uB118\uB098\uB4DC\uB294 \uC77C"
    },
    pillars: "\uCD08\uB144\uC740 {year}, \uC0AC\uD68C\uC5D0\uC11C\uB294 {month}, \uACC1\uC5D0\uC11C\uB294 {day}, \uD63C\uC790 \uC788\uC744 \uB54C\uB294 {hour}. \uB124 \uC790\uB9AC\uAC00 \uB2E4 \uAC19\uC740 \uB9D0\uC744 \uD558\uB294 \uAC74 \uC544\uB2C8\uC5D0\uC694. \uADF8\uB798\uB3C4 \uACB9\uCCD0 \uBCF4\uBA74 {dominant} \uAE30\uC6B4\uC774 \uC81C\uC77C \uC138\uAC8C \uB3CC\uC544\uC11C, {dominantLine}",
    hourEmpty: "\uC544\uC9C1 \uC5F4\uB9AC\uC9C0 \uC54A\uC740 \uC790\uB9AC",
    dominantLine: {
      \uBAA9: "\uC0C8\uB85C \uBC8C\uC774\uACE0 \uC55E\uC73C\uB85C \uB098\uC544\uAC00\uB294 \uCABD\uC73C\uB85C \uC0B6\uC774 \uD758\uB7EC\uC694.",
      \uD654: "\uB4DC\uB7EC\uB0B4\uACE0 \uC0AC\uB78C\uC744 \uB370\uC6B0\uB294 \uCABD\uC73C\uB85C \uC0B6\uC774 \uD758\uB7EC\uC694.",
      \uD1A0: "\uC911\uC2EC\uC744 \uC7A1\uACE0 \uBC84\uD2F0\uB294 \uCABD\uC73C\uB85C \uC0B6\uC774 \uD758\uB7EC\uC694.",
      \uAE08: "\uC815\uB9AC\uD558\uACE0 \uB05D\uC744 \uB9FA\uB294 \uCABD\uC73C\uB85C \uC0B6\uC774 \uD758\uB7EC\uC694.",
      \uC218: "\uC77D\uACE0 \uC548\uC73C\uB85C \uAE4A\uC5B4\uC9C0\uB294 \uCABD\uC73C\uB85C \uC0B6\uC774 \uD758\uB7EC\uC694."
    },
    fill: "\uBAA8\uC790\uB780 \uCABD\uC740 {lacking} \uAE30\uC6B4\uC774\uC5D0\uC694. {lackLine} \uADF8\uB7F4 \uB54C\uC77C\uC218\uB85D {firstFill}\uCC98\uB7FC \uC791\uC740 \uAC78 \uD558\uB098 \uC815\uD574\uB450\uC138\uC694. \uD070 \uACB0\uC2EC\uBCF4\uB2E4 \uB9E4\uC77C \uBC18\uBCF5\uB418\uB294 \uC791\uC740 \uB3D9\uC791\uC774 \uC774 \uBE48\uCE78\uC744 \uCC44\uC6CC\uC694.",
    closing: "\uC815\uB9AC\uD558\uBA74 {name}\uC758 \uD310\uC740 {nickname}\uC774\uC5D0\uC694. {strengthPlain}\uC774\uB77C {pace}. \uADF8\uB9AC\uACE0 {lackShort} \uC774 \uB450 \uAC00\uC9C0\uB9CC \uAE30\uC5B5\uD574\uB3C4 \uD310\uC774 \uD6E8\uC52C \uD3B8\uD574\uC838\uC694.",
    pace: {
      strong: "\uC18D\uB3C4\uAC00 \uBD99\uC744 \uB54C \uC8FC\uBCC0\uC744 \uD55C \uBC88 \uCC59\uAE30\uBA74 \uC624\uB798 \uAC00\uC694",
      weak: "\uAE30\uB308 \uC0AC\uB78C\uC744 \uACC1\uC5D0 \uB450\uBA74 \uB450 \uBC30\uB85C \uB098\uC640\uC694",
      neutral: "\uC7A0\uC744 \uCC59\uAE30\uBA74 \uD558\uB8E8\uC758 \uD3B8\uCC28\uAC00 \uC904\uC5B4\uC694"
    },
    lackShort: {
      \uBAA9: "\uC2DC\uC791\uC774 \uC548 \uB420 \uB54C\uB294 \uBAB8\uBD80\uD130 \uC6C0\uC9C1\uC774\uC138\uC694.",
      \uD654: "\uC88B\uC740 \uB9D0\uC744 \uC18C\uB9AC \uB0B4\uC5B4 \uD558\uB294 \uAC83\uB9CC\uC73C\uB85C\uB3C4 \uB2EC\uB77C\uC838\uC694.",
      \uD1A0: "\uBA39\uACE0 \uC790\uB294 \uC2DC\uAC04\uC744 \uACE0\uC815\uD558\uB294 \uAC8C \uBA3C\uC800\uC608\uC694.",
      \uAE08: "\uB05D\uB0B4\uB294 \uC2DC\uAC04\uC744 \uC815\uD574\uB450\uBA74 \uB9C8\uBB34\uB9AC\uAC00 \uBD99\uC5B4\uC694.",
      \uC218: "\uC274 \uC2DC\uAC04\uC744 \uC77C\uC815\uC5D0 \uBA3C\uC800 \uB123\uC5B4\uB450\uC138\uC694."
    }
  };
  var SINSAL_STORY = {
    openDayOne: "\uBA3C\uC800 \uC77C\uC8FC\uB97C \uBD10\uC694. \uC5EC\uAE30\uC5D0 {names}{josa} \uC549\uC544 \uC788\uC5B4\uC694. \uC774 \uC790\uB9AC\uB294 \uB098\uC640 \uAC00\uC7A5 \uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C \uBCF4\uC774\uB294 \uACB0\uC774\uB77C, \uC5EC\uAE30 \uBD99\uC740 \uC7AC\uC8FC\uAC00 \uC0B6\uC5D0\uC11C \uC81C\uC77C \uC790\uC8FC \uC4F0\uC5EC\uC694.",
    openDayMany: "\uBA3C\uC800 \uC77C\uC8FC\uB97C \uBD10\uC694. \uC5EC\uAE30\uC5D0 {names}{josa} \uAC19\uC774 \uC549\uC544 \uC788\uC5B4\uC694. \uC774 \uC790\uB9AC\uB294 \uB098\uC640 \uAC00\uC7A5 \uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C \uBCF4\uC774\uB294 \uACB0\uC774\uB77C, \uC5EC\uAE30 \uBD99\uC740 \uC7AC\uC8FC\uB4E4\uC774 \uC0B6\uC5D0\uC11C \uC81C\uC77C \uC790\uC8FC \uC4F0\uC774\uC8E0.",
    openDayNone: "\uC77C\uC8FC\uC5D0\uB294 \uB208\uC5D0 \uB744\uB294 \uC7AC\uC8FC\uAC00 \uC549\uC9C0 \uC54A\uC558\uC5B4\uC694. \uB300\uC2E0 \uB2E4\uB978 \uC790\uB9AC\uC5D0 \uC788\uB294 \uAC83\uB4E4\uC774 \uC21C\uC11C\uB300\uB85C \uC4F0\uC5EC\uC694. \uADF8\uB798\uC11C \uC774 \uD310\uC740 \uD55C \uAC00\uC9C0 \uC7AC\uC8FC\uBCF4\uB2E4 \uC804\uCCB4 \uADE0\uD615\uC73C\uB85C \uC77D\uB294 \uAC8C \uB9DE\uC544\uC694.",
    walkLead: "\uC5EC\uAE30\uC11C \uB05D\uB0B4\uC9C0 \uB9D0\uACE0, \uAC19\uC740 \uC7AC\uC8FC\uAC00 \uC5B4\uB290 \uC790\uB9AC\uC5D0 \uC549\uC558\uB294\uC9C0\uAE4C\uC9C0 \uBCF4\uC138\uC694. \uC790\uB9AC\uAC00 \uB2E4\uB974\uBA74 \uC4F0\uC774\uB294 \uACF3\uB3C4 \uB2EC\uB77C\uC838\uC694.",
    closeGood: "{dayName} \uC790\uB9AC\uB97C \uC911\uC2EC\uC73C\uB85C \uBCF4\uBA74, \uC774 \uD310\uC740 \uB3C4\uC640\uC8FC\uB294 \uC7AC\uC8FC\uAC00 \uB9CE\uC740 \uCABD\uC774\uC5D0\uC694. \uC0AC\uB78C\uC774 \uBD99\uACE0 \uAE38\uC774 \uC5F4\uB9AC\uB294 \uC790\uB9AC\uAC00 \uC5EC\uB7EC \uAC1C\uB77C, \uD63C\uC790 \uB2E4 \uD558\uB824\uB294 \uC2B5\uAD00\uB9CC \uBC84\uB9AC\uBA74 \uC0DD\uAC01\uBCF4\uB2E4 \uC77C\uC774 \uC798 \uD480\uB824\uC694.",
    closeMixed: "{dayName} \uC790\uB9AC\uB97C \uC911\uC2EC\uC73C\uB85C \uBCF4\uBA74, \uB3C4\uC640\uC8FC\uB294 \uC7AC\uC8FC\uC640 \uCE7C \uAC19\uC740 \uAE30\uC6B4\uC774 \uAC19\uC774 \uC788\uC5B4\uC694. \uADF8\uB798\uC11C \uACB0\uB860\uC740 \uC4F8 \uACF3\uC744 \uC815\uD558\uB294 \uAC70\uC608\uC694. \uAC19\uC740 \uCE7C\uB3C4 \uC694\uB9AC\uC0AC\uAC00 \uC950\uBA74 \uB3C4\uAD6C\uAC00 \uB418\uACE0, \uD654\uAC00 \uB098\uC11C \uC950\uBA74 \uC0AC\uB78C\uC774 \uB2E4\uCCD0\uC694. {hardName}{josa2} \uC77C\uC5D0\uC11C \uBA3C\uC800 \uAEBC\uB0B4 \uC4F0\uC138\uC694.",
    closeHard: "{dayName} \uC790\uB9AC\uB97C \uC911\uC2EC\uC73C\uB85C \uBCF4\uBA74, \uC774 \uD310\uC740 \uCE7C \uAC19\uC740 \uAE30\uC6B4\uC774 \uC55E\uC5D0 \uC11C \uC788\uC5B4\uC694. \uACB0\uB2E8\uC774 \uBE60\uB974\uACE0 \uBC00\uC5B4\uBD99\uC774\uB294 \uD798\uC774 \uC138\uC8E0. \uADF8 \uD798\uC744 \uC77C\uACFC \uC6B4\uB3D9\uC5D0 \uC4F0\uBA74 \uD798\uC774 \uB418\uACE0, \uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C \uC4F0\uBA74 \uAD00\uACC4\uAC00 \uC0C1\uD574\uC694. \uC21C\uC11C\uB97C \uC815\uD574\uB450\uB294 \uAC8C \uC774 \uD310\uC758 \uC219\uC81C\uC608\uC694.",
    closeEmpty: "\uC2E0\uC0B4\uC774 \uAC70\uC758 \uC5C6\uB294 \uB2F4\uBC31\uD55C \uD310\uC774\uC5D0\uC694. \uB300\uC2E0 \uD654\uB824\uD55C \uBB34\uAE30\uAC00 \uC5C6\uC5B4\uC11C \uC0AC\uB78C\uC744 \uAC00\uB9AC\uC9C0 \uC54A\uACE0 \uB450\uB8E8 \uB9DE\uB294 \uD3B8\uC774\uC8E0. \uD55C \uAC00\uC9C0\uC5D0 \uAE4A\uC774 \uB4E4\uC5B4\uAC00\uBA74 \uADF8\uAC8C \uC81C\uC77C \uD070 \uBB34\uAE30\uAC00 \uB3FC\uC694.",
    empty: "\uB69C\uB837\uD558\uAC8C \uD280\uB294 \uC2E0\uC0B4\uC740 \uC5C6\uC5B4\uC694. \uADF8\uAC8C \uB098\uC05C \uAC8C \uC544\uB2C8\uB77C, \uC5B4\uB514\uC5D0\uB098 \uBB34\uB9AC \uC5C6\uC774 \uBD99\uB294 \uD310\uC774\uB77C\uB294 \uB73B\uC774\uC5D0\uC694."
  };
  var STORY_LABEL = {
    title: "\uB124 \uAE30\uB465 \uC774\uC57C\uAE30",
    hint: "\uB144 \xB7 \uC6D4 \xB7 \uC77C \xB7 \uC2DC\uB97C \uD55C \uD3B8\uC529",
    summaryTitle: "\uADF8\uB798\uC11C \uB098\uB294 \uC5B4\uB5A4 \uC0AC\uB78C\uC778\uAC00",
    summaryHint: "\uB124 \uAE30\uB465\uC744 \uACB9\uCCD0\uC11C",
    hiddenPrefix: "\uC544\uB798 \uAE00\uC790\uC5D0 \uAE54\uB9B0 \uBCF8\uC2EC\uC740",
    stagePrefix: "\uC774 \uC790\uB9AC\uC758 \uAE30\uC138\uB294",
    stageTag: "\uC774 \uC790\uB9AC\uC758 \uAE30\uC138",
    hiddenTag: "\uC18D\uB9C8\uC74C",
    emptyHour: "\uCD9C\uC0DD\uC2DC\uAC04\uC744 \uB123\uC73C\uBA74 \uC774 \uC790\uB9AC\uAC00 \uC5F4\uB824\uC694. \uB9D0\uB144\uC758 \uACB0\uC2E4\uACFC \uC544\uBB34\uB3C4 \uBAA8\uB97C \uB54C\uC758 \uC131\uD5A5\uAE4C\uC9C0 \uC774 \uD55C \uCE78\uC5D0\uC11C \uAC08\uB824\uC694.",
    groupName: (g2) => {
      var _a;
      return ((_a = GOD_GROUP_LABEL[g2]) == null ? void 0 : _a.label) || "\uADE0\uD615";
    }
  };

  // src/core/narrative.js
  var KEYS = ["year", "month", "day", "hour"];
  var groupOf = (god) => TEN_GOD_GROUP[god] || "";
  function iGa(word = "") {
    const last = word.charCodeAt(word.length - 1) - 44032;
    const hasJong = last >= 0 && last <= 11171 && last % 28 !== 0;
    return hasJong ? "\uC774" : "\uAC00";
  }
  function eulReul(word = "") {
    const last = word.charCodeAt(word.length - 1) - 44032;
    const hasJong = last >= 0 && last <= 11171 && last % 28 !== 0;
    return hasJong ? "\uC744" : "\uB97C";
  }
  function pillarByKey(me2) {
    return Object.fromEntries((me2.pillarsDetail || []).map((p3) => [p3.key, p3]));
  }
  function firstHiddenGroup(adv, key) {
    const list2 = adv && adv.hidden ? adv.hidden[key] : null;
    const g2 = list2 && list2[0] ? list2[0].group : "";
    return g2 && HIDDEN_LAYER[g2] ? g2 : "";
  }
  function buildPillarNarrative(me2, adv) {
    const byKey = pillarByKey(me2);
    const stem = me2.dayStem || "\uAC11";
    const self = DAY_STEM_SELF[stem] || DAY_STEM_SELF.\uAC11;
    const pillars = KEYS.map((key) => {
      const pos = PILLAR_POSITION[key];
      const p5 = byKey[key];
      if (!p5) {
        return {
          key,
          label: pos.label,
          field: pos.field,
          stage: pos.stage,
          headline: "\uC544\uC9C1 \uBE44\uC5B4 \uC788\uB294 \uC790\uB9AC",
          body: STORY_LABEL.emptyHour,
          clause: SUMMARY.hourEmpty,
          hidden: "",
          stagePlain: "",
          empty: true
        };
      }
      const primaryGod = key === "day" ? p5.branchGod || "" : p5.stemGod || p5.branchGod || "";
      const book = PILLAR_STORY[key] || {};
      const block2 = book[primaryGod] || book[groupOf(primaryGod)] || null;
      const stage = adv && adv.stages ? adv.stages[key] : "";
      const stagePlain = STAGES12[stage] || "";
      const hGroup = firstHiddenGroup(adv, key);
      const hidden = hGroup ? HIDDEN_LAYER[hGroup] : "";
      return {
        key,
        label: pos.label,
        field: pos.field,
        stage: pos.stage,
        headline: block2 ? block2.title : "\uB2F4\uBC31\uD558\uAC8C \uC774\uC5B4\uC9C0\uB294 \uC790\uB9AC",
        body: block2 ? block2.body : "",
        clause: block2 ? block2.clause : "\uB2F4\uBC31\uD558\uAC8C \uC774\uC5B4\uC9C0\uB294 \uC790\uB9AC",
        hidden,
        stageLabel: stage,
        stagePlain,
        empty: false
      };
    });
    const lacking = me2.lacking || "\uC218";
    const dominant = me2.dominant || "\uBAA9";
    const strengthKey = adv && adv.ok ? adv.strength : "neutral";
    const strength = DAY_STRENGTH[strengthKey] || DAY_STRENGTH.neutral;
    const geukKey = adv && adv.ok ? adv.geukgukKey : "\uAE30\uD0C0";
    const geuk = GEUKGUK[geukKey] || GEUKGUK.\uAE30\uD0C0;
    const trait = ELEMENT_TRAIT[lacking] || ELEMENT_TRAIT.\uC218;
    const fill = (tpl, map) => Object.entries(map).reduce((s2, [k2, v3]) => s2.replaceAll(`{${k2}}`, v3), tpl);
    const p1 = fill(SUMMARY.lead, {
      image: self.plain || "",
      strengthLine: SUMMARY.strengthLine[strengthKey] || SUMMARY.strengthLine.neutral,
      geukgukLine: SUMMARY.geukgukLine[geukKey] || SUMMARY.geukgukLine.\uAE30\uD0C0
    });
    const p22 = fill(SUMMARY.pillars, {
      year: pillars[0].clause,
      month: pillars[1].clause,
      day: pillars[2].clause,
      hour: pillars[3].clause,
      dominant: ELEMENT_LABEL[dominant] || dominant,
      dominantLine: SUMMARY.dominantLine[dominant] || SUMMARY.dominantLine.\uBAA9
    });
    const p3 = fill(SUMMARY.fill, {
      lacking: ELEMENT_LABEL[lacking] || lacking,
      lackLine: trait.lackLife ? trait.lackLife.work : trait.lack,
      firstFill: trait.fills && trait.fills[0] || "\uC0B0\uCC45 \uD55C \uBC88"
    });
    const p4 = fill(SUMMARY.closing, {
      name: me2.name || "\uB098",
      nickname: self.plain,
      strengthPlain: strength.plain,
      pace: SUMMARY.pace[strengthKey] || SUMMARY.pace.neutral,
      lackShort: SUMMARY.lackShort[lacking] || ""
    });
    return {
      pillars,
      summary: {
        title: STORY_LABEL.summaryTitle,
        hint: STORY_LABEL.summaryHint,
        headline: `${self.plain} \xB7 ${strength.plain}`,
        paragraphs: [p1, p22, p3, p4]
      }
    };
  }
  function buildSinsalNarrative(me2, adv) {
    const byKey = pillarByKey(me2);
    const hasHour = Boolean(me2.time);
    const emptyInfo = (name, tier) => ({
      name,
      tier,
      good: true,
      plain: name.replace(/살$/, ""),
      desc: "\uC774 \uD310\uC5D0\uC11C \uB208\uC5D0 \uB744\uB294 \uC790\uB9AC\uC608\uC694.",
      at: "\uC774 \uC790\uB9AC\uC5D0\uC11C\uB294 \uB0B4 \uC0DD\uD65C \uBC29\uC2DD\uC5D0 \uB9DE\uCDB0 \uC4F0\uBA74 \uD3B8\uD574\uC694."
    });
    const groups = KEYS.map((key) => {
      const pos = PILLAR_POSITION[key];
      const p3 = byKey[key];
      if (!p3) {
        return {
          key,
          label: pos.label,
          field: pos.field,
          core: [],
          secondary: [],
          empty: true,
          missing: true
        };
      }
      const tiers = adv && adv.salByPillar ? adv.salByPillar[key] : null;
      const coreNames = tiers && tiers.core ? tiers.core : [];
      const secondNames = tiers && tiers.secondary ? (tiers.secondary || []).filter((s2) => !coreNames.includes(s2)) : [];
      const mapSal = (tier) => (name) => {
        const info = SINSAL_INFO[name] || emptyInfo(name, tier);
        return { name, tier, good: info.good !== false, plain: info.plain, at: info.at && info.at[key] || info.desc || "" };
      };
      return {
        key,
        label: pos.label,
        field: pos.field,
        core: coreNames.map(mapSal("core")),
        secondary: secondNames.map(mapSal("second")),
        empty: false,
        missing: false
      };
    });
    const all = groups.flatMap((g2) => [...g2.core, ...g2.secondary]);
    const dayGroup = groups.find((g2) => g2.key === "day");
    const dayNames = dayGroup ? dayGroup.core.map((s2) => s2.name) : [];
    const coreAll = groups.flatMap((g2) => g2.core);
    const goodCore = coreAll.filter((s2) => s2.good);
    const hardCore = coreAll.filter((s2) => !s2.good);
    const hardInDay = dayGroup ? dayGroup.core.find((s2) => !s2.good) : null;
    const firstHard = hardInDay || hardCore[0] || null;
    let open;
    if (dayNames.length === 0) open = SINSAL_STORY.openDayNone;
    else if (dayNames.length === 1) {
      open = SINSAL_STORY.openDayOne.replaceAll("{names}", dayNames[0]).replaceAll("{josa}", iGa(dayNames[0]));
    } else {
      open = SINSAL_STORY.openDayMany.replaceAll("{names}", dayNames.join(" \xB7 ")).replaceAll("{josa}", iGa(dayNames[dayNames.length - 1]));
    }
    let close2;
    if (!all.length) close2 = SINSAL_STORY.closeEmpty;
    else if (hardCore.length && goodCore.length) {
      const hardName = firstHard ? firstHard.name : "\uCE7C \uAC19\uC740 \uAE30\uC6B4";
      close2 = SINSAL_STORY.closeMixed.replaceAll("{dayName}", dayNames[0] || all[0] && all[0].name || "\uC774 \uC790\uB9AC").replaceAll("{hardName}", hardName).replaceAll("{josa2}", eulReul(hardName));
    } else if (hardCore.length && !goodCore.length) {
      close2 = SINSAL_STORY.closeHard.replaceAll("{dayName}", dayNames[0] || all[0] && all[0].name || "\uC774 \uC790\uB9AC");
    } else {
      close2 = SINSAL_STORY.closeGood.replaceAll("{dayName}", dayNames[0] || all[0] && all[0].name || "\uC774 \uC790\uB9AC");
    }
    const bullets = [];
    groups.forEach((g2) => {
      [...g2.core, ...g2.secondary].forEach((s2) => {
        bullets.push({ pillar: g2.label, field: g2.field, ...s2 });
      });
    });
    return {
      groups,
      bullets,
      story: {
        open,
        walkLead: SINSAL_STORY.walkLead,
        close: close2
      },
      counts: {
        core: coreAll.length,
        second: all.length - coreAll.length
      },
      missingHour: !hasHour
    };
  }
  function buildGongmangStory(me2, adv) {
    const byKey = pillarByKey(me2);
    const branches = adv && adv.gongmang || [];
    const areas = [];
    branches.forEach((b2) => {
      const hit = KEYS.map((k2) => byKey[k2]).find((p3) => p3 && p3.branch === b2.branch);
      const key = hit ? hit.key : null;
      if (!key) return;
      if (areas.some((a2) => a2.key === key)) return;
      const info = GONGMANG.areas[key];
      areas.push({ key, branch: b2.branch, element: b2.element, ...info });
    });
    if (!areas.length) {
      areas.push({ key: "none", branch: branches.map((b2) => b2.branch).join(" \xB7 "), element: "", ...GONGMANG.areas.none });
    }
    return {
      branches,
      metaphor: GONGMANG.metaphor,
      desc: GONGMANG.desc,
      how: GONGMANG.how,
      areas
    };
  }

  // src/core/sajuDetail.js
  var WORK_TIP = {
    \uBAA9: "\uC0C8\uB85C \uC2DC\uC791\uD558\uB294 \uC790\uB9AC\uC5D0\uC11C \uBA3C\uC800 \uC190 \uB4DC\uB294 \uCABD\uC774 \uC720\uB9AC\uD574\uC694. \uBC8C\uC778 \uC77C\uC740 \uD558\uB098\uB9CC \uB05D\uB0B4\uB3C4 \uAC12\uC774 \uB0A8\uC544\uC694.",
    \uD654: "\uC0AC\uB78C \uC55E\uC5D0 \uC11C\uB294 \uC790\uB9AC\uC5D0\uC11C \uC874\uC7AC\uAC10\uC774 \uCEE4\uC838\uC694. \uBC1C\uD45C\uC640 \uC601\uC5C5\uCC98\uB7FC \uB4DC\uB7EC\uB098\uB294 \uC77C\uC774 \uC798 \uBD99\uC8E0.",
    \uD1A0: "\uC911\uAC04\uC5D0\uC11C \uC815\uB9AC\uD558\uB294 \uC5ED\uD560\uC774 \uBD99\uC73C\uBA74 \uC624\uB798 \uAC00\uC694. \uB300\uC2E0 \uB0B4 \uACF5\uC744 \uB9D0\uB85C \uB0A8\uACA8\uC57C \uC778\uC815\uBC1B\uC544\uC694.",
    \uAE08: "\uAE30\uC900\uC744 \uC138\uC6CC \uC790\uB974\uB294 \uC77C\uC5D0\uC11C \uD3C9\uAC00\uAC00 \uBD99\uC5B4\uC694. \uC560\uB9E4\uD55C \uAC78 \uC815\uB9AC\uD558\uB294 \uC790\uB9AC\uAC00 \uB9DE\uC8E0.",
    \uC218: "\uC870\uC6A9\uD788 \uC624\uB798 \uBCF4\uB294 \uC790\uB9AC\uC5D0\uC11C \uAC15\uD574\uC694. \uBD84\uC11D\uACFC \uAE30\uD68D\uCC98\uB7FC \uC2DC\uAC04\uC774 \uD544\uC694\uD55C \uC77C\uC774 \uB9DE\uC544\uC694."
  };
  var MONEY_TIP = {
    \uBAA9: "\uAD50\uC721\uACFC \uC131\uC7A5\uCC98\uB7FC \uD0A4\uC6B0\uB294 \uCABD\uC5D0 \uB3C8\uC744 \uC4F0\uBA74 \uB2E4\uC2DC \uB3CC\uC544\uC640\uC694.",
    \uD654: "\uC0AC\uB78C\uACFC \uCF58\uD150\uCE20\uCC98\uB7FC \uB4DC\uB7EC\uB098\uB294 \uAC83\uC5D0 \uC4F4 \uB3C8\uC774 \uC81C\uC77C \uC798 \uB3CC\uC544\uC640\uC694.",
    \uD1A0: "\uBD80\uB3D9\uC0B0\uACFC \uC0DD\uD65C \uAE30\uBC18\uCC98\uB7FC \uB208\uC5D0 \uBCF4\uC774\uB294 \uC790\uC0B0\uC774 \uB9DE\uC544\uC694.",
    \uAE08: "\uACC4\uC57D\uACFC \uAC70\uB798\uCC98\uB7FC \uC815\uB9AC\uB418\uB294 \uB3C8\uC774 \uB9DE\uC544\uC694. \uB300\uC2E0 \uC870\uAC74\uC740 \uAF2D \uBB38\uC11C\uB85C \uB0A8\uAE30\uC138\uC694.",
    \uC218: "\uC815\uBCF4\uC640 \uD310\uC744 \uC77D\uC5B4\uC11C \uBC84\uB294 \uCABD\uC774 \uB9DE\uC544\uC694. \uB300\uC2E0 \uC0C8\uB294 \uC9C0\uCD9C\uC744 \uBA3C\uC800 \uB9C9\uC73C\uC138\uC694."
  };
  var PEOPLE_TIP = {
    \uBE44\uAC81: "\uB0B4 \uBAAB\uC744 \uB9D0\uB85C \uCC59\uACA8\uC57C \uC624\uB798 \uAC00\uC694. \uB9D0 \uC548 \uD558\uACE0 \uC591\uBCF4\uD558\uBA74 \uC11C\uC6B4\uD568\uC774 \uC313\uC774\uC8E0.",
    \uC2DD\uC0C1: "\uB9D0\uC774 \uC55E\uC11C\uBA74 \uC0C1\uB300 \uC18D\uB3C4\uB97C \uB193\uCCD0\uC694. \uD55C \uBC88 \uBB3C\uC5B4\uBCF4\uACE0 \uB9D0\uD558\uBA74 \uD6E8\uC52C \uD3B8\uD574\uC694.",
    \uC778\uC131: "\uB2E4 \uBC1B\uC544\uC8FC\uB2E4 \uBCF4\uBA74 \uC9C0\uCCD0\uC694. \uC548 \uBC1B\uB294 \uC5F0\uC2B5\uC774 \uD544\uC694\uD558\uC8E0.",
    \uAD00\uC131: "\uC120\uC744 \uC9C0\uD0A4\uB294 \uAC8C \uC7A5\uC810\uC778\uB370, \uAC00\uB054\uC740 \uBA3C\uC800 \uB2E4\uAC00\uAC00\uC57C \uC815\uC774 \uBD99\uC5B4\uC694.",
    \uC7AC\uC131: "\uC4F8\uBAA8\uB85C\uB9CC \uC0AC\uB78C\uC744 \uBCF4\uBA74 \uC815\uC774 \uC548 \uB0A8\uC544\uC694. \uC544\uBB34\uAC83\uB3C4 \uC548 \uD558\uB294 \uC2DC\uAC04\uB3C4 \uD544\uC694\uD558\uC8E0.",
    \uADE0\uD615: "\uBA3C\uC800 \uC5F0\uB77D\uD558\uB294 \uCABD\uC774 \uC774\uACA8\uC694. \uAE30\uB2E4\uB9AC\uBA74 \uAD00\uACC4\uAC00 \uC2DD\uC5B4\uC694."
  };
  var ratioOf = (n2, total) => Math.round(n2 / (total || 1) * 100);
  function workKey(g2) {
    const top = Math.max(...GOD_GROUPS.map((k2) => g2[k2]));
    if (top < 2) return "\uADE0\uD615";
    return GOD_GROUPS.find((k2) => g2[k2] === top);
  }
  function moneyKey(g2) {
    if (g2.\uC7AC\uC131 >= 2) return "\uC7AC\uC131";
    if (g2.\uC2DD\uC0C1 >= 1 && g2.\uC7AC\uC131 >= 1) return "\uC2DD\uC0C1";
    if (g2.\uBE44\uAC81 >= 3) return "\uBE44\uAC81";
    if (g2.\uC778\uC131 >= 2) return "\uC778\uC131";
    if (g2.\uAD00\uC131 >= 2) return "\uAD00\uC131";
    return "\uADE0\uD615";
  }
  function loveKey(g2, gender) {
    const spouse = gender === "M" ? "\uC7AC\uC131" : "\uAD00\uC131";
    if (g2[spouse] >= 2) return spouse;
    if (g2.\uC2DD\uC0C1 >= 2) return "\uC2DD\uC0C1";
    if (g2.\uC778\uC131 >= 2) return "\uC778\uC131";
    if (g2.\uBE44\uAC81 >= 2) return "\uBE44\uAC81";
    return "\uADE0\uD615";
  }
  function peopleKey(g2) {
    if (g2.\uBE44\uAC81 >= 3) return "\uBE44\uAC81";
    if (g2.\uC2DD\uC0C1 >= 2) return "\uC2DD\uC0C1";
    if (g2.\uC778\uC131 >= 2) return "\uC778\uC131";
    if (g2.\uAD00\uC131 >= 2) return "\uAD00\uC131";
    if (g2.\uC7AC\uC131 >= 2) return "\uC7AC\uC131";
    return "\uADE0\uD615";
  }
  function buildSajuDetail(me2, flow, adv) {
    var _a, _b, _c, _d, _e2, _f, _g, _h, _i, _j;
    const el2 = me2.dayElement || "\uBAA9";
    const stem = me2.dayStem || "\uAC11";
    const stemImg = STEM_IMAGE[stem] || STEM_IMAGE.\uAC11;
    const total = me2.godTotal || 7;
    const g2 = me2.godCount || { \uBE44\uAC81: 0, \uC2DD\uC0C1: 0, \uC7AC\uC131: 0, \uAD00\uC131: 0, \uC778\uC131: 0 };
    const advanced = adv && adv.ok ? adv : null;
    const pillars = (me2.pillarsDetail || []).map((p3) => {
      var _a2;
      const s2 = STEM_IMAGE[p3.stem] || {};
      const b2 = BRANCH_IMAGE[p3.branch] || {};
      return {
        key: p3.key,
        label: p3.label,
        stem: p3.stem,
        branch: p3.branch,
        stemHanja: s2.hanja || "",
        branchHanja: b2.hanja || "",
        stemImage: s2.image || "",
        branchImage: b2.image || "",
        stemElement: p3.stemElement,
        branchElement: p3.branchElement,
        stemGod: p3.stemGod,
        branchGod: p3.branchGod,
        isDay: p3.key === "day",
        stage: ((_a2 = advanced == null ? void 0 : advanced.stages) == null ? void 0 : _a2[p3.key]) || ""
      };
    });
    const PILLAR_KEYS2 = ["year", "month", "day", "hour"];
    const byKey = Object.fromEntries(pillars.map((p3) => [p3.key, p3]));
    const panels = {};
    PILLAR_KEYS2.forEach((key) => {
      var _a2, _b2;
      const pos = PILLAR_POSITION[key];
      const p3 = byKey[key];
      if (!pos) return;
      if (!p3) {
        panels[key] = {
          key,
          label: pos.label,
          stageText: pos.stage,
          lead: pos.lead,
          empty: true,
          rows: [],
          hidden: [],
          stage: "",
          stagePlain: ""
        };
        return;
      }
      const rows2 = [];
      if (key === "day") {
        const self = DAY_STEM_SELF[p3.stem] || DAY_STEM_SELF.\uAC11;
        rows2.push({
          tag: "\uC704 \uAE00\uC790",
          name: "\uC77C\uAC04 \xB7 \uB098 \uBCF8\uC778",
          plain: self.plain,
          desc: `${p3.stem} \xB7 ${(STEM_IMAGE[p3.stem] || {}).image || ""}`,
          read: self.read
        });
      } else {
        const god = p3.stemGod || tenGod(stem, p3.stem);
        const m2 = TEN_GOD_MEANING[god];
        if (m2) {
          rows2.push({
            tag: "\uC704 \uAE00\uC790",
            name: god,
            plain: m2.plain,
            desc: m2.desc,
            read: (TEN_GOD_AT[key] || {})[god] || ""
          });
        }
      }
      const branchGod = p3.branchGod;
      const bm = TEN_GOD_MEANING[branchGod];
      if (bm) {
        rows2.push({
          tag: key === "day" ? "\uC544\uB798 \uAE00\uC790 \xB7 \uBC30\uC6B0\uC790 \uC790\uB9AC" : "\uC544\uB798 \uAE00\uC790",
          name: branchGod,
          plain: bm.plain,
          desc: bm.desc,
          read: (TEN_GOD_AT[key] || {})[branchGod] || ""
        });
      }
      const stage = ((_a2 = advanced == null ? void 0 : advanced.stages) == null ? void 0 : _a2[key]) || "";
      panels[key] = {
        key,
        label: pos.label,
        stageText: pos.stage,
        lead: pos.lead,
        empty: false,
        rows: rows2,
        hidden: ((_b2 = advanced == null ? void 0 : advanced.hidden) == null ? void 0 : _b2[key]) || [],
        stage,
        stagePlain: STAGES12[stage] || ""
      };
    });
    const elementTotal = ELEMENTS.reduce((acc, e2) => acc + (me2.elementCount[e2] || 0), 0) || 1;
    const bars2 = ELEMENTS.map((e2) => ({
      e: e2,
      label: ELEMENT_LABEL[e2],
      n: me2.elementCount[e2] || 0,
      pct: ratioOf(me2.elementCount[e2] || 0, elementTotal),
      color: ELEMENT_COLOR[e2],
      soft: ELEMENT_SOFT[e2],
      status: me2.elementCount[e2] === 0 ? "none" : me2.elementCount[e2] === 1 ? "thin" : "ok"
    }));
    const strongEl = me2.dominant || "\uBAA9";
    const weakEl = me2.lacking || "\uC218";
    const maxCount = Math.max(...ELEMENTS.map((e2) => me2.elementCount[e2] || 0));
    const minCount = Math.min(...ELEMENTS.map((e2) => me2.elementCount[e2] || 0));
    const overflowing = maxCount > 0 && maxCount >= 2 ? ELEMENTS.filter((e2) => (me2.elementCount[e2] || 0) === maxCount) : [];
    const emptyEls = ELEMENTS.filter((e2) => (me2.elementCount[e2] || 0) === minCount);
    const zeroEls = ELEMENTS.filter((e2) => (me2.elementCount[e2] || 0) === 0);
    const weakAlso = zeroEls.filter((e2) => e2 !== weakEl).map((e2) => ELEMENT_LABEL[e2]);
    const godBars = GOD_GROUPS.map((k2) => ({
      group: k2,
      label: GOD_GROUP_LABEL[k2].label,
      short: GOD_GROUP_LABEL[k2].short,
      n: g2[k2],
      pct: ratioOf(g2[k2], total)
    }));
    const godTop = workKey(g2);
    const relationLines = (me2.relations || []).map((r2) => ({
      type: r2.type,
      text: `${r2.a}\xB7${r2.b} ${RELATION_PLAIN[r2.type] || ""}`
    }));
    const hasClash = (me2.relations || []).some((r2) => ["\uCDA9", "\uD615", "\uD30C", "\uD574"].includes(r2.type));
    const hasTie = (me2.relations || []).some((r2) => ["\uC721\uD569", "\uC0BC\uD569", "\uBC18\uD569", "\uD569"].includes(r2.type));
    const wKey = workKey(g2);
    const mKey = moneyKey(g2);
    const lKey = loveKey(g2, me2.gender);
    const pKey = peopleKey(g2);
    const workTip = hasClash ? "\uC77C\uD558\uB294 \uC790\uB9AC\uAC00 \uC790\uC8FC \uBC14\uB00C\uB294 \uD3B8\uC774\uC5D0\uC694. \uC62E\uAE38 \uB54C\uB9C8\uB2E4 \uBC30\uC6B4 \uAC78 \uC801\uC5B4\uB450\uBA74 \uB2E4\uC74C \uC790\uB9AC\uC5D0\uC11C \uAC12\uC774 \uC62C\uB77C\uAC00\uC694." : hasTie ? "\uC0AC\uB78C\uC744 \uD1B5\uD574 \uC77C\uC774 \uB4E4\uC5B4\uC624\uB294 \uD3B8\uC774\uC5D0\uC694. \uD63C\uC790 \uC900\uBE44\uD558\uAE30\uBCF4\uB2E4 \uBA3C\uC800 \uB9D0 \uAEBC\uB0B4\uB294 \uAC8C \uBE68\uB77C\uC694." : WORK_TIP[el2];
    const loveTip = me2.gender === "M" && g2.\uC7AC\uC131 === 0 ? "\uD45C\uD604\uC740 \uC11C\uD234\uB7EC\uB3C4 \uD589\uB3D9\uC73C\uB85C \uCC59\uAE30\uB294 \uCABD\uC774\uC5D0\uC694. \uB9D0\uBCF4\uB2E4 \uC624\uB798 \uACC1\uC5D0 \uC788\uB294 \uAC8C \uB098\uC758 \uC560\uC815\uC774\uC8E0. \uC0C1\uB300\uAC00 \uADF8\uAC78 \uC54C\uC544\uBCF4\uAC8C \uD3C9\uC18C\uC5D0 \uD55C \uBC88\uC529 \uB9D0\uB85C \uD574\uC8FC\uC138\uC694." : me2.gender !== "M" && g2.\uAD00\uC131 === 0 ? "\uAC04\uC12D \uC5C6\uC774 \uB0B4 \uC790\uB9AC\uB97C \uC874\uC911\uD574\uC8FC\uB294 \uC0AC\uB78C\uC774 \uB9DE\uC544\uC694. \uAD6C\uC18D\uD558\uB294 \uC21C\uAC04 \uB9C8\uC74C\uC774 \uB2EB\uD600\uC694." : hasTie ? "\uACC1\uC5D0 \uC788\uB294 \uC0AC\uB78C\uACFC \uC790\uC5F0\uC2A4\uB7FD\uAC8C \uC774\uC5B4\uC9C0\uB294 \uD3B8\uC774\uC5D0\uC694. \uCC98\uC74C \uBCF4\uB294 \uC0AC\uB78C\uBCF4\uB2E4 \uB450\uC138 \uBC88 \uB9CC\uB09C \uC0AC\uB78C\uC774 \uB2F5\uC774\uC8E0." : hasClash ? "\uAC00\uAE4C\uC6CC\uC9C8\uC218\uB85D \uBD80\uB52A\uD788\uAE30 \uC26C\uC6CC\uC694. \uAC70\uB9AC\uB97C \uC870\uAE08 \uB450\uB294 \uAC8C \uC624\uD788\uB824 \uC624\uB798 \uAC00\uC694." : "\uC88B\uC544\uD558\uB294 \uB9C8\uC74C\uC740 \uB9D0\uB85C \uD574\uC57C \uC804\uD574\uC838\uC694. \uB208\uCE58\uB85C \uC54C\uC544\uC8FC\uAE38 \uAE30\uB2E4\uB9AC\uBA74 \uB193\uCE58\uC8E0.";
    const areas = [
      { key: "work", title: "\uC77C \xB7 \uCEE4\uB9AC\uC5B4", icon: "bolt", head: AREA_WORK[wKey].head, body: AREA_WORK[wKey].body, tip: workTip },
      { key: "money", title: "\uC7AC\uBB3C \xB7 \uB3C8", icon: "won", head: AREA_MONEY[mKey].head, body: AREA_MONEY[mKey].body, tip: MONEY_TIP[el2] },
      { key: "love", title: "\uC5F0\uC560 \xB7 \uC778\uC5F0", icon: "heart", head: AREA_LOVE[lKey].head, body: AREA_LOVE[lKey].body, tip: loveTip },
      { key: "people", title: "\uB300\uC778 \xB7 \uAD00\uACC4", icon: "friends", head: AREA_PEOPLE[pKey].head, body: AREA_PEOPLE[pKey].body, tip: PEOPLE_TIP[pKey] }
    ];
    const packFlow = (piece, pool) => {
      const c2 = pool[piece.stemGod] || pool.\uC815\uC778;
      const brLine = DAY_BRANCH_FLOW[piece.branchRelation] || DAY_BRANCH_FLOW.\uBB34\uAD00;
      return {
        label: piece.label,
        pillar: piece.pillar,
        stemGod: piece.stemGod,
        element: piece.stemElement,
        head: c2.head,
        body: c2.body,
        chance: c2.chance,
        caution: c2.caution,
        branchLine: brLine.line,
        branchGood: brLine.good,
        branchRelation: piece.branchRelation
      };
    };
    const strengthKey = (advanced == null ? void 0 : advanced.strength) || "neutral";
    const strengthInfo = DAY_STRENGTH[strengthKey] || DAY_STRENGTH.neutral;
    const GEUK_BY_GOD = {
      \uBE44\uACAC: "\uBE44\uAC81\uACA9",
      \uAC81\uC7AC: "\uBE44\uAC81\uACA9",
      \uC2DD\uC2E0: "\uC2DD\uC0C1\uACA9",
      \uC0C1\uAD00: "\uC2DD\uC0C1\uACA9",
      \uD3B8\uC7AC: "\uC7AC\uACA9",
      \uC815\uC7AC: "\uC7AC\uACA9",
      \uD3B8\uAD00: "\uAD00\uACA9",
      \uC815\uAD00: "\uAD00\uACA9",
      \uD3B8\uC778: "\uC778\uC218\uACA9",
      \uC815\uC778: "\uC778\uC218\uACA9"
    };
    const monthPillar = (me2.pillarsDetail || []).find((p3) => p3.key === "month") || {};
    const monthGod = monthPillar.branchGod || "";
    const engineGeuk = String((advanced == null ? void 0 : advanced.geukguk) || "");
    const specialGeuk = ["\uC885\uC655\uACA9", "\uC885\uC57D\uACA9"].includes(engineGeuk) ? engineGeuk : "";
    const geukKey = specialGeuk || GEUK_BY_GOD[monthGod] || (GEUKGUK[engineGeuk] ? engineGeuk : "\uAE30\uD0C0");
    const geukInfo = GEUKGUK[geukKey] || GEUKGUK.\uAE30\uD0C0;
    const yongEl = ((_a = advanced == null ? void 0 : advanced.yongsin) == null ? void 0 : _a.element) || "";
    const yongInfo = YONGSIN[yongEl] || null;
    const salRows = (list2, tier) => list2.map((name) => {
      const info = SINSAL_INFO[name] || { good: tier === "core", plain: name.replace(/살$/, ""), desc: "\uC774 \uD310\uC5D0\uC11C \uB208\uC5D0 \uB744\uB294 \uC790\uB9AC\uC608\uC694." };
      return { name, tier, good: info.good, plain: info.plain, desc: info.desc };
    });
    const sinsalCore = salRows(((_b = advanced == null ? void 0 : advanced.sinsal) == null ? void 0 : _b.core) || [], "core");
    const sinsalSecond = salRows(((_c = advanced == null ? void 0 : advanced.sinsal) == null ? void 0 : _c.secondary) || [], "second");
    const daeunList = (((_d = advanced == null ? void 0 : advanced.daeun) == null ? void 0 : _d.list) || []).map((d2) => ({
      ...d2,
      tip: DAEUN_TIP[d2.stemGod] || ""
    }));
    const daeunCurrent = ((_e2 = advanced == null ? void 0 : advanced.daeun) == null ? void 0 : _e2.current) ? daeunList.find((d2) => d2.startAge === advanced.daeun.current.startAge) || null : null;
    const daeunNext = daeunCurrent ? daeunList.find((d2) => d2.startAge === advanced.daeun.current.endAge + 1) || null : null;
    return {
      stem,
      stemImage: stemImg.image || "",
      stemVerb: stemImg.verb || "",
      stemHanja: stemImg.hanja || "",
      dayPoint: `${stemImg.verb || ""} ${stemImg.image || ""}`.trim(),
      dayElement: el2,
      dayElementLabel: ELEMENT_LABEL[el2] || el2,
      pillars,
      panels,
      hasHour: Boolean(me2.time),
      hasEngine: Boolean(advanced),
      bars: bars2,
      overflowing,
      emptyEls,
      strong: {
        e: strongEl,
        label: ELEMENT_LABEL[strongEl],
        text: ELEMENT_TRAIT[strongEl].strong,
        life: ELEMENT_TRAIT[strongEl].overLife
      },
      weak: {
        e: weakEl,
        label: ELEMENT_LABEL[weakEl],
        text: ELEMENT_TRAIT[weakEl].lack,
        fills: ELEMENT_TRAIT[weakEl].fills,
        life: ELEMENT_TRAIT[weakEl].lackLife,
        also: weakAlso
      },
      godBars,
      godTop,
      godTopLabel: ((_f = GOD_GROUP_LABEL[godTop]) == null ? void 0 : _f.label) || "\uADE0\uD615",
      relations: relationLines,
      areas,
      year: packFlow(flow.year, YEAR_FLOW),
      month: packFlow(flow.month, MONTH_FLOW),
      strength: {
        key: strengthKey,
        label: strengthInfo.label,
        plain: strengthInfo.plain,
        desc: strengthInfo.desc,
        score: (_g = advanced == null ? void 0 : advanced.strengthScore) != null ? _g : null
      },
      geukguk: {
        key: geukKey,
        name: engineGeuk && specialGeuk ? engineGeuk : geukKey,
        plain: geukInfo.plain,
        desc: geukInfo.desc,
        fit: geukInfo.fit,
        basis: monthGod ? `\uC6D4\uC9C0 ${monthPillar.branch} \uBCF8\uAE30 ${monthGod}\uC73C\uB85C \uBD24\uC5B4\uC694` : ""
      },
      yongsin: yongInfo ? { element: yongEl, label: yongInfo.plain, why: yongInfo.why, how: yongInfo.how, stems: ((_h = advanced == null ? void 0 : advanced.yongsin) == null ? void 0 : _h.stems) || [] } : {
        element: "",
        label: ELEMENT_LABEL[weakEl],
        why: `\uC9C0\uAE08 \uB124 \uD310\uC5D0\uC11C \uC81C\uC77C \uBE44\uC5B4 \uC788\uB294 \uCABD\uC774 ${ELEMENT_LABEL[weakEl]} \uAE30\uC6B4\uC774\uC5D0\uC694. \uADF8\uCABD\uC744 \uCC44\uC6B0\uB294 \uAC8C \uADE0\uD615\uC5D0 \uB9DE\uC544\uC694.`,
        how: ELEMENT_TRAIT[weakEl].fills,
        stems: []
      },
      sinsal: { core: sinsalCore, second: sinsalSecond },
      sinsalStory: buildSinsalNarrative(me2, advanced),
      gongmang: {
        branches: (advanced == null ? void 0 : advanced.gongmang) || [],
        desc: GONGMANG.desc,
        how: GONGMANG.how
      },
      gongmangStory: buildGongmangStory(me2, advanced),
      story: buildPillarNarrative(me2, advanced),
      daeun: {
        startAge: (_j = (_i = advanced == null ? void 0 : advanced.daeun) == null ? void 0 : _i.startAge) != null ? _j : null,
        list: daeunList,
        current: daeunCurrent,
        next: daeunNext
      }
    };
  }

  // src/content/calendar.js
  var DAY_LEVEL = {
    good: { word: "\uC88B\uC740 \uB0A0", tone: "good" },
    normal: { word: "\uBB34\uB09C\uD55C \uB0A0", tone: "normal" },
    caution: { word: "\uC870\uC2EC\uD560 \uB0A0", tone: "caution" },
    bad: { word: "\uBE44\uC6CC\uB458 \uB0A0", tone: "caution" }
  };
  var DECISION = {
    good: { code: "O", label: "\uBC00\uC5B4\uB3C4 \uB428" },
    normal: { code: "\u25B3", label: "\uD655\uC778\uD558\uACE0 \uACB0\uC815" },
    caution: { code: "X", label: "\uC624\uB298\uC740 \uBBF8\uB8E8\uAE30" }
  };
  var DECISION_WHY = {
    O: [
      "\uC624\uB298 \uACB0\uC815\uC740 \uADF8 \uC790\uB9AC\uC5D0\uC11C \uD558\uC138\uC694. \uC6B4\uC774 \uB0B4 \uD3B8\uC774\uB77C \uBC00\uBA74 \uBD99\uC5B4\uC694.",
      "\uBD80\uD0C1\uACFC \uC5F0\uB77D, \uACC4\uC57D \uBAA8\uB450 \uAEBC\uB0B4\uB3C4 \uB3FC\uC694. \uC870\uAC74\uB9CC \uD55C \uBC88 \uD655\uC778\uD558\uC138\uC694."
    ],
    "\u25B3": [
      "\uD070 \uACB0\uC815\uC740 \uD558\uB098\uB9CC \uD558\uACE0 \uB098\uBA38\uC9C0\uB294 \uB0B4\uC77C\uB85C \uB118\uAE30\uC138\uC694. \uC624\uB298\uC740 \uACE0\uB974\uB294 \uAC8C \uBC18\uC774\uC5D0\uC694.",
      "\uBC29\uD5A5\uC740 \uC7A1\uB418 \uC870\uAC74\uC740 \uAE00\uB85C \uB0A8\uAE30\uC138\uC694. \uD655\uC778 \uD55C \uBC88\uC774\uBA74 \uCDA9\uBD84\uD574\uC694."
    ],
    X: [
      "\uC911\uC694\uD55C \uACB0\uC815\uACFC \uACC4\uC57D\uC740 \uB0B4\uC77C\uB85C \uBBF8\uB8E8\uC138\uC694. \uC624\uB298 \uB0B4\uB9AC\uBA74 \uB4A4\uC5D0 \uD6C4\uD68C\uD574\uC694.",
      "\uC9C0\uAE08\uC740 \uBC00\uC9C0 \uB9D0\uACE0 \uD558\uB8E8 \uB450\uC138\uC694. \uAE09\uD55C \uBD88 \uD558\uB098\uB9CC \uB044\uBA74 \uB3FC\uC694."
    ]
  };
  var REL_LINE = {
    in: "\uC624\uB298 \uAE30\uC6B4\uC774 \uB098\uB97C \uCC44\uC6CC\uC8FC\uB294 \uCABD\uC73C\uB85C \uB4E4\uC5B4\uC640\uC694. \uBC30\uC6B0\uAC70\uB098 \uC815\uB9AC\uD558\uAE30 \uC88B\uC740 \uB0A0\uC774\uC5D0\uC694.",
    out: "\uB0B4 \uAE30\uC6B4\uC774 \uBC16\uC73C\uB85C \uB098\uAC00\uB294 \uB0A0\uC774\uC5D0\uC694. \uB9D0\uD558\uACE0 \uB9CC\uB4E4\uACE0 \uBCF4\uC5EC\uC8FC\uB294 \uCABD\uC774 \uC798 \uD480\uB824\uC694.",
    same: "\uAC19\uC740 \uACB0\uC758 \uAE30\uC6B4\uC774 \uACB9\uCE58\uB294 \uB0A0\uC774\uC5D0\uC694. \uC775\uC219\uD55C \uC77C\uC744 \uADF8\uB300\uB85C \uBC00\uBA74 \uD3B8\uD558\uAC8C \uAC00\uC694.",
    press: "\uC624\uB298 \uAE30\uC6B4\uC774 \uB098\uB97C \uB204\uB974\uB294 \uCABD\uC774\uC5D0\uC694. \uBB34\uB9AC\uD558\uAC8C \uBC00\uBA74 \uD53C\uACE4\uB9CC \uB0A8\uC544\uC694.",
    push: "\uB0B4\uAC00 \uC624\uB298 \uAE30\uC6B4\uC744 \uB204\uB974\uB294 \uB0A0\uC774\uC5D0\uC694. \uACB0\uC815\uC740 \uB418\uB294\uB370 \uC8FC\uBCC0\uC774 \uB530\uB77C\uC624\uAE30 \uC5B4\uB824\uC6CC\uC694."
  };
  var DAY_LINE = {
    good: [
      "\uBBF8\uB904\uB454 \uC77C \uD558\uB098\uB97C \uC624\uB298 \uB05D\uB0B4\uBA74 \uB2E4\uC74C \uC8FC\uAC00 \uD3B8\uD574\uC838\uC694.",
      "\uC0AC\uB78C\uC5D0\uAC8C \uBA3C\uC800 \uB9D0 \uAC78\uAE30 \uC88B\uC740 \uB0A0\uC774\uC5D0\uC694. \uC5F0\uB77D \uD558\uB098\uAC00 \uD310\uC744 \uBC14\uAFD4\uC694.",
      "\uB3C8\uC774 \uC624\uAC00\uB294 \uACB0\uC815\uC740 \uC624\uB298 \uD574\uB3C4 \uBB34\uB9AC \uC5C6\uC5B4\uC694. \uC870\uAC74\uB9CC \uD655\uC778\uD558\uC138\uC694.",
      "\uC0C8\uB85C \uC2DC\uC791\uD558\uB294 \uCABD\uC774 \uC798 \uBD99\uB294 \uB0A0\uC774\uC5D0\uC694. \uC791\uAC8C\uB77C\uB3C4 \uCCAB \uB2E8\uACC4\uB97C \uB5BC\uC138\uC694."
    ],
    normal: [
      "\uD06C\uAC8C \uBC00\uAE30\uBCF4\uB2E4 \uD558\uB358 \uAC78 \uB9C8\uBB34\uB9AC\uD558\uB294 \uCABD\uC774 \uC774\uB4DD\uC778 \uB0A0\uC774\uC5D0\uC694.",
      "\uD3C9\uC18C \uC18D\uB3C4\uB85C \uAC00\uBA74 \uB418\uB294 \uB0A0\uC774\uC5D0\uC694. \uC0C8\uB85C \uBC8C\uC774\uC9C0 \uC54A\uC73C\uBA74 \uD3B8\uD574\uC694.",
      "\uD655\uC778 \uD55C \uBC88\uB9CC \uB354 \uD558\uBA74 \uC2E4\uC218\uAC00 \uC904\uC5B4\uB4DC\uB294 \uB0A0\uC774\uC5D0\uC694.",
      "\uC911\uC694\uD55C \uC57D\uC18D\uC740 \uC2DC\uAC04\uACFC \uC7A5\uC18C\uB97C \uD55C \uBC88 \uB354 \uD655\uC778\uD558\uC138\uC694."
    ],
    caution: [
      "\uACB0\uB860\uBD80\uD130 \uB9D0\uD558\uBA74 \uC5B4\uAE0B\uB098\uAE30 \uC26C\uC6B4 \uB0A0\uC774\uC5D0\uC694. \uD55C \uBC88 \uBB3C\uC5B4\uBCF4\uACE0 \uB9D0\uD558\uC138\uC694.",
      "\uD070 \uC9C0\uCD9C\uACFC \uACC4\uC57D\uC740 \uD558\uB8E8 \uBBF8\uB8E8\uB294 \uAC8C \uB098\uC740 \uB0A0\uC774\uC5D0\uC694.",
      "\uAC10\uC815\uC774 \uBA3C\uC800 \uC62C\uB77C\uC624\uAE30 \uC26C\uC6B4 \uB0A0\uC774\uC5D0\uC694. \uB2F5\uC7A5\uC740 \uD55C \uBC15\uC790 \uB450\uACE0 \uD558\uC138\uC694.",
      "\uBAB8\uC774 \uBA3C\uC800 \uC9C0\uCE58\uB294 \uB0A0\uC774\uC5D0\uC694. \uC77C\uC815 \uD558\uB098\uB294 \uBE44\uC6CC\uB450\uC138\uC694."
    ],
    bad: [
      "\uC624\uB298 \uACB0\uC815\uD55C \uAC78 \uB418\uB3CC\uB9AC\uAE30 \uC5B4\uB824\uC6B4 \uB0A0\uC774\uC5D0\uC694. \uBBF8\uB8E8\uB294 \uAC8C \uC774\uB4DD\uC774\uC5D0\uC694.",
      "\uB9D0\uC774 \uC138\uAC8C \uB098\uAC00\uAE30 \uC26C\uC6B4 \uB0A0\uC774\uC5D0\uC694. \uC911\uC694\uD55C \uB300\uD654\uB294 \uB0B4\uC77C\uB85C \uBBF8\uB8E8\uC138\uC694.",
      "\uD53C\uACE4\uC774 \uC313\uC5EC \uD310\uB2E8\uC774 \uD750\uB824\uC9C0\uB294 \uB0A0\uC774\uC5D0\uC694. \uC26C\uB294 \uCABD\uC774 \uB0A8\uB294 \uC7A5\uC0AC\uC608\uC694.",
      "\uC0C8\uB85C \uBC8C\uC774\uC9C0 \uB9D0\uACE0 \uC815\uB9AC\uB9CC \uD558\uB294 \uB0A0\uC774\uC5D0\uC694."
    ]
  };
  var DAY_DO = {
    good: [
      "\uBBF8\uB904\uB454 \uC77C \uD558\uB098\uB97C \uC624\uB298 \uB05D\uB0B4\uAE30",
      "\uC5F0\uB77D \uD55C \uBC88 \uBA3C\uC800 \uD574\uBCF4\uAE30",
      "\uB3C8\uC774 \uC624\uAC00\uB294 \uACB0\uC815\uC740 \uC870\uAC74\uB9CC \uD655\uC778\uD558\uACE0 \uC9C4\uD589\uD558\uAE30"
    ],
    normal: [
      "\uD558\uB358 \uC77C \uB9C8\uBB34\uB9AC\uD558\uAE30",
      "\uD655\uC778 \uD55C \uBC88 \uB354 \uD558\uACE0 \uACB0\uC815\uD558\uAE30",
      "\uC57D\uC18D \uC2DC\uAC04\xB7\uC7A5\uC18C \uB2E4\uC2DC \uD655\uC778\uD558\uAE30"
    ],
    caution: [
      "\uB2F5\uC7A5\uC740 \uD55C \uBC15\uC790 \uB450\uACE0 \uBCF4\uB0B4\uAE30",
      "\uC911\uC694\uD55C \uC774\uC57C\uAE30\uB294 \uB0B4\uC77C\uB85C \uBBF8\uB8E8\uAE30",
      "\uC77C\uC815 \uD558\uB098\uB294 \uBE44\uC6CC\uB450\uAE30"
    ],
    bad: [
      "\uC0C8\uB85C \uBC8C\uC774\uC9C0 \uC54A\uACE0 \uC815\uB9AC\uB9CC \uD558\uAE30",
      "\uD070 \uACB0\uC81C\xB7\uACC4\uC57D\uC740 \uB0B4\uC77C\uB85C \uB118\uAE30\uAE30",
      "\uC608\uBBFC\uD55C \uC774\uC57C\uAE30\uB294 \uC624\uB298 \uAEBC\uB0B4\uC9C0 \uC54A\uAE30"
    ]
  };
  var DAY_AVOID = {
    good: ["\uBC8C\uC774\uAE30\uB9CC \uD558\uACE0 \uB9C8\uBB34\uB9AC \uC548 \uD558\uAE30"],
    normal: ["\uD655\uC778 \uC5C6\uC774 \uBC14\uB85C \uACB0\uC815\uD558\uAE30"],
    caution: ["\uD070 \uC9C0\uCD9C\xB7\uACC4\uC57D", "\uAC10\uC815\uC774 \uC62C\uB77C\uC628 \uB2F5\uC7A5"],
    bad: ["\uB418\uB3CC\uB9AC\uAE30 \uC5B4\uB824\uC6B4 \uACB0\uC815", "\uC0C8 \uACC4\uC57D\xB7\uC0C8 \uC9C0\uCD9C"]
  };
  var WEEK_HEAD = ["\uC77C", "\uC6D4", "\uD654", "\uC218", "\uBAA9", "\uAE08", "\uD1A0"];
  var MONTH_CHIP = {
    good: "\uC88B\uC740 \uB2EC",
    normal: "\uBB34\uB09C\uD55C \uB2EC",
    caution: "\uC8FC\uC758\uD560 \uB2EC"
  };
  var MONTH_LINE = {
    good: "\uC774 \uB2EC\uC5D0 \uBBF8\uB904\uB454 \uAC78 \uAEBC\uB0B4\uBA74 \uC798 \uBD99\uC5B4\uC694. \uC0AC\uB78C \uB9CC\uB098\uB294 \uC790\uB9AC\uB3C4 \uC774 \uB2EC\uC774 \uC88B\uC544\uC694.",
    normal: "\uD06C\uAC8C \uC624\uB974\uB0B4\uB9AC\uC9C0 \uC54A\uB294 \uB2EC\uC774\uC5D0\uC694. \uD558\uB358 \uC77C\uC744 \uC815\uB9AC\uD558\uB294 \uCABD\uC774 \uB0A8\uB294 \uC7A5\uC0AC\uC608\uC694.",
    caution: "\uC77C\uC774 \uBAB0\uB9AC\uAC70\uB098 \uB9D0\uC774 \uC138\uC9C0\uAE30 \uC26C\uC6B4 \uB2EC\uC774\uC5D0\uC694. \uACB0\uC815\uC740 \uD55C \uBC88 \uB354 \uD655\uC778\uD558\uACE0 \uC9C0\uCD9C\uC740 \uBBF8\uB9AC \uC815\uD574\uB450\uC138\uC694."
  };

  // src/content/todayHub.js
  var HUB_LINE = {
    in: [
      "\uC624\uB298\uC740 \uBA38\uB9AC\uAC00 \uB9D1\uACE0 \uC0DD\uAC01\uC774 \uC798 \uC815\uB9AC\uB418\uB294 \uB0A0\uC774\uC5D0\uC694. \uCC28\uBD84\uD788 \uC815\uB9AC\uD574 \uB454 \uC77C \uD558\uB098\uB97C \uB05D\uB0B4\uAE30 \uC88B\uC740 \uB0A0\uC774\uC5D0\uC694.",
      "\uC624\uB298\uC740 \uD63C\uC790 \uC9D1\uC911\uC774 \uC798 \uB418\uB294 \uB0A0\uC774\uC5D0\uC694. \uBBF8\uB904\uB454 \uC815\uB9AC \uD558\uB098\uB97C \uC870\uC6A9\uD788 \uB05D\uB0B4\uBA74 \uB0A8\uB294 \uAC8C \uC788\uC5B4\uC694."
    ],
    out: [
      "\uC624\uB298\uC740 \uB0B4 \uD798\uC774 \uBC16\uC73C\uB85C \uB098\uAC00\uC694. \uB2E4 \uD574\uC8FC\uC9C0 \uB9D0\uACE0 \uD558\uB098\uB294 \uB0B4 \uBAAB\uC73C\uB85C \uB0A8\uAE30\uC138\uC694.",
      "\uC6C0\uC9C1\uC774\uBA74 \uB418\uB294\uB370 \uB0A8 \uCC59\uAE30\uB2E4 \uC9C0\uCCD0\uC694. \uC911\uAC04\uC5D0 \uD55C \uBC88 \uB04A\uC5B4 \uC26C\uC138\uC694."
    ],
    same: [
      "\uC624\uB298\uC740 \uD798 \uBE7C\uB3C4 \uB3FC\uC694. \uD558\uB358 \uC21C\uC11C\uB300\uB85C \uAC00\uBA74 \uC54C\uC544\uC11C \uAD74\uB7EC\uAC00\uC694.",
      "\uD06C\uAC8C \uBC8C\uC774\uC9C0 \uB9D0\uACE0 \uD558\uB098\uB9CC \uB9C8\uBB34\uB9AC\uD558\uC138\uC694. \uADF8\uAC8C \uC81C\uC77C \uB0A8\uC544\uC694."
    ],
    press: [
      "\uC624\uB298\uC740 \uB9D0 \uC904\uC774\uACE0 \uACB0\uC815\uC740 \uB0B4\uC77C\uB85C. \uB2F5\uC7A5\uC740 \uD55C \uBC15\uC790 \uB4A4\uC5D0 \uD558\uC138\uC694.",
      "\uC608\uBBFC\uD574\uC9C0\uAE30 \uC26C\uC6B4 \uB0A0\uC774\uC5D0\uC694. \uB9DE\uBC1B\uC9C0 \uB9D0\uACE0 \uD55C \uBC88 \uB450\uACE0 \uBCF4\uC138\uC694."
    ],
    push: [
      "\uC624\uB298\uC740 \uD558\uB098\uB9CC \uACE8\uB77C \uB05D\uAE4C\uC9C0 \uBBF8\uC138\uC694. \uC5EC\uB7EC \uAC1C\uB294 \uB2E4 \uBC18\uCBE4\uC5D0\uC11C \uBA48\uCDB0\uC694.",
      "\uB0B4\uAC00 \uBC29\uD5A5\uC744 \uC7A1\uC544\uC57C \uD480\uB824\uC694. \uC560\uB9E4\uD558\uAC8C \uB0A8\uC740 \uD558\uB098\uB97C \uC9C0\uAE08 \uC815\uB9AC\uD558\uC138\uC694."
    ]
  };
  var HUB_DECISION = {
    in: {
      code: "O",
      label: "\uBC00\uC5B4\uB3C4 \uB428",
      lines: [
        "\uC624\uB298 \uACB0\uC815\uC740 \uADF8 \uC790\uB9AC\uC5D0\uC11C \uB0B4\uB9AC\uC138\uC694. \uBA38\uB9AC\uAC00 \uC815\uB9AC\uB3FC \uC788\uC5B4\uC11C \uBBF8\uB8E8\uBA74 \uC624\uD788\uB824 \uD750\uB824\uC838\uC694.",
        "\uC815\uB9AC\uD574 \uB454 \uC77C\uC740 \uC624\uB298 \uB05D\uB0B4\uB294 \uCABD\uC774 \uC88B\uC544\uC694. \uC870\uAC74\uB9CC \uD55C \uBC88 \uD655\uC778\uD558\uACE0 \uB9C8\uBB34\uB9AC\uD558\uC138\uC694."
      ]
    },
    out: {
      code: "\u25B3",
      label: "\uBC18\uB9CC \uBC00\uAE30",
      lines: [
        "\uACB0\uC815\uC740 \uB418\uB294\uB370 \uB0B4\uAC00 \uB2E4 \uC9CA\uC5B4\uC9C0\uAC8C \uB3FC\uC694. \uC870\uAC74 \uD558\uB098\uB294 \uB0B4 \uCABD\uC73C\uB85C \uC7A1\uC73C\uC138\uC694.",
        "\uBC00\uBA74 \uB418\uB294\uB370 \uB0A8\uB294 \uAC8C \uC801\uC5B4\uC694. \uB0B4 \uBAAB\uC744 \uBA3C\uC800 \uCC59\uAE30\uACE0 \uB9D0\uD558\uC138\uC694."
      ]
    },
    same: {
      code: "\u25B3",
      label: "\uADF8\uB300\uB85C \uAC00\uAE30",
      lines: [
        "\uD070 \uACB0\uC815\uC740 \uAD73\uC774 \uC624\uB298 \uD558\uC9C0 \uB9C8\uC138\uC694. \uD558\uB358 \uAC78 \uB9C8\uBB34\uB9AC\uD558\uB294 \uCABD\uC774 \uB0A8\uC544\uC694.",
        "\uC0C8\uB85C \uC815\uD558\uAE30\uBCF4\uB2E4 \uD655\uC778\uD558\uACE0 \uB118\uAE30\uC138\uC694. \uC2E4\uC218\uB9CC \uC548 \uD558\uBA74 \uB3FC\uC694."
      ]
    },
    press: {
      code: "X",
      label: "\uC624\uB298\uC740 \uC811\uAE30",
      lines: [
        "\uC911\uC694\uD55C \uACB0\uC815\uACFC \uACC4\uC57D\uC740 \uB0B4\uC77C\uB85C \uBBF8\uB8E8\uC138\uC694. \uC624\uB298 \uB0B4\uB9AC\uBA74 \uB4A4\uC5D0 \uD6C4\uD68C\uD574\uC694.",
        "\uC9C0\uAE08\uC740 \uBC00\uC9C0 \uB9D0\uACE0 \uD558\uB8E8 \uB450\uC138\uC694. \uAE09\uD55C \uBD88 \uD558\uB098\uB9CC \uB044\uBA74 \uB3FC\uC694."
      ]
    },
    push: {
      code: "\u25B3",
      label: "\uD558\uB098\uB9CC \uBC00\uAE30",
      lines: [
        "\uC5EC\uB7EC \uAC1C \uB9D0\uACE0 \uD558\uB098\uB9CC \uD558\uC138\uC694. \uC624\uB298\uC740 \uACE0\uB974\uB294 \uAC8C \uBC18\uC774\uC5D0\uC694.",
        "\uBC29\uD5A5\uC740 \uB0B4\uAC00 \uC7A1\uB418, \uC870\uAC74\uC740 \uAE00\uB85C \uB0A8\uAE30\uC138\uC694."
      ]
    }
  };
  var HUB_MISTAKE = {
    in: ["\uC0DD\uAC01\uB9CC \uAE38\uC5B4\uC9C0\uACE0 \uACB0\uC815 \uBBF8\uB8E8\uAE30", "\uC900\uBE44\uB9CC \uD558\uB2E4 \uC2DC\uC791 \uBABB \uD558\uAE30"],
    out: ["\uB0A8 \uC77C\uC744 \uB2E4 \uB5A0\uB9E1\uAE30", "\uD53C\uACE4\uD55C \uB0A0\uC5D0 \uC57D\uC18D \uC7A1\uAE30"],
    same: ["\uB0A8\uACFC \uBE44\uAD50\uD558\uAE30", "\uAD73\uC774 \uC0C8\uB85C \uBC8C\uC774\uAE30"],
    press: ["\uD765\uBD84\uD55C \uCC44\uB85C \uACB0\uC81C\uD558\uAE30", "\uADF8 \uC790\uB9AC\uC5D0\uC11C \uBC18\uBC15\uD558\uAE30"],
    push: ["\uB9D0\uB85C \uC774\uAE30\uB824 \uB4E4\uAE30", "\uC870\uAC74\uC744 \uB9D0\uB85C\uB9CC \uB118\uAE30\uAE30"]
  };
  var HUB_MOVE = {
    in: ["\uBCF5\uC7A1\uD55C \uC77C \uD558\uB098 \uCC28\uBD84\uD788 \uC815\uB9AC\uD558\uAE30", "\uBA38\uB9BF\uC18D\uC5D0 \uB4E0 \uC0DD\uAC01 \uC138 \uC904\uB85C \uC801\uAE30"],
    out: ["\uB0B4 \uBAAB \uD558\uB098 \uB0A8\uACA8\uB450\uAE30", "\uC81C\uC77C \uBB34\uAC70\uC6B4 \uAC83 \uD558\uB098\uB9CC \uB05D\uB0B4\uAE30"],
    same: ["\uD558\uB358 \uC77C \uD558\uB098 \uB9C8\uBB34\uB9AC\uD558\uAE30", "\uAD6C\uB3C5 \uD558\uB098 \uC815\uB9AC\uD558\uAE30"],
    press: ["\uB2F5\uC7A5 \uD55C \uBC15\uC790 \uB2A6\uAC8C \uBCF4\uB0B4\uAE30", "\uAE09\uD55C \uBD88 \uD558\uB098\uB9CC \uB044\uACE0 \uD1F4\uADFC\uD558\uAE30"],
    push: ["\uC560\uB9E4\uD558\uAC8C \uB0A8\uC740 \uC77C \uD558\uB098 \uC815\uB9AC\uD558\uAE30", "\uACB0\uB860\uB9CC \uC9E7\uAC8C \uB9D0\uD558\uACE0 \uB118\uAE30\uAE30"]
  };
  var WEEK_POS = [
    "\uC774\uBC88 \uC8FC \uB9C8\uC9C0\uB9C9 \uB0A0\uC774\uC5D0\uC694. \uC624\uB298\uC740 \uCC44\uC6B0\uAE30\uBCF4\uB2E4 \uC815\uB9AC\uD574\uC11C \uC8FC\uB97C \uB2EB\uB294 \uCABD\uC774 \uD3B8\uD574\uC694.",
    "\uC774\uBC88 \uC8FC \uCCAB\uB0A0\uC774\uC5D0\uC694. \uBB58 \uBC00\uACE0 \uBB58 \uBC84\uB9B4\uC9C0 \uC624\uB298 \uC815\uD558\uBA74 \uD55C \uC8FC\uAC00 \uAC00\uBCBC\uC6CC\uC838\uC694.",
    "\uC8FC \uCD08\uBC18\uC774\uB77C \uD798\uC774 \uC544\uC9C1 \uB0A8\uC544 \uC788\uC5B4\uC694. \uBB34\uAC70\uC6B4 \uAC83 \uD558\uB098\uB97C \uC9C0\uAE08 \uCE58\uC6B0\uBA74 \uB4A4\uAC00 \uD3B8\uD574\uC694.",
    "\uC8FC \uC911\uAC04 \uACE0\uBE44\uC608\uC694. \uC5EC\uAE30\uC11C \uD55C \uBC88 \uC228 \uACE0\uB974\uBA74 \uB0A8\uC740 \uC0AC\uD758\uC774 \uB2EC\uB77C\uC694.",
    "\uC8FC \uD6C4\uBC18\uC73C\uB85C \uB118\uC5B4\uAC00\uB294 \uB0A0\uC774\uC5D0\uC694. \uC18D\uB3C4\uAC00 \uBD99\uC73C\uB2C8 \uBBF8\uB904\uB454 \uC5F0\uB77D\uC744 \uC624\uB298 \uD558\uC138\uC694.",
    "\uC8FC \uB9C8\uBB34\uB9AC\uC608\uC694. \uC0C8\uB85C \uBC8C\uC774\uC9C0 \uB9D0\uACE0 \uB05D\uB0BC \uAC83\uB9CC \uB05D\uB0B4\uC138\uC694.",
    "\uC8FC\uB9D0 \uCCAB\uB0A0\uC774\uC5D0\uC694. \uC77C \uC598\uAE30\uB294 \uC7A0\uAE50 \uB0B4\uB824\uB193\uACE0 \uBAB8\uBD80\uD130 \uCC59\uAE30\uC138\uC694."
  ];
  var WEEK_TAIL = {
    in: [
      "\uC774\uBC88 \uC8FC\uB3C4 \uB0B4 \uCABD\uC73C\uB85C \uAE30\uC6B8\uC5B4 \uC788\uC5B4\uC11C, \uC624\uB298 \uBC8C\uC778 \uC77C\uC774 \uB2E4\uC74C \uB0A0\uAE4C\uC9C0 \uB530\uB77C\uC640\uC694.",
      "\uC774\uBC88 \uC8FC \uB0A8\uC740 \uB0A0 \uC911\uC5D0 \uC624\uB298 \uC190\uC774 \uC81C\uC77C \uC798 \uBD99\uC5B4\uC694. \uBBF8\uB8E8\uC9C0 \uB9C8\uC138\uC694."
    ],
    out: [
      "\uC8FC \uC911\uBC18\uC73C\uB85C \uAC08\uC218\uB85D \uB0B4\uAC00 \uC9C0\uCCD0\uC694. \uC624\uB298\uC740 \uB0A8\uB294 \uD798\uC744 \uB0A8\uACA8\uB450\uB294 \uAC8C \uC911\uC694\uD574\uC694.",
      "\uC774\uBC88 \uC8FC\uB294 \uB0B4\uAC00 \uAD74\uB9AC\uB294 \uCABD\uC774\uC5D0\uC694. \uC624\uB298 \uB2E4 \uC368\uBC84\uB9AC\uBA74 \uBAA9\uC694\uC77C\uC774 \uD798\uB4E4\uC5B4\uC694."
    ],
    same: [
      "\uC774\uBC88 \uC8FC\uB3C4 \uD3C9\uC774\uD574\uC694. \uC624\uB298 \uD06C\uAC8C \uBC14\uAFB8\uC9C0 \uB9D0\uACE0 \uADF8\uB300\uB85C \uAC00\uB294 \uAC8C \uB9DE\uC544\uC694.",
      "\uC774\uBC88 \uC8FC\uB294 \uD06C\uAC8C \uD280\uB294 \uB0A0\uC774 \uC5C6\uC5B4\uC694. \uC624\uB298 \uBB34\uB09C\uD558\uAC8C \uB118\uAE30\uBA74 \uB3FC\uC694."
    ],
    press: [
      "\uC774\uBC88 \uC8FC \uC911\uAC04\uC5D0 \uD55C \uBC88 \uB20C\uB9AC\uB294 \uAD6C\uAC04\uC774 \uC788\uB294\uB370, \uC624\uB298\uC774 \uADF8\uB0A0\uC774\uC5D0\uC694. \uD798 \uBE7C\uACE0 \uAC00\uC138\uC694.",
      "\uC774\uBC88 \uC8FC\uAC00 \uBB34\uAC70\uC6CC\uC694. \uC624\uB298\uB9CC \uBC84\uD2F0\uBA74 \uB4A4\uAC00 \uD480\uB824\uC694."
    ],
    push: [
      "\uC774\uBC88 \uC8FC\uB294 \uB0B4\uAC00 \uBC00\uC5B4\uC57C \uAD74\uB7EC\uAC00\uC694. \uC624\uB298 \uD558\uB098\uB9CC \uBC00\uC5B4\uB450\uBA74 \uB098\uBA38\uC9C0\uAC00 \uB530\uB77C\uC640\uC694.",
      "\uC774\uBC88 \uC8FC\uB294 \uB0B4 \uC190\uC5D0 \uB2EC\uB824 \uC788\uC5B4\uC694. \uC624\uB298 \uBC29\uD5A5\uB9CC \uC7A1\uC73C\uBA74 \uB3FC\uC694."
    ]
  };
  var HUB_TIME = {
    in: {
      morning: [
        "\uC624\uC804\uC774 \uC81C\uC77C \uAE68\uB057\uD574\uC694. \uBB34\uAC70\uC6B4 \uAC83 \uD558\uB098\uB97C \uC5EC\uAE30\uC11C \uCE58\uC6B0\uC138\uC694.",
        "\uC624\uC804\uC5D0 \uBA38\uB9AC\uAC00 \uC81C\uC77C \uB9D1\uC544\uC694. \uC0DD\uAC01\uC774 \uD544\uC694\uD55C \uC77C\uC744 \uC5EC\uAE30\uC11C \uD558\uC138\uC694."
      ],
      afternoon: [
        "\uC624\uD6C4\uC5D4 \uC624\uC804\uC5D0 \uBCF8 \uAC78 \uC815\uB9AC\uD558\uB294 \uC2DC\uAC04\uC774\uC5D0\uC694. \uC0C8\uB85C \uBC8C\uC774\uBA74 \uC800\uB141\uC774 \uC0B0\uB9CC\uD574\uC838\uC694.",
        "\uC624\uD6C4\uC5D4 \uD63C\uC790 \uBD99\uC7A1\uACE0 \uC788\uB358 \uAC78 \uB0B4\uB824\uB193\uC73C\uC138\uC694. \uAE38\uAC8C \uB04C\uBA74 \uC800\uB141\uAE4C\uC9C0 \uB0A8\uC544\uC694."
      ],
      night: [
        "\uBC24\uC5D4 \uC695\uC2EC\uB0B4\uC9C0 \uB9D0\uACE0 \uB9C8\uBB34\uB9AC\uB9CC \uD558\uC138\uC694. \uB0B4\uC77C \uD560 \uC77C \uD55C \uC904 \uC801\uACE0 \uB044\uBA74 \uB3FC\uC694.",
        "\uBC24\uC5D0 \uD558\uB098 \uB354 \uD558\uB824\uB2E4 \uD558\uB8E8\uAC00 \uAE38\uC5B4\uC838\uC694. \uC624\uB298\uC740 \uC5EC\uAE30\uC11C \uC811\uC73C\uC138\uC694."
      ]
    },
    out: {
      morning: [
        "\uC624\uC804\uC5D0 \uC81C\uC77C \uBB34\uAC70\uC6B4 \uAC83 \uD558\uB098\uB97C \uD558\uC138\uC694. \uC774\uAC78 \uB05D\uB0B4\uBA74 \uD558\uB8E8\uAC00 \uBC18\uC740 \uB05D\uB098\uC694.",
        "\uC624\uC804\uC5D4 \uD63C\uC790 \uD558\uB294 \uC77C\uBD80\uD130 \uD558\uC138\uC694. \uC0AC\uB78C\uC744 \uB9CC\uB098\uBA74 \uD798\uC774 \uBA3C\uC800 \uB098\uAC00\uC694."
      ],
      afternoon: [
        "\uC624\uD6C4\uC5D4 \uC124\uBA85\uD560 \uC77C\uC774 \uBAB0\uB824\uC694. \uB9D0\uB85C \uB2E4 \uD558\uC9C0 \uB9D0\uACE0 \uD55C \uC7A5\uC73C\uB85C \uBCF4\uC5EC\uC8FC\uC138\uC694.",
        "\uC624\uD6C4\uC5D4 \uC9DC\uC99D\uC774 \uC62C\uB77C\uC624\uAE30 \uC26C\uC6CC\uC694. \uB2F5\uC7A5\uC740 \uD55C \uBC15\uC790 \uB450\uACE0 \uD558\uC138\uC694."
      ],
      night: [
        "\uBC24\uC5D4 \uD145 \uBE44\uC5B4\uC694. \uC57D\uC18D\uC774 \uC788\uC73C\uBA74 \uC77C\uCC0D \uBE60\uC9C0\uACE0, \uC5C6\uC73C\uBA74 \uC9D1\uC5D0 \uC788\uB294 \uAC8C \uB098\uC544\uC694.",
        "\uBC24\uC5D0 \uB0A8\uC744 \uCC59\uAE30\uBA74 \uB098\uB9CC \uC190\uD574\uC608\uC694. \uC624\uB298\uC740 \uB0B4 \uAC83\uBD80\uD130 \uCC59\uAE30\uC138\uC694."
      ]
    },
    same: {
      morning: [
        "\uC624\uC804\uC740 \uD3C9\uC18C\uB300\uB85C \uD558\uC138\uC694. \uC21C\uC11C\uB97C \uBC14\uAFB8\uBA74 \uC190\uC774 \uB180\uC544\uC694.",
        "\uC624\uC804\uC5D0 \uD574\uC57C \uD560 \uAC83 \uD558\uB098\uB9CC \uC815\uD574\uB450\uBA74 \uB098\uBA38\uC9C0\uB294 \uB530\uB77C\uC640\uC694."
      ],
      afternoon: [
        "\uC624\uD6C4\uB294 \uD655\uC778\uD558\uB294 \uC2DC\uAC04\uC774\uC5D0\uC694. \uC0C8\uB85C \uC2DC\uC791\uD558\uAE30\uC5D4 \uB2A6\uC5B4\uC694.",
        "\uC624\uD6C4\uC5D0 \uC2E4\uC218 \uD558\uB098\uB9CC \uB9C9\uC73C\uBA74 \uC624\uB298\uC740 \uC774\uB4DD\uC774\uC5D0\uC694."
      ],
      night: [
        "\uBC24\uC5D4 \uAC00\uBCCD\uAC8C \uBCF4\uB0B4\uC138\uC694. \uD070 \uC598\uAE30\uB294 \uB0B4\uC77C\uB85C \uBBF8\uB8E8\uC138\uC694.",
        "\uBC24\uC5D0 \uC815\uB9AC \uD558\uB098\uB9CC \uD558\uACE0 \uC77C\uCC0D \uB044\uC138\uC694."
      ]
    },
    press: {
      morning: [
        "\uC624\uC804\uC5D4 \uB9D0\uC218\uB97C \uC904\uC774\uC138\uC694. \uC544\uC9C1 \uC544\uBB34 \uC77C\uB3C4 \uC548 \uD130\uC84C\uC744 \uB54C \uC870\uC6A9\uD55C \uAC8C \uB098\uC544\uC694.",
        "\uC624\uC804\uC5D0 \uC608\uBBFC\uD55C \uC598\uAE30\uB294 \uAEBC\uB0B4\uC9C0 \uB9C8\uC138\uC694."
      ],
      afternoon: [
        "\uC624\uD6C4\uC5D4 \uAC10\uC815\uC774 \uC62C\uB77C\uC640\uC694. \uD68C\uC758\uC5D0\uC11C \uC989\uC11D \uBC18\uBC15\uC740 \uC0BC\uAC00\uC138\uC694.",
        "\uC624\uD6C4\uC5D4 \uACB0\uB860\uBD80\uD130 \uB9D0\uD558\uC9C0 \uB9D0\uACE0 \uD55C \uBC88 \uBB3C\uC5B4\uBCF4\uC138\uC694."
      ],
      night: [
        "\uBC24\uC5D4 \uC0AC\uB78C \uB9CE\uC740 \uC790\uB9AC\uB97C \uD53C\uD558\uC138\uC694. \uB9D0 \uD55C\uB9C8\uB514\uAC00 \uB2E4\uC74C \uB0A0\uAE4C\uC9C0 \uAC00\uC694.",
        "\uBC24\uC5D0 \uC220\uC790\uB9AC\uB97C \uC7A1\uC73C\uBA74 \uB9D0\uC774 \uC138\uAC8C \uB098\uAC00\uC694. \uC624\uB298\uC740 \uD55C \uC794\uC73C\uB85C \uB05D\uB0B4\uC138\uC694."
      ]
    },
    push: {
      morning: [
        "\uC624\uC804\uC5D0 \uBC29\uD5A5\uBD80\uD130 \uC815\uD558\uC138\uC694. \uBB58 \uBC00\uC9C0 \uC815\uD558\uBA74 \uC624\uD6C4\uAC00 \uD3B8\uD574\uC838\uC694.",
        "\uC624\uC804\uC5D4 \uBBF8\uB904\uB454 \uC77C \uD558\uB098\uB97C \uAEBC\uB0B4\uB193\uC73C\uC138\uC694. \uC800\uB141\uC5D4 \uC190\uC774 \uC548 \uAC00\uC694."
      ],
      afternoon: [
        "\uC624\uD6C4\uC5D4 \uBC00\uC5B4\uBD99\uC774\uB294 \uC2DC\uAC04\uC774\uC5D0\uC694. \uD558\uB098\uB9CC \uACE8\uB77C \uB05D\uAE4C\uC9C0 \uD558\uC138\uC694.",
        "\uC624\uD6C4\uC5D0 \uC870\uAC74 \uC598\uAE30\uAC00 \uB098\uC624\uBA74 \uADF8 \uC790\uB9AC\uC5D0\uC11C \uC815\uB9AC\uD558\uC138\uC694."
      ],
      night: [
        "\uBC24\uC5D4 \uB2E4\uC74C \uB0A0 \uC21C\uC11C\uB9CC \uC815\uD558\uACE0 \uB044\uC138\uC694.",
        "\uBC24\uC5D0 \uD558\uB098 \uB354 \uBD99\uC7A1\uC73C\uBA74 \uB0B4\uC77C\uC774 \uBC00\uB824\uC694. \uC624\uB298\uC740 \uC811\uC73C\uC138\uC694."
      ]
    }
  };
  var GOLDEN_HOURS = {
    \uBAA9: [7, 9],
    \uD654: [10, 12],
    \uD1A0: [13, 15],
    \uAE08: [16, 18],
    \uC218: [20, 22]
  };
  var GOLDEN_NOTE = {
    in: [
      "\uADF8 \uC2DC\uAC04\uC5D0 \uC0DD\uAC01\uC774 \uC81C\uC77C \uC798 \uBD99\uC5B4\uC694. \uBBF8\uB904\uB454 \uC815\uB9AC \uD558\uB098\uB97C \uC5EC\uAE30\uC11C \uB05D\uB0B4\uC138\uC694.",
      "\uADF8 \uC2DC\uAC04\uC5D0 \uC81C\uC77C \uBB34\uAC70\uC6B4 \uAC83 \uD558\uB098\uB97C \uD558\uC138\uC694. \uC9D1\uC911\uC774 \uC81C\uC77C \uC798 \uBD99\uC5B4\uC694."
    ],
    out: [
      "\uADF8 \uC2DC\uAC04\uC5D4 \uD63C\uC790 \uD558\uB294 \uC77C\uC744 \uD558\uC138\uC694. \uC0AC\uB78C\uC744 \uB9CC\uB098\uBA74 \uD798\uC774 \uC0C8\uC5B4 \uB098\uAC00\uC694.",
      "\uADF8 \uC2DC\uAC04\uC5D0 \uD558\uB098\uB9CC \uB05D\uB0B4\uC138\uC694. \uC695\uC2EC\uB0B4\uBA74 \uB2E4\uC74C\uC774 \uC548 \uBD99\uC5B4\uC694."
    ],
    same: [
      "\uADF8 \uC2DC\uAC04\uC5D0 \uD558\uB358 \uC77C\uC744 \uB9C8\uBB34\uB9AC\uD558\uC138\uC694. \uC0C8\uB85C \uC2DC\uC791\uD558\uBA74 \uB298\uC5B4\uC838\uC694.",
      "\uADF8 \uC2DC\uAC04\uC5D0 \uD655\uC778 \uD558\uB098\uB97C \uD558\uC138\uC694. \uC2E4\uC218 \uB9C9\uAE30\uC5D4 \uC774\uB54C\uAC00 \uC81C\uC77C \uC88B\uC544\uC694."
    ],
    press: [
      "\uADF8 \uC2DC\uAC04\uC5D4 \uACB0\uC815\uD558\uC9C0 \uB9D0\uACE0 \uC815\uB9AC\uB9CC \uD558\uC138\uC694.",
      "\uADF8 \uC2DC\uAC04\uC5D0 \uB2F5\uC7A5\uC744 \uD55C \uBC88 \uD558\uC138\uC694. \uADF8 \uC804\uC5D4 \uBCF4\uB0B4\uC9C0 \uB9C8\uC138\uC694."
    ],
    push: [
      "\uADF8 \uC2DC\uAC04\uC5D0 \uBC00\uC5B4\uC57C \uD560 \uD558\uB098\uB97C \uBD99\uC7A1\uC73C\uC138\uC694.",
      "\uADF8 \uC2DC\uAC04\uC5D0 \uC870\uAC74\uACFC \uC77C\uC815\uC744 \uC815\uB9AC\uD558\uC138\uC694. \uB9D0\uB85C\uB9CC \uB118\uAE30\uBA74 \uC0C8\uAE30 \uC26C\uC6CC\uC694."
    ]
  };
  var TOMORROW = {
    in: [
      "\uB0B4\uC77C\uC740 \uBA38\uB9AC\uAC00 \uB354 \uB9D1\uC544\uC694. \uC624\uB298 \uBBF8\uB8EC \uC815\uB9AC \uD558\uB098\uB294 \uB0B4\uC77C \uB05D\uB0B4\uBA74 \uC88B\uC544\uC694.",
      "\uB0B4\uC77C\uC740 \uC6B4\uC774 \uB0B4 \uCABD\uC774\uC5D0\uC694. \uC624\uB298 \uBC8C\uC778 \uAC78 \uB0B4\uC77C \uB9C8\uBB34\uB9AC\uD558\uBA74 \uC88B\uC544\uC694."
    ],
    out: [
      "\uB0B4\uC77C\uC740 \uB0B4 \uD798\uC774 \uB354 \uB098\uAC00\uC694. \uC57D\uC18D\uC740 \uD558\uB098\uB9CC \uC7A1\uC73C\uC138\uC694.",
      "\uB0B4\uC77C\uC740 \uC124\uBA85\uD560 \uC77C\uC774 \uB298\uC5B4\uC694. \uC624\uB298 \uC815\uB9AC\uD574\uB450\uBA74 \uB0B4\uC77C\uC774 \uD3B8\uD574\uC694."
    ],
    same: [
      "\uB0B4\uC77C\uC740 \uC624\uB298\uACFC \uBE44\uC2B7\uD574\uC694. \uC624\uB298 \uB9C8\uBB34\uB9AC\uD574\uB450\uBA74 \uB0B4\uC77C\uC740 \uADF8\uB0E5 \uC9C0\uB098\uAC00\uC694.",
      "\uB0B4\uC77C\uC740 \uBB34\uB09C\uD574\uC694. \uC624\uB298 \uC548 \uB05D\uB0B8 \uAC83 \uD558\uB098\uB9CC \uB0B4\uC77C\uB85C \uB118\uAE30\uC138\uC694."
    ],
    press: [
      "\uB0B4\uC77C\uC740 \uB354 \uB20C\uB824\uC694. \uC911\uC694\uD55C \uACB0\uC815\uC740 \uC624\uB298\uBCF4\uB2E4 \uBAA8\uB808\uAC00 \uB098\uC544\uC694.",
      "\uB0B4\uC77C\uC740 \uC608\uBBFC\uD574\uC9C0\uAE30 \uC26C\uC6CC\uC694. \uC624\uB298 \uB9D0\uD574\uB458 \uAC74 \uC624\uB298 \uB9D0\uD558\uC138\uC694."
    ],
    push: [
      "\uB0B4\uC77C\uC740 \uB0B4\uAC00 \uBC00\uC5B4\uC57C \uD574\uC694. \uC624\uB298 \uBC29\uD5A5 \uD558\uB098\uB97C \uC815\uD574\uB450\uC138\uC694.",
      "\uB0B4\uC77C\uC740 \uC815\uB9AC\uD558\uB294 \uB0A0\uC774\uC5D0\uC694. \uC624\uB298 \uBBF8\uB8EC \uAC83 \uD558\uB098\uB97C \uB0B4\uC77C\uB85C \uB118\uAE30\uC138\uC694."
    ]
  };
  var WORK_TAIL = {
    in: [
      "\uC77C\uC740 \uC624\uC804\uC5D0 \uBAB0\uC544\uC11C \uD558\uC138\uC694. \uC624\uD6C4\uC5D4 \uD655\uC778\uB9CC \uD574\uB3C4 \uB3FC\uC694.",
      "\uD558\uB098\uB9CC \uACE8\uB77C\uB3C4 \uC798 \uD480\uB824\uC694. \uB300\uC2E0 \uC911\uAC04\uC5D0 \uD55C \uBC88 \uC810\uAC80\uD558\uC138\uC694."
    ],
    out: [
      "\uC77C\uC774 \uBAB0\uB824\uC694. \uC81C\uC77C \uBB34\uAC70\uC6B4 \uD558\uB098\uB9CC \uB05D\uB0B4\uACE0 \uB098\uBA38\uC9C0\uB294 \uB0B4\uC77C\uB85C \uB118\uAE30\uC138\uC694.",
      "\uC124\uBA85\uD560 \uC77C\uC774 \uB9CE\uC544\uC838\uC694. \uD55C \uC7A5\uC73C\uB85C \uC815\uB9AC\uD574\uC11C \uBCF4\uC5EC\uC8FC\uC138\uC694."
    ],
    same: [
      "\uD3C9\uC18C \uC18D\uB3C4\uB300\uB85C \uD558\uC138\uC694. \uC0C8\uB85C \uBC8C\uC774\uC9C0 \uB9D0\uACE0 \uB9C8\uBB34\uB9AC\uD558\uC138\uC694.",
      "\uB208\uC5D0 \uB744\uB294 \uC131\uACFC\uBCF4\uB2E4 \uC2E4\uC218 \uC5C6\uC774 \uAC00\uB294 \uAC8C \uC774\uB4DD\uC774\uC5D0\uC694."
    ],
    press: [
      "\uD68C\uC758\uC5D0\uC11C \uC989\uC11D \uBC18\uBC15\uC740 \uC0BC\uAC00\uC138\uC694. \uB2F5\uC7A5\uC740 \uD55C \uBC15\uC790 \uB450\uACE0 \uD558\uC138\uC694.",
      "\uC911\uC694\uD55C \uACB0\uC815\uACFC \uACC4\uC57D\uC740 \uB0B4\uC77C\uB85C. \uAE09\uD55C \uBD88 \uD558\uB098\uB9CC \uB044\uC138\uC694."
    ],
    push: [
      "\uCC98\uB9AC\uD560 \uC77C \uD558\uB098\uB9CC \uACE0\uB974\uC138\uC694. \uC5EC\uB7EC \uAC1C\uB294 \uB2E4 \uBC18\uCBE4\uC5D0\uC11C \uBA48\uCDB0\uC694.",
      "\uB0B4\uAC00 \uBC29\uD5A5\uC744 \uC7A1\uC544\uC57C \uD480\uB824\uC694. \uC560\uB9E4\uD55C \uC77C \uD558\uB098\uB97C \uC9C0\uAE08 \uC815\uB9AC\uD558\uC138\uC694."
    ]
  };
  var WALLET = {
    in: [
      "\uB098\uAC00\uB294 \uB3C8\uBCF4\uB2E4 \uB4E4\uC5B4\uC624\uB294 \uB3C8\uC774 \uBA3C\uC800 \uBCF4\uC774\uB294 \uB0A0\uC774\uC5D0\uC694. \uC815\uC0B0\uACFC \uD658\uAE09\uC744 \uD655\uC778\uD558\uC138\uC694.",
      "\uC791\uC740 \uC9C0\uCD9C\uC774 \uC313\uC774\uAE30 \uC26C\uC6CC\uC694. \uC624\uB298 \uC4F4 \uB3C8\uC740 \uD55C \uBC88 \uC801\uC5B4\uBCF4\uC138\uC694."
    ],
    out: [
      "\uC4F0\uB294 \uB3C8\uC774 \uB298\uC5B4\uC694. \uCE74\uB4DC \uD55C\uB3C4\uBD80\uD130 \uC815\uD574\uB193\uACE0 \uC2DC\uC791\uD558\uC138\uC694.",
      "\uB0A8 \uCC59\uAE30\uB2E4 \uC9C0\uCD9C\uC774 \uC0C8\uAE30 \uC26C\uC6CC\uC694. \uC624\uB298\uC740 \uD55C \uBC88\uB9CC \uC0AC\uC8FC\uC138\uC694."
    ],
    same: [
      "\uB4E4\uC5B4\uC628 \uB9CC\uD07C \uB098\uAC00\uC694. \uACE0\uC815 \uC9C0\uCD9C \uD55C \uC904\uB9CC \uC810\uAC80\uD558\uC138\uC694.",
      "\uD070 \uACB0\uC815\uBCF4\uB2E4 \uC0DD\uD65C\uBE44 \uC815\uB9AC\uC608\uC694. \uAD6C\uB3C5 \uD558\uB098\uB9CC \uC815\uB9AC\uD574\uB3C4 \uB0A8\uC544\uC694."
    ],
    press: [
      "\uD070 \uC9C0\uCD9C\uC740 \uD558\uB8E8 \uBBF8\uB8E8\uC138\uC694. \uD765\uBD84\uD574\uC11C \uACB0\uC81C\uD558\uB294 \uAC74 \uC624\uB298 \uD53C\uD558\uC138\uC694.",
      "\uC0C8\uB294 \uB3C8\uC774 \uB208\uC5D0 \uB744\uC5B4\uC694. \uACB0\uC81C \uB0B4\uC5ED\uC744 \uD55C \uBC88 \uD6D1\uC5B4\uBCF4\uC138\uC694."
    ],
    push: [
      "\uC870\uAC74\uC740 \uAF2D \uAE00\uB85C \uB0A8\uAE30\uC138\uC694. \uB9D0\uB85C \uB118\uAE30\uBA74 \uC624\uB298 \uD55C \uAC74\uC740 \uC0C8\uC694.",
      "\uBBF8\uB904\uB454 \uC774\uCCB4\uC640 \uC815\uC0B0 \uD558\uB098\uB294 \uC624\uB298 \uCC98\uB9AC\uD558\uC138\uC694. \uBBF8\uB8E8\uBA74 \uC78A\uC5B4\uBC84\uB824\uC694."
    ]
  };
  var FOCUS_METHOD = {
    in: [
      "\uC870\uC6A9\uD55C \uC790\uB9AC\uAC00 \uC798 \uB9DE\uC544\uC694. \uBB38 \uB2EB\uACE0 \uD55C \uAC00\uC9C0\uC5D0\uB9CC \uC9D1\uC911\uD574 \uBCF4\uC138\uC694.",
      "\uCC3D\uAC00\uC758 \uBC1D\uC740 \uC790\uB9AC\uB97C \uACE0\uB974\uC138\uC694. \uB2F5\uB2F5\uD55C \uC790\uB9AC\uC5D0\uC11C\uB294 \uC0DD\uAC01\uC774 \uC548 \uBD99\uC5B4\uC694."
    ],
    out: [
      "\uC0AC\uB78C \uB9CE\uC740 \uC790\uB9AC\uB294 \uD53C\uD558\uC138\uC694. \uBB38 \uB2EB\uACE0 \uD55C \uAC1C\uB9CC \uD558\uC138\uC694.",
      "\uC870\uC6A9\uD55C \uAD6C\uC11D\uC5D0\uC11C \uC54C\uB9BC\uC744 \uB044\uC138\uC694. \uB204\uAC00 \uB9D0 \uAC78\uBA74 \uC9D1\uC911\uC774 \uB04A\uACA8\uC694."
    ],
    same: [
      "\uD3C9\uC18C \uC790\uB9AC \uADF8\uB300\uB85C \uD558\uC138\uC694. \uBC14\uAFB8\uBA74 \uC624\uD788\uB824 \uC190\uC774 \uB180\uC544\uC694.",
      "\uCC45\uC0C1\uB9CC \uD55C \uBC88 \uC815\uB9AC\uD558\uACE0 \uADF8\uB300\uB85C \uC4F0\uC138\uC694. \uC0C8 \uC790\uB9AC\uB294 \uC624\uB298 \uC548 \uB9DE\uC544\uC694."
    ],
    press: [
      "\uBAA8\uB2C8\uD130 \uBC1D\uAE30\uB97C \uB0AE\uCD94\uACE0 \uC54C\uB9BC\uC744 \uB044\uC138\uC694. \uD55C \uAC1C\uB9CC \uB0A8\uAE30\uBA74 \uB3FC\uC694.",
      "\uC0AC\uB78C \uC5C6\uB294 \uC790\uB9AC\uB97C \uACE0\uB974\uC138\uC694. \uB204\uAC00 \uC606\uC5D0 \uC549\uC73C\uBA74 \uD558\uB8E8\uAC00 \uB0A0\uC544\uAC00\uC694."
    ],
    push: [
      "\uD560 \uC77C \uD558\uB098\uB9CC \uD654\uBA74\uC5D0 \uB744\uC6B0\uC138\uC694. \uB098\uBA38\uC9C0\uB294 \uB2EB\uC544\uB450\uC138\uC694.",
      "\uC815\uB9AC\uB41C \uCC45\uC0C1\uC744 \uC4F0\uC138\uC694. \uBB50\uAC00 \uB0A8\uC558\uB294\uC9C0 \uB208\uC5D0 \uBCF4\uC774\uB294 \uC790\uB9AC\uAC00 \uC88B\uC544\uC694."
    ]
  };
  var DISTRACT = {
    in: [
      "\uC5F0\uB77D\uC774 \uC624\uBA74 \uBC14\uB85C \uB2F5\uD558\uACE0 \uB3CC\uC544\uC624\uC138\uC694. \uBBF8\uB8E8\uBA74 \uBA38\uB9AC\uC5D0 \uB0A8\uC544\uC694.",
      "\uB204\uAC00 \uBB3C\uC5B4\uBCF4\uB294 \uAC83\uC5D0 \uB2F5\uD558\uB2E4\uAC00 \uB0B4 \uC77C\uC774 \uBC00\uB824\uC694. \uACBD\uACC4\uB97C \uB450\uC138\uC694."
    ],
    out: [
      "\uC606\uC5D0\uC11C \uBD80\uD0C1\uD558\uBA74 \uB2E4 \uBC1B\uC544\uC918\uC694. \uC624\uB298\uC740 \uD558\uB098\uB294 \uC548 \uB41C\uB2E4\uACE0 \uB9D0\uD558\uC138\uC694.",
      "\uC0AC\uB78C \uCC59\uAE30\uB2E4 \uC2DC\uAC04\uC774 \uAC00\uC694. \uB204\uAC00 \uB9D0 \uAC78\uBA74 5\uBD84\uB9CC \uD558\uACE0 \uB3CC\uC544\uC624\uC138\uC694."
    ],
    same: [
      "\uBCC4\uC77C \uC5C6\uC774 \uD758\uB7EC\uAC00\uC694. \uB300\uC2E0 \uD655\uC778 \uC548 \uD558\uACE0 \uB118\uAE30\uBA74 \uC2E4\uC218\uAC00 \uB0A8\uC544\uC694.",
      "\uC9D1\uC911\uC740 \uB418\uB294\uB370 \uC18D\uB3C4\uAC00 \uC548 \uBD99\uC5B4\uC694. \uD55C \uAC1C\uB9CC \uC815\uD574\uB450\uC138\uC694."
    ],
    press: [
      "\uC54C\uB9BC \uD558\uB098\uC5D0 \uD558\uB8E8\uAC00 \uD754\uB4E4\uB824\uC694. \uC624\uC804\uC5D4 \uC54C\uB9BC\uC744 \uB044\uC138\uC694.",
      "\uC0AC\uC18C\uD55C \uB9D0\uC5D0 \uAC78\uB824\uC11C \uC77C\uC774 \uC548 \uC7A1\uD600\uC694. \uBA54\uBAA8\uD574\uB450\uACE0 \uB118\uAE30\uC138\uC694."
    ],
    push: [
      "\uC5EC\uB7EC \uAC1C\uB97C \uB3D9\uC2DC\uC5D0 \uC7A1\uC73C\uBA74 \uB2E4 \uBA48\uCDB0\uC694. \uD558\uB098 \uB05D\uB0B4\uACE0 \uB2E4\uC74C\uC73C\uB85C \uAC00\uC138\uC694.",
      "\uC870\uAC74\uC774 \uC548 \uC815\uD574\uC9C4 \uC77C\uC5D0 \uC2DC\uAC04\uC774 \uAC00\uC694. \uC815\uD558\uACE0 \uC2DC\uC791\uD558\uC138\uC694."
    ]
  };
  var GOD_MASK = {
    \uBE44\uAC81: "\uB0B4 \uC8FC\uC7A5\uC744 \uBA3C\uC800 \uC138\uC6B0\uB294 \uC5BC\uAD74",
    \uC2DD\uC0C1: "\uB9D0\uACFC \uD589\uB3D9\uC73C\uB85C \uD480\uC5B4\uB0B4\uB294 \uC5BC\uAD74",
    \uC7AC\uC131: "\uC2E4\uC18D\uACFC \uACB0\uACFC\uB97C \uCC59\uAE30\uB294 \uC5BC\uAD74",
    \uAD00\uC131: "\uBC18\uB4EF\uD558\uAC8C \uB9DE\uCD94\uACE0 \uC120\uC744 \uC9C0\uD0A4\uB294 \uC5BC\uAD74",
    \uC778\uC131: "\uC870\uC6A9\uD788 \uBC1B\uC544\uC8FC\uACE0 \uC815\uB9AC\uD558\uB294 \uC5BC\uAD74"
  };
  var GOD_HIDDEN = {
    \uBE44\uAC81: "\uB0B4 \uBAAB\uC774 \uC5BC\uB9C8\uC778\uC9C0 \uC18D\uC73C\uB85C \uC138\uACE0 \uC788\uB294 \uCABD",
    \uC2DD\uC0C1: "\uD558\uACE0 \uC2F6\uC740 \uB9D0\uC744 \uC18D\uC5D0\uC11C \uC21C\uC11C \uB9E4\uAE30\uACE0 \uC788\uB294 \uCABD",
    \uC7AC\uC131: "\uC774\uAC8C \uB0A8\uB294 \uC7A5\uC0AC\uC778\uC9C0 \uC18D\uC73C\uB85C \uACC4\uC0B0\uD558\uB294 \uCABD",
    \uAD00\uC131: "\uAE30\uC900\uC5D0 \uB9DE\uB294\uC9C0 \uC18D\uC73C\uB85C \uCC44\uC810\uD558\uB294 \uCABD",
    \uC778\uC131: "\uC65C \uADF8\uB7F0\uC9C0 \uC18D\uC73C\uB85C \uC774\uD574\uD558\uB824\uACE0 \uBD99\uC7A1\uACE0 \uC788\uB294 \uCABD"
  };
  var TALK_GOD = {
    \uBE44\uAC81: "\uB0B4 \uC598\uAE30\uBD80\uD130 \uAEBC\uB0B4\uBA74 \uC624\uB298\uC740 \uC798 \uBD99\uC5B4\uC694.",
    \uC2DD\uC0C1: "\uC7AC\uBC0C\uB294 \uC598\uAE30 \uD558\uB098 \uB358\uC9C0\uBA74 \uB300\uD654\uAC00 \uC5F4\uB824\uC694.",
    \uC7AC\uC131: "\uC5BB\uB294 \uAC8C \uBB54\uC9C0 \uD55C \uC904\uB85C \uB9D0\uD574\uC8FC\uBA74 \uC0C1\uB300\uAC00 \uBE68\uB9AC \uC6C0\uC9C1\uC5EC\uC694.",
    \uAD00\uC131: "\uC21C\uC11C\uB300\uB85C \uB9D0\uD558\uBA74 \uC624\uB298\uC740 \uC9C0\uC801 \uC5C6\uC774 \uB118\uC5B4\uAC00\uC694.",
    \uC778\uC131: "\uACB0\uB860\uBCF4\uB2E4 \uBC30\uACBD\uBD80\uD130 \uB4E4\uB824\uC8FC\uBA74 \uC624\uB798 \uB4E4\uC5B4\uC918\uC694."
  };
  var DISTRACT_GOD = {
    \uBE44\uAC81: "\uB0B4 \uC77C\uC774 \uC544\uB2CC \uAC83\uB3C4 \uB0B4 \uC77C\uCC98\uB7FC \uB5A0\uC548\uAE30 \uC26C\uC6CC\uC694. \uC624\uB298\uC740 \uD558\uB098\uB294 \uC548 \uB41C\uB2E4\uACE0 \uB9D0\uD558\uC138\uC694.",
    \uC2DD\uC0C1: "\uB9D0\uD558\uB2E4\uAC00 \uC2DC\uAC04\uC774 \uB2E4 \uAC00\uC694. \uC624\uB298\uC740 5\uBD84\uB9CC \uC598\uAE30\uD558\uACE0 \uB3CC\uC544\uC624\uC138\uC694.",
    \uC7AC\uC131: "\uC5BB\uB294 \uAC8C \uC801\uC740 \uC77C\uC5D0 \uC190\uC774 \uAC00\uC694. \uC624\uB298\uC740 \uD558\uB098\uB9CC \uB0A8\uAE30\uACE0 \uC811\uC73C\uC138\uC694.",
    \uAD00\uC131: "\uD655\uC778\uC744 \uACC4\uC18D \uD558\uB2E4 \uC2DC\uC791\uC744 \uBABB \uD574\uC694. \uC624\uB298\uC740 80%\uC5D0\uC11C \uC77C\uB2E8 \uB0B4\uB193\uC73C\uC138\uC694.",
    \uC778\uC131: "\uC790\uB8CC\uB97C \uB354 \uCC3E\uB2E4\uAC00 \uC2DC\uC791\uC774 \uBC00\uB824\uC694. \uC624\uB298\uC740 \uD55C \uAC1C\uB9CC \uBCF4\uACE0 \uC190\uC73C\uB85C \uC62E\uAE30\uC138\uC694."
  };
  var GAP_INNER = {
    \uBAA9: "\uC0C8\uB85C \uBC8C\uC774\uACE0 \uBED7\uB294 \uCABD",
    \uD654: "\uB4DC\uB7EC\uB0B4\uACE0 \uB370\uC6B0\uB294 \uCABD",
    \uD1A0: "\uBC84\uD2F0\uACE0 \uC911\uC2EC \uC7A1\uB294 \uCABD",
    \uAE08: "\uC815\uB9AC\uD558\uACE0 \uB04A\uB294 \uCABD",
    \uC218: "\uC77D\uACE0 \uC2A4\uBA70\uB4DC\uB294 \uCABD"
  };
  var GAP_REL = {
    in: [
      "\uADF8\uB798\uC11C \uC624\uB298 \uAD1C\uCC2E\uB2E4\uACE0 \uD558\uBA74\uC11C \uC18D\uC73C\uB85C \uACC4\uC0B0\uC774 \uAE38\uC5B4\uC838\uC694. \uD55C \uBC88\uC740 \uC9C4\uC9DC \uB9C8\uC74C\uC744 \uB9D0\uD574\uBCF4\uC138\uC694.",
      "\uC624\uB298\uC740 \uC6C3\uC73C\uBA74\uC11C \uB118\uAE30\uB294\uB370 \uC18D\uC5D0\uC120 \uC774\uBBF8 \uC815\uB9AC\uAC00 \uB05D\uB098 \uC788\uC5B4\uC694. \uADF8 \uACB0\uB860\uC744 \uB2A6\uAC8C \uB9D0\uD558\uC9C0 \uB9C8\uC138\uC694."
    ],
    out: [
      "\uC624\uB298\uC740 \uB2E4 \uBC1B\uC544\uC8FC\uB294 \uC5BC\uAD74\uC778\uB370 \uC18D\uC5D0\uC120 \uC65C \uB098\uB9CC\uC774\uB77C\uB294 \uB9D0\uC774 \uC313\uC5EC\uC694. \uD55C \uBC88\uC740 \uC120\uC744 \uB9D0\uD558\uC138\uC694.",
      "\uBC16\uC5D0\uC120 \uCFE8\uD55C\uB370 \uC18D\uC5D0\uC120 \uAE30\uB300\uD558\uACE0 \uC788\uC5B4\uC694. \uAE30\uB300\uB294 \uB9D0\uB85C \uD574\uC57C \uC804\uB2EC\uB3FC\uC694."
    ],
    same: [
      "\uC624\uB298\uC740 \uAC89\uACFC \uC18D\uC774 \uBE44\uC2B7\uD574\uC694. \uD45C\uC815\uC774 \uC5C6\uB2E4\uACE0 \uC18D\uB3C4 \uC5C6\uB294 \uAC74 \uC544\uB2C8\uB2C8 \uD55C \uBC88 \uB9D0\uD574\uC8FC\uC138\uC694.",
      "\uC624\uB298\uC740 \uD2F0\uAC00 \uC548 \uB098\uC11C \uC624\uD574\uBC1B\uAE30 \uC26C\uC6CC\uC694. \uC9E7\uAC8C\uB77C\uB3C4 \uB9D0\uD574\uB450\uC138\uC694."
    ],
    press: [
      "\uC624\uB298\uC740 \uAC89\uC73C\uB860 \uC870\uC6A9\uD55C\uB370 \uC18D\uC5D0\uC120 \uC774\uBBF8 \uD654\uAC00 \uC313\uC600\uC5B4\uC694. \uB9D0\uB85C \uC548 \uD558\uBA74 \uB2E4\uC74C \uB0A0 \uD130\uC838\uC694.",
      "\uAC89\uC740 \uAD1C\uCC2E\uC740\uB370 \uC18D\uC740 \uC608\uBBFC\uD574\uC694. \uC624\uB298 \uB9D0 \uD55C\uB9C8\uB514\uB97C \uC544\uB07C\uBA74 \uC190\uD574\uC608\uC694."
    ],
    push: [
      "\uC624\uB298\uC740 \uAC89\uC73C\uB860 \uB2E8\uB2E8\uD55C\uB370 \uC18D\uC5D0\uC120 \uAE34\uC7A5\uD558\uACE0 \uC788\uC5B4\uC694. \uB2E4 \uC548\uB2E4\uACE0 \uB9D0\uD558\uC9C0 \uB9C8\uC138\uC694.",
      "\uBC16\uC5D0\uC120 \uBC00\uC5B4\uBD99\uC774\uB294\uB370 \uC18D\uC740 \uC870\uC2EC\uC2A4\uB7EC\uC6CC\uC694. \uD55C \uBC88 \uBB3C\uC5B4\uBCF4\uBA74 \uD480\uB824\uC694."
    ]
  };
  var TALK_TONE = {
    in: [
      "\uC9E7\uAC8C \uB358\uC9C0\uACE0 \uBB3C\uC74C\uD45C \uD558\uB098 \uBD99\uC774\uC138\uC694. \uC624\uB298\uC740 \uADF8\uAC8C \uC798 \uBA39\uD600\uC694.",
      "\uB9D0\uD558\uAE30 \uC804\uC5D0 \uD55C \uBC88 \uC815\uB9AC\uD558\uACE0 \uAEBC\uB0B4\uC138\uC694. \uC624\uB298\uC740 \uADF8 \uD3B8\uC774 \uD3B8\uD558\uAC8C \uD480\uB824\uC694."
    ],
    out: [
      "\uACB0\uB860\uBD80\uD130 \uC9E7\uAC8C \uB9D0\uD558\uC138\uC694. \uC124\uBA85\uC774 \uAE38\uBA74 \uC624\uB298\uC740 \uC548 \uC77D\uD600\uC694.",
      "\uACE0\uB9D9\uB2E4\uB294 \uB9D0 \uD55C \uBC88\uC744 \uD558\uC138\uC694. \uC624\uB298\uC740 \uADF8\uAC8C \uC81C\uC77C \uC138\uAC8C \uB4E4\uC5B4\uAC00\uC694."
    ],
    same: [
      "\uD3C9\uC18C \uB9D0\uD22C \uADF8\uB300\uB85C \uAC00\uC138\uC694. \uAD73\uC774 \uBC14\uAFB8\uBA74 \uC5B4\uC0C9\uD574\uC838\uC694.",
      "\uB9AC\uC561\uC158\uC744 \uD06C\uAC8C \uD558\uC138\uC694. \uC624\uB298\uC740 \uAC00\uBCBC\uC6B4 \uD1A4\uC774 \uC798 \uD1B5\uD574\uC694."
    ],
    press: [
      "\uD55C \uBC88 \uBB3C\uC5B4\uBCF4\uACE0 \uB9D0\uD558\uC138\uC694. \uADF8\uAC70 \uC5B4\uB5BB\uAC8C \uB41C \uAC70\uC57C, \uBD80\uD130 \uAEBC\uB0B4\uC138\uC694.",
      "\uC774\uBAA8\uC9C0 \uD558\uB098\uB97C \uBD99\uC774\uC138\uC694. \uC624\uB298\uC740 \uAE00\uC790\uB9CC \uBCF4\uB0B4\uBA74 \uC138\uAC8C \uC77D\uD600\uC694."
    ],
    push: [
      "\uACB0\uB860\uB9CC \uC9E7\uAC8C \uB9D0\uD558\uC138\uC694. \uC774\uAC74 \uC774\uB807\uAC8C \uD558\uC790\uB85C \uB05D\uB0B4\uBA74 \uB3FC\uC694.",
      "\uBD80\uD0C1\uC740 \uD55C \uBC88\uC5D0 \uD558\uB098\uB9CC \uD558\uC138\uC694. \uB450 \uAC1C\uB294 \uC548 \uB4E4\uC5B4\uAC00\uC694."
    ]
  };
  var ELEMENT_WORD = {
    \uBAA9: "\uB098\uBB34 \uAE30\uC6B4",
    \uD654: "\uBD88 \uAE30\uC6B4",
    \uD1A0: "\uD759 \uAE30\uC6B4",
    \uAE08: "\uC1E0 \uAE30\uC6B4",
    \uC218: "\uBB3C \uAE30\uC6B4"
  };
  var PERSON_LINE = {
    good: [
      "\uC624\uB298 \uCF00\uBBF8\uAC00 \uC81C\uC77C \uC798 \uBD99\uB294 \uC0AC\uB78C\uC774\uC5D0\uC694. \uBA3C\uC800 \uB9D0 \uAC78\uC5B4\uB3C4 \uB3FC\uC694.",
      "\uC624\uB298 \uB300\uD654\uAC00 \uC798 \uD480\uB9AC\uB294 \uCABD\uC774\uC5D0\uC694. \uC9E7\uAC8C \uC5F0\uB77D\uD574\uBCF4\uC138\uC694."
    ],
    caution: [
      "\uC624\uB298\uC740 \uACB0\uB860\uBD80\uD130 \uB9D0\uD558\uC9C0 \uB9C8\uC138\uC694. \uD55C \uBC88 \uBB3C\uC5B4\uBCF4\uACE0 \uB9D0\uD558\uC138\uC694.",
      "\uC624\uB298 \uB9D0\uC774 \uC5C7\uAC08\uB9AC\uAE30 \uC26C\uC6B4 \uCABD\uC774\uC5D0\uC694. \uC57D\uC18D\uC740 \uC2DC\uAC04\uACFC \uC7A5\uC18C\uB97C \uD55C \uBC88 \uB354 \uD655\uC778\uD558\uC138\uC694."
    ]
  };
  var ATTRACT = {
    in: [
      "\uB04C\uB9AC\uB294 \uCABD\uC740 \uB9AC\uC561\uC158 \uD070 \uC0AC\uB78C\uC774\uC5D0\uC694. \uC624\uB298\uC740 \uADF8\uCABD\uC73C\uB85C \uAE30\uBD84\uC774 \uC3E0\uB824\uC694.",
      "\uB9D0 \uC798\uD558\uACE0 \uC6C3\uAE34 \uCABD\uC5D0 \uB208\uC774 \uAC00\uC694. \uC624\uB298\uC740 \uADF8 \uC0AC\uB78C\uC774 \uB2F5\uCC98\uB7FC \uBCF4\uC5EC\uC694."
    ],
    out: [
      "\uB04C\uB9AC\uB294 \uCABD\uC740 \uD798\uB4E4 \uB54C \uC7A1\uC544\uC8FC\uB294 \uC0AC\uB78C\uC774\uC5D0\uC694. \uC624\uB298\uC740 \uADF8\uCABD\uC5D0 \uAE30\uB300\uACE0 \uC2F6\uC5B4\uC694.",
      "\uB9D0 \uB9CE\uC740 \uCABD\uBCF4\uB2E4 \uD3B8\uD55C \uCABD\uC5D0 \uB04C\uB824\uC694. \uC624\uB298\uC740 \uADF8 \uC0AC\uB78C \uC606\uC774 \uB098\uC544\uC694."
    ],
    same: [
      "\uB04C\uB9AC\uB294 \uCABD\uC740 \uCDE8\uD5A5\uC774 \uBE44\uC2B7\uD55C \uC0AC\uB78C\uC774\uC5D0\uC694. \uC624\uB298\uC740 \uB9D0\uC774 \uC798 \uD1B5\uD574\uC694.",
      "\uD3B8\uD55C \uC0AC\uB78C\uC774 \uB2F5\uC774\uC5D0\uC694. \uC0C8\uB85C \uB9CC\uB098\uB294 \uC790\uB9AC\uBCF4\uB2E4 \uC544\uB294 \uC0AC\uB78C\uC774 \uB098\uC544\uC694."
    ],
    press: [
      "\uB04C\uB9AC\uB294 \uCABD\uC740 \uB9D0 \uC548 \uD574\uB3C4 \uC54C\uC544\uC8FC\uB294 \uC0AC\uB78C\uC774\uC5D0\uC694. \uC624\uB298\uC740 \uADF8 \uC0AC\uB78C\uC5D0\uAC8C \uAE30\uB300\uC138\uC694.",
      "\uC870\uC6A9\uD55C \uC0AC\uB78C\uC774 \uD3B8\uD574\uC694. \uC624\uB298\uC740 \uB9D0 \uB9CE\uC740 \uCABD\uC774 \uD53C\uACE4\uD558\uAC8C \uB290\uAEF4\uC838\uC694."
    ],
    push: [
      "\uB04C\uB9AC\uB294 \uCABD\uC740 \uAC19\uC774 \uACB0\uC815\uD574\uC8FC\uB294 \uC0AC\uB78C\uC774\uC5D0\uC694. \uC624\uB298\uC740 \uD63C\uC790 \uC815\uD558\uBA74 \uC624\uB798 \uAC78\uB824\uC694.",
      "\uB2E8\uD638\uD55C \uC0AC\uB78C\uC774 \uB04C\uB824\uC694. \uC624\uB298\uC740 \uADF8 \uC0AC\uB78C \uB9D0\uC774 \uAE30\uC900\uC774 \uB418\uAE30 \uC26C\uC6CC\uC694."
    ]
  };
  var HELPFUL = {
    in: [
      "\uB3C4\uC6C0 \uB418\uB294 \uCABD\uC740 \uC77C\uC744 \uC544\uB294 \uC0AC\uB78C\uC774\uC5D0\uC694. \uC7A1\uB2F4\uBCF4\uB2E4 \uD655\uC778 \uD55C \uBC88\uC774 \uD558\uB8E8\uB97C \uC0B4\uB824\uC694.",
      "\uB3C4\uC6C0 \uB418\uB294 \uCABD\uC740 \uC870\uC6A9\uD788 \uCC59\uACA8\uC8FC\uB294 \uC0AC\uB78C\uC774\uC5D0\uC694. \uC624\uB298\uC740 \uADF8\uCABD \uB9D0\uC744 \uB4E4\uC5B4\uBCF4\uC138\uC694."
    ],
    out: [
      "\uB3C4\uC6C0 \uB418\uB294 \uCABD\uC740 \uB0B4 \uC77C\uC744 \uB300\uC2E0\uD574\uC8FC\uB294 \uC0AC\uB78C\uC774 \uC544\uB2C8\uB77C, \uC548 \uD574\uB3C4 \uB418\uB294 \uC77C\uC744 \uC54C\uB824\uC8FC\uB294 \uC0AC\uB78C\uC774\uC5D0\uC694.",
      "\uB3C4\uC6C0 \uB418\uB294 \uCABD\uC740 \uC624\uB298 \uBC14\uC05C \uC0AC\uB78C\uC774\uC5D0\uC694. \uADF8 \uC0AC\uB78C \uC606\uC5D0 \uC788\uC73C\uBA74 \uB0B4 \uC77C\uB3C4 \uC815\uB9AC\uB3FC\uC694."
    ],
    same: [
      "\uB3C4\uC6C0 \uB418\uB294 \uCABD\uC740 \uD604\uC2E4\uC801\uC778 \uC0AC\uB78C\uC774\uC5D0\uC694. \uC624\uB298\uC740 \uAFC8 \uC598\uAE30\uBCF4\uB2E4 \uC77C\uC815 \uC598\uAE30\uAC00 \uC0B4\uB824\uC694.",
      "\uB3C4\uC6C0 \uB418\uB294 \uCABD\uC740 \uB9D0 \uC798 \uB4E3\uB294 \uC0AC\uB78C\uC774 \uC544\uB2C8\uB77C, \uD55C \uBC88 \uB354 \uD655\uC778\uD574\uC8FC\uB294 \uC0AC\uB78C\uC774\uC5D0\uC694."
    ],
    press: [
      "\uB3C4\uC6C0 \uB418\uB294 \uCABD\uC740 \uAC10\uC815 \uB9D0\uACE0 \uC0AC\uC2E4\uC744 \uB9D0\uD574\uC8FC\uB294 \uC0AC\uB78C\uC774\uC5D0\uC694.",
      "\uB3C4\uC6C0 \uB418\uB294 \uCABD\uC740 \uC624\uB298 \uB098\uB97C \uC548 \uAC74\uB4DC\uB9AC\uB294 \uC0AC\uB78C\uC774\uC5D0\uC694. \uADF8\uAC8C \uC81C\uC77C \uB3C4\uC6C0\uC774 \uB3FC\uC694."
    ],
    push: [
      "\uB3C4\uC6C0 \uB418\uB294 \uCABD\uC740 \uC870\uAC74\uC744 \uC815\uB9AC\uD574\uC8FC\uB294 \uC0AC\uB78C\uC774\uC5D0\uC694. \uC624\uB298\uC740 \uADF8 \uC0AC\uB78C\uACFC \uD55C \uBC88 \uC549\uC73C\uC138\uC694.",
      "\uB3C4\uC6C0 \uB418\uB294 \uCABD\uC740 \uB9D0\uBCF4\uB2E4 \uC77C\uC744 \uD558\uB294 \uC0AC\uB78C\uC774\uC5D0\uC694. \uC624\uB298\uC740 \uADF8\uCABD\uC744 \uBCF4\uC138\uC694."
    ]
  };
  var HANDLE = {
    in: [
      "\uB098\uC911\uC5D0 \uB2E4\uC2DC \uC598\uAE30\uD558\uC790\uB85C \uD55C \uBC88 \uB118\uAE30\uC138\uC694. \uC624\uB298\uC740 \uC548 \uBC1B\uC544\uB3C4 \uB3FC\uC694.",
      "\uC6C3\uACE0 \uB118\uAE30\uB418 \uD55C \uBC88\uC740 \uBD84\uBA85\uD788 \uB9D0\uD558\uC138\uC694. \uC624\uB298\uC740 \uADF8\uAC8C \uBA39\uD600\uC694."
    ],
    out: [
      "\uB2E4 \uBC1B\uC544\uC8FC\uC9C0 \uB9D0\uACE0 \uC774\uAC74 \uB0B4\uAC00 \uBABB \uD55C\uB2E4\uACE0 \uB9D0\uD558\uC138\uC694. \uC624\uB298\uC740 \uC120\uC744 \uADF8\uC5B4\uC57C \uD3B8\uD574\uC694.",
      "\uD55C \uBC88 \uC228 \uC26C\uACE0 \uB2F5\uD558\uC138\uC694. \uC624\uB298 \uBC14\uB85C \uBC1B\uC544\uC8FC\uBA74 \uB2E4\uC74C\uC5D0\uB3C4 \uC640\uC694."
    ],
    same: [
      "\uADF8\uB7F4 \uC218 \uC788\uC9C0, \uB85C \uB118\uAE30\uC138\uC694. \uC624\uB298\uC740 \uAD73\uC774 \uB530\uC9C8 \uC77C\uC774 \uC544\uB2C8\uC5D0\uC694.",
      "\uD55C \uBC88 \uC6C3\uACE0 \uB118\uC5B4\uAC00\uC138\uC694. \uC624\uB298\uC740 \uD06C\uAC8C \uB9CC\uB4E4\uBA74 \uC190\uD574\uC608\uC694."
    ],
    press: [
      "\uD55C \uBC15\uC790 \uC228 \uC26C\uACE0 \uADF8\uAC74 \uB0B4\uC77C \uB2E4\uC2DC \uC598\uAE30\uD558\uC790\uACE0 \uD558\uC138\uC694. \uC624\uB298 \uB9DE\uBC1B\uC73C\uBA74 \uB450 \uBC30\uB85C \uCEE4\uC838\uC694.",
      "\uB9D0 \uB300\uC2E0 \uC790\uB9AC\uB97C \uD53C\uD558\uC138\uC694. \uC624\uB298\uC740 \uD654\uD574\uB3C4 \uBBF8\uB8E8\uB294 \uAC8C \uB098\uC544\uC694."
    ],
    push: [
      "\uADF8\uAC74 \uC774\uB807\uAC8C \uD558\uC790\uB85C \uB05D\uB0B4\uC138\uC694. \uAE38\uAC8C \uC124\uBA85\uD558\uBA74 \uC624\uB298\uC740 \uC548 \uBA39\uD600\uC694.",
      "\uD55C \uBC88\uC740 \uBD84\uBA85\uD788 \uB9D0\uD558\uACE0 \uB450 \uBC88\uC740 \uB9D0\uD558\uC9C0 \uB9C8\uC138\uC694. \uADF8\uAC8C \uC624\uB298 \uB2F5\uC774\uC5D0\uC694."
    ]
  };
  var WORDS = {
    in: [
      "\uB410\uC5B4, \uB098 \uD63C\uC790 \uD560\uAC8C \u2014 \uC624\uB298\uC740 \uC774 \uB9D0\uC774 \uC81C\uC77C \uC190\uD574\uC608\uC694.",
      "\uBCC4\uAC70 \uC544\uB2C8\uC57C \u2014 \uC560\uC368 \uC815\uB9AC\uD55C \uAC78 \uAE4E\uC544\uB0B4\uB9AC\uB294 \uB9D0\uC774\uC5D0\uC694. \uC624\uB298\uC740 \uD558\uC9C0 \uB9C8\uC138\uC694."
    ],
    out: [
      "\uB124\uAC00 \uC54C\uC544\uC11C \uD574 \u2014 \uC624\uB298\uC740 \uC774 \uD55C\uB9C8\uB514\uAC00 \uAD00\uACC4\uB97C \uC138\uAC8C \uAE01\uC5B4\uC694.",
      "\uB098\uC911\uC5D0 \uD558\uC790 \u2014 \uC624\uB298\uC740 \uADF8 \uB098\uC911\uC774 \uC548 \uC640\uC694."
    ],
    same: [
      "\uB108\uB294 \uD56D\uC0C1 \uADF8\uB798 \u2014 \uC624\uB298\uC740 \uC774 \uB9D0\uC774 \uAD1C\uD788 \uCEE4\uC838\uC694.",
      "\uC544\uBB34\uAC83\uB3C4 \uC544\uB2C8\uC57C \u2014 \uAD73\uC774 \uB9D0 \uC548 \uD574\uB3C4 \uB3FC\uC694."
    ],
    press: [
      "\uC65C \uC774\uC81C \uB9D0\uD574? \u2014 \uC624\uB298\uC740 \uC774 \uB9D0\uC774 \uC2F8\uC6C0 \uC2DC\uC791 \uBC84\uD2BC\uC774\uC5D0\uC694.",
      "\uADF8\uAC78 \uC65C \uB098\uD55C\uD14C \u2014 \uC624\uB298\uC740 \uC138\uAC8C \uB4E4\uB824\uC694. \uD55C \uBC88 \uBB3C\uC5B4\uBCF4\uC138\uC694."
    ],
    push: [
      "\uB0B4 \uB9D0\uC774 \uB9DE\uC796\uC544 \u2014 \uC624\uB298\uC740 \uC774\uAE30\uB824\uB294 \uB9D0\uB85C \uB4E4\uB824\uC694.",
      "\uC6D0\uB798 \uADF8\uB7F0 \uAC70\uC57C \u2014 \uC124\uBA85 \uB300\uC2E0 \uB358\uC9C0\uB294 \uB9D0\uC774\uC5D0\uC694. \uC624\uB298\uC740 \uC548 \uD1B5\uD574\uC694."
    ]
  };
  var CHANCE = {
    in: [
      "\uC5B4\uC81C \uBCF4\uB2E4 \uB9CC \uC790\uB8CC \uD558\uB098\uB97C \uB9C8\uC800 \uBCF4\uBA74 \uB2F5\uC774 \uB098\uC640\uC694. \uBBF8\uB904\uB454 \uC77D\uC744\uAC70\uB9AC\uB97C \uAEBC\uB0B4 \uBCF4\uC138\uC694.",
      "\uBB3B\uD600 \uC788\uB358 \uBA54\uBAA8 \uD558\uB098\uAC00 \uC624\uB298 \uC4F8\uBAA8\uAC00 \uC0DD\uACA8\uC694. \uC801\uC5B4\uB454 \uAC83\uC744 \uD55C \uBC88 \uD6D1\uC5B4\uBCF4\uC138\uC694."
    ],
    out: [
      "\uB204\uAC00 \uB3C4\uC640\uC900\uB2E4\uACE0 \uD588\uB358 \uB9D0, \uC624\uB298 \uB2E4\uC2DC \uAEBC\uB0B4\uBA74 \uC9C4\uC9DC \uB3FC\uC694.",
      "\uB0B4\uAC00 \uBA3C\uC800 \uBB3C\uC5B4\uBCF8 \uC790\uB9AC\uC5D0\uC11C \uAE30\uD68C\uAC00 \uC0DD\uACA8\uC694. \uC624\uB298\uC740 \uBB3C\uC5B4\uBCF4\uB294 \uCABD\uC774 \uB418\uC138\uC694."
    ],
    same: [
      "\uD070 \uAE30\uD68C\uB294 \uC544\uB2C8\uC5D0\uC694. \uB300\uC2E0 \uB193\uCE5C \uB2F5\uC7A5 \uD558\uB098\uAC00 \uB2E4\uC2DC \uC640\uC694.",
      "\uC624\uB298\uC740 \uC870\uC6A9\uD574\uC694. \uB208\uC5D0 \uC548 \uB744\uB294 \uD655\uC778 \uD558\uB098\uAC00 \uB098\uC911\uC5D0 \uC774\uB4DD\uC774 \uB3FC\uC694."
    ],
    press: [
      "\uAE30\uD68C\uCC98\uB7FC \uBCF4\uC774\uB294 \uC81C\uC548\uC740 \uC624\uB298 \uAC70\uB974\uC138\uC694. \uAE09\uD558\uB2E4\uACE0 \uD558\uBA74 \uB354 \uC758\uC2EC\uD558\uC138\uC694.",
      "\uC5F0\uB77D\uC774 \uC624\uBA74 \uBC14\uB85C \uB2F5\uD558\uC9C0 \uB9D0\uACE0 \uD558\uB8E8 \uB450\uC138\uC694. \uC624\uB298\uC740 \uADF8\uAC8C \uC774\uB4DD\uC774\uC5D0\uC694."
    ],
    push: [
      "\uB0B4\uAC00 \uC815\uB9AC\uD574\uB454 \uAC83\uC774 \uAE30\uD68C\uB85C \uBC14\uB00C\uC5B4\uC694. \uBBF8\uB904\uB454 \uC81C\uC548 \uD558\uB098\uB97C \uB2E4\uC2DC \uBCF4\uC138\uC694.",
      "\uB204\uAC00 \uBB3C\uC5B4\uBCF4\uBA74 \uC870\uAC74\uBD80\uD130 \uB9D0\uD558\uC138\uC694. \uC624\uB298\uC740 \uB9D0\uD558\uB294 \uCABD\uC774 \uC774\uACA8\uC694."
    ]
  };
  var ACTIONS = {
    in: ["\uBBF8\uB904\uB454 \uC815\uB9AC \uD558\uB098 \uB05D\uB0B4\uAE30", "\uC624\uB298 \uACB0\uC815\uD560 \uAC83 \uD558\uB098 \uC815\uD558\uAE30", "\uCC45\uC0C1 \uC704 \uC11C\uB958 \uC138 \uC7A5 \uC815\uB9AC\uD558\uAE30", "\uB0B4\uC77C \uD560 \uC77C \uD55C \uC904 \uC801\uAE30"],
    out: ["\uC81C\uC77C \uBB34\uAC70\uC6B4 \uC77C \uD558\uB098 \uB05D\uB0B4\uAE30", "\uB0B4 \uBAAB \uD558\uB098 \uB0A8\uACA8\uB450\uAE30", "\uC57D\uC18D \uD558\uB098\uB294 \uC904\uC774\uAE30", "\uBB3C \uD55C \uC794 \uB9C8\uC2DC\uACE0 5\uBD84 \uC26C\uAE30"],
    same: ["\uD558\uB358 \uC77C \uD558\uB098 \uB9C8\uBB34\uB9AC\uD558\uAE30", "\uAD6C\uB3C5 \uD558\uB098 \uC815\uB9AC\uD558\uAE30", "\uACB0\uC81C \uB0B4\uC5ED \uD55C \uBC88 \uBCF4\uAE30", "\uB0B4\uC77C \uC4F8 \uAC83 \uD558\uB098 \uCC59\uACA8\uB450\uAE30"],
    press: ["\uB2F5\uC7A5 \uD55C \uBC15\uC790 \uB2A6\uAC8C \uBCF4\uB0B4\uAE30", "\uD070 \uACB0\uC81C \uD558\uB098 \uBBF8\uB8E8\uAE30", "\uC608\uBBFC\uD55C \uC598\uAE30 \uC624\uB298 \uAEBC\uB0B4\uC9C0 \uC54A\uAE30", "\uC7A0\uB4E4\uAE30 \uC804 \uD654\uBA74 10\uBD84 \uB044\uAE30"],
    push: ["\uC560\uB9E4\uD55C \uC77C \uD558\uB098 \uC815\uD558\uAE30", "\uC870\uAC74\xB7\uC77C\uC815 \uAE00\uB85C \uB0A8\uAE30\uAE30", "\uBD80\uD0C1 \uD558\uB098 \uC815\uC911\uD788 \uAC70\uC808\uD558\uAE30", "\uB0B4\uC77C \uC21C\uC11C \uC138 \uC904 \uC801\uAE30"]
  };
  var EMPTY_TIPS = [
    "\uD578\uB4DC\uD3F0 \uC2A4\uD06C\uB9B0\uC0F7 5\uC7A5 \uC9C0\uC6B0\uAE30",
    "\uAC00\uBC29 \uC18D \uC601\uC218\uC99D \uBC84\uB9AC\uAE30",
    "\uCC45\uC0C1 \uC704 \uCEF5 \uD558\uB098 \uCE58\uC6B0\uAE30",
    "\uC54C\uB9BC 3\uAC1C \uB044\uAE30",
    "\uC9C0\uAC11 \uC18D \uC548 \uC4F0\uB294 \uCE74\uB4DC \uBE7C\uAE30",
    "\uB2E4\uC6B4\uB85C\uB4DC \uD3F4\uB354\uC5D0\uC11C \uC548 \uC4F0\uB294 \uD30C\uC77C 3\uAC1C \uC9C0\uC6B0\uAE30"
  ];
  var FOOD = {
    \uBAA9: "\uC2E0 \uACFC\uC77C\uC774\uB098 \uCD08\uB85D \uCC44\uC18C",
    \uD654: "\uB530\uB73B\uD55C \uCC28\uB098 \uB9E4\uCF64\uD55C \uAD6D\uBB3C",
    \uD1A0: "\uACE0\uAD6C\uB9C8\uB098 \uB2E8 \uAC70 \uD55C \uC870\uAC01",
    \uAE08: "\uACAC\uACFC\uB098 \uC6B0\uC720 \uD55C \uC794",
    \uC218: "\uB530\uB73B\uD55C \uBB3C\uC774\uB098 \uB9D1\uC740 \uAD6D\uBB3C"
  };
  var BITE_TAIL = {
    in: "\uBA38\uB9AC\uB97C \uC4F0\uB294 \uB0A0\uC774\uB77C \uD3B8\uD55C \uAC78\uB85C \uACE0\uB974\uC138\uC694. \uB9CE\uC774 \uBA39\uC73C\uBA74 \uC624\uD788\uB824 \uBB34\uAC70\uC6CC\uC694.",
    out: "\uAE30\uC6B4\uC774 \uB098\uAC00\uB294 \uB0A0\uC774\uB77C \uB2E8 \uAC70 \uD55C \uC870\uAC01\uC774 \uB3C4\uC6C0\uC774 \uB3FC\uC694.",
    same: "\uD3C9\uC18C \uBA39\uB358 \uAC78\uB85C \uD558\uC138\uC694. \uC0C8\uB85C \uB3C4\uC804\uD558\uBA74 \uC18D\uC774 \uB180\uB77C\uC694.",
    press: "\uCC28\uAC00\uC6B4 \uAC83\uBCF4\uB2E4 \uB530\uB73B\uD55C \uCABD\uC744 \uACE0\uB974\uC138\uC694. \uC18D\uC774 \uD3B8\uD574\uC57C \uB9D0\uC774 \uBD80\uB4DC\uB7EC\uC6CC\uC838\uC694.",
    push: "\uCEE4\uD53C \uD55C \uC794\uBCF4\uB2E4 \uBB3C\uC744 \uB4DC\uC138\uC694. \uC624\uB298\uC740 \uBAB8\uC774 \uBA3C\uC800 \uC9C0\uCCD0\uC694."
  };
  var AMULET = {
    in: ["\uC0DD\uAC01\uC774 \uAE38\uC5B4\uC9C0\uBA74 \uD558\uB098\uB9CC \uC815\uD558\uAE30", "\uC815\uB9AC\uBD80\uD130 \uD558\uACE0 \uACB0\uC815\uD558\uC138\uC694. \uADF8\uAC8C \uC624\uB298 \uC81C\uC77C \uC13C \uD55C \uC218\uC608\uC694."],
    out: ["\uC624\uB298\uC740 \uB2E4 \uD574\uC8FC\uC9C0 \uB9D0\uACE0, \uD558\uB098\uB294 \uB0B4 \uBAAB\uC73C\uB85C \uB0A8\uAE30\uC138\uC694.", "\uC26C\uB294 \uAC83\uB3C4 \uC77C\uC774\uC5D0\uC694. \uD55C \uBC88 \uB04A\uC5B4 \uC26C\uC138\uC694."],
    same: ["\uD558\uB358 \uB300\uB85C \uD558\uC138\uC694. \uC624\uB298\uC740 \uADF8\uAC8C \uC81C\uC77C \uC148\uC774\uC5D0\uC694.", "\uD06C\uAC8C \uBC8C\uB9AC\uC9C0 \uB9D0\uACE0 \uD558\uB098\uB9CC \uB05D\uB0B4\uC138\uC694."],
    press: ["\uB9D0 \uC904\uC774\uACE0, \uACB0\uC815\uC740 \uB0B4\uC77C\uB85C \uBBF8\uB8E8\uC138\uC694.", "\uD55C \uBC15\uC790 \uB450\uACE0 \uB2F5\uD558\uC138\uC694. \uADF8\uAC8C \uC624\uB298 \uBD80\uC801\uC774\uC5D0\uC694."],
    push: ["\uD55C \uAC1C\uB9CC \uACE8\uB77C \uB05D\uAE4C\uC9C0 \uD558\uC138\uC694.", "\uC870\uAC74\uC740 \uAE00\uB85C, \uACB0\uB860\uC740 \uC9E7\uAC8C \uB0A8\uAE30\uC138\uC694."]
  };
  var NIGHT = {
    in: [
      "\uC624\uB298 \uBA38\uB9AC\uC5D0 \uB4E4\uC5B4\uC628 \uAC83 \uC911 \uD558\uB098\uB9CC \uC801\uC73C\uC138\uC694. \uB0B4\uC77C \uBCF4\uBA74 \uC815\uB9AC\uAC00 \uB3FC \uC788\uC5B4\uC694.",
      "\uC624\uB298 \uB05D\uB0B4\uC9C0 \uBABB\uD55C \uAC83 \uD558\uB098\uB9CC \uC801\uACE0 \uB044\uC138\uC694. \uB0B4\uC77C\uC740 \uADF8\uAC83\uB9CC \uD558\uBA74 \uB3FC\uC694."
    ],
    out: [
      "\uC624\uB298 \uB0B4\uAC00 \uB2E4 \uD574\uC900 \uC77C \uC911\uC5D0 \uD558\uB098\uB294 \uB0B4\uC77C \uC548 \uD558\uAE30\uB85C \uC815\uD558\uC138\uC694.",
      "\uC65C \uB098\uB9CC, \uC774\uB77C\uB294 \uB9D0\uC774 \uB5A0\uC624\uB974\uBA74 \uADF8\uAC74 \uB0B4\uC77C \uD560 \uB9D0\uC774\uC5D0\uC694. \uC624\uB298\uC740 \uC801\uC5B4\uB450\uAE30\uB9CC \uD558\uC138\uC694."
    ],
    same: [
      "\uC624\uB298 \uC548 \uB05D\uB0B8 \uAC83 \uD558\uB098\uB9CC \uC801\uACE0 \uB044\uC138\uC694. \uB098\uBA38\uC9C0\uB294 \uB0B4\uC77C\uB3C4 \uC548 \uD574\uC694.",
      "\uC624\uB298 \uC81C\uC77C \uD3B8\uD588\uB358 \uC21C\uAC04 \uD558\uB098\uB97C \uB5A0\uC62C\uB9AC\uC138\uC694. \uADF8\uAC70\uBA74 \uC624\uB298\uC740 \uCDA9\uBD84\uD574\uC694."
    ],
    press: [
      "\uC624\uB298 \uD654\uB09C \uC77C \uD558\uB098\uB9CC \uC801\uACE0 \uC9C0\uC6B0\uC138\uC694. \uB9D0\uB85C \uAEBC\uB0B4\uC9C0 \uB9C8\uC138\uC694.",
      "\uC624\uB298 \uCC38\uC740 \uB9D0 \uD558\uB098\uB97C \uC801\uC73C\uC138\uC694. \uB0B4\uC77C\uB3C4 \uCC38\uC744\uC9C0\uB294 \uADF8\uB54C \uC815\uD558\uBA74 \uB3FC\uC694."
    ],
    push: [
      "\uC624\uB298 \uBBFC \uAC83 \uC911\uC5D0 \uC548 \uB41C \uAC83 \uD558\uB098\uB97C \uC801\uC73C\uC138\uC694. \uB0B4\uC77C\uC740 \uADF8\uAC83\uB9CC \uD558\uC138\uC694.",
      "\uB0B4\uC77C \uC21C\uC11C \uC138 \uC904\uC744 \uC801\uC73C\uC138\uC694. \uADF8\uAC70\uBA74 \uC544\uCE68\uC774 \uAC00\uBCBC\uC6CC\uC694."
    ]
  };

  // src/core/todayHub.js
  var DAY_NAMES2 = ["\uC77C", "\uC6D4", "\uD654", "\uC218", "\uBAA9", "\uAE08", "\uD1A0"];
  var TIER_WORD = { good: "\uC88B\uC74C", flat: "\uBB34\uB09C\uD568", low: "\uB0AE\uC74C" };
  function hashStr2(s2) {
    let h2 = 0;
    for (let i2 = 0; i2 < s2.length; i2 += 1) h2 = (h2 * 31 + s2.charCodeAt(i2)) % 1000003;
    return h2;
  }
  function dateLabelOf2(date) {
    return `${date.getMonth() + 1}\uC6D4 ${date.getDate()}\uC77C ${DAY_NAMES2[date.getDay()]}\uC694\uC77C`;
  }
  function bigrams(s2 = "") {
    const t2 = s2.replace(/[\s.,!?~·]/g, "");
    const out = /* @__PURE__ */ new Set();
    for (let i2 = 0; i2 < t2.length - 1; i2 += 1) out.add(t2.slice(i2, i2 + 2));
    return out;
  }
  function tooSimilar(a2 = "", b2 = "") {
    if (b2.length < 8) return false;
    const A2 = bigrams(a2);
    const B2 = bigrams(b2);
    if (!A2.size || !B2.size) return false;
    let hit = 0;
    B2.forEach((g2) => {
      if (A2.has(g2)) hit += 1;
    });
    return hit / B2.size >= 0.5;
  }
  function avoidRepeat(first = "", second = "") {
    if (!first) return second;
    const sentences2 = String(second).split(".").map((s2) => s2.trim()).filter(Boolean);
    const keep = sentences2.filter((sentence) => !tooSimilar(first, sentence));
    if (!keep.length) return first;
    return `${first} ${keep.join(". ")}.`;
  }
  function addDays(date, n2) {
    const d2 = new Date(date.getTime());
    d2.setDate(d2.getDate() + n2);
    return d2;
  }
  function timeRangeLabel(start, end) {
    const prefix = start < 12 ? "\uC624\uC804" : start < 18 ? "\uC624\uD6C4" : "\uBC24";
    const to12 = (h2) => h2 > 12 ? h2 - 12 : h2;
    return `${prefix} ${to12(start)}\uC2DC~${to12(end)}\uC2DC`;
  }
  function supporterOf(el2) {
    return Object.keys(GENERATES).find((k2) => GENERATES[k2] === el2) || "\uC218";
  }
  function presserOf(el2) {
    return Object.keys(CONTROLS).find((k2) => CONTROLS[k2] === el2) || "\uD654";
  }
  function buildTodayHub(me2, iljin, self, daily, fortune, date = /* @__PURE__ */ new Date()) {
    var _a, _b, _c, _d, _e2, _f, _g, _h, _i, _j, _k, _l, _m;
    const t2 = todayScore(me2, iljin);
    const key = t2.key;
    const seed = `${me2.key}|${iljin.date}`;
    const pickFor = (pool2, tag) => pick(pool2, `${seed}|${tag}`);
    const dom = me2.godDominant || "\uBE44\uAC81";
    const hiddenGod = ((_a = me2.advanced) == null ? void 0 : _a.ok) ? ((_d = (_c = (_b = me2.advanced.hidden) == null ? void 0 : _b.day) == null ? void 0 : _c[0]) == null ? void 0 : _d.group) || "" : "";
    const stemEl = iljin.stemElement;
    const branchEl = iljin.branchElement;
    const elementLabel = stemEl === branchEl ? `${ELEMENT_LABEL[stemEl]} \uAE30\uC6B4` : `${ELEMENT_LABEL[stemEl]} \xB7 ${ELEMENT_LABEL[branchEl]}`;
    const tomorrowIljin = computeTodayIljin(addDays(date, 1));
    const tm = todayScore(me2, tomorrowIljin);
    const tomorrowLabel = `${tomorrowIljin.stem}${tomorrowIljin.branch}\uC77C`;
    const goodEl = supporterOf(me2.dayElement);
    const badEl = presserOf(me2.dayElement);
    const peopleBody = `\uC624\uB298\uC740 ${ELEMENT_WORD[goodEl]} \uC0AC\uB78C\uC774 \uC798 \uBD99\uACE0, ${ELEMENT_WORD[badEl]} \uC0AC\uB78C\uACFC\uB294 \uB9D0\uC774 \uC5C7\uAC08\uB9AC\uAE30 \uC26C\uC6CC\uC694.`;
    const links = [];
    if (daily == null ? void 0 : daily.nice) {
      links.push({
        role: "good",
        id: daily.nice.person.id,
        name: daily.nice.person.name,
        score: daily.nice.score,
        line: pickFor(PERSON_LINE.good, `person-good-${daily.nice.person.id}`)
      });
    }
    if ((daily == null ? void 0 : daily.worst) && daily.worst.person.id !== ((_e2 = daily.nice) == null ? void 0 : _e2.person.id)) {
      links.push({
        role: "caution",
        id: daily.worst.person.id,
        name: daily.worst.person.name,
        score: daily.worst.score,
        line: pickFor(PERSON_LINE.caution, `person-bad-${daily.worst.person.id}`)
      });
    }
    const pool = ACTIONS[key];
    const start = hashStr2(`${seed}|acts`) % pool.length;
    const checks = [0, 1, 2].map((i2) => ({ id: `c${i2 + 1}`, text: pool[(start + i2) % pool.length] }));
    const lacking = me2.lacking || "\uC218";
    const food = FOOD[lacking];
    const decision = HUB_DECISION[key];
    const decCode = decisionOf(t2.score);
    const decWhy = decision.code === decCode ? decision.lines : DECISION_WHY[decCode] || decision.lines;
    const decLabel = decCode === "O" ? "\uBC00\uC5B4\uB3C4 \uB428" : decCode === "\u25B3" ? "\uD655\uC778\uD558\uACE0 \uACB0\uC815" : "\uC624\uB298\uC740 \uBBF8\uB8E8\uAE30";
    const golden = GOLDEN_HOURS[stemEl] || GOLDEN_HOURS.\uC218;
    const chapters = [
      {
        key: "day",
        title: "\uC624\uB298 \uD558\uB8E8, \uB300\uCDA9 \uC774\uB7F0 \uB0A0",
        items: [
          {
            key: "week",
            title: "\uC774\uBC88 \uC8FC\uC5D0\uC11C \uC624\uB298",
            body: `${WEEK_POS[date.getDay()]} ${pickFor(WEEK_TAIL[key], "week")}`
          },
          {
            key: "time",
            title: "\uC624\uC804 \xB7 \uC624\uD6C4 \xB7 \uBC24 \uAE30\uBD84",
            rows: [
              { k: "\uC624\uC804", v: pickFor(HUB_TIME[key].morning, "am") },
              { k: "\uC624\uD6C4", v: pickFor(HUB_TIME[key].afternoon, "pm") },
              { k: "\uBC24", v: pickFor(HUB_TIME[key].night, "night") }
            ]
          },
          {
            key: "golden",
            title: "\uC81C\uC77C \uC798 \uD480\uB9AC\uB294 \uC2DC\uAC04",
            chip: timeRangeLabel(golden[0], golden[1]),
            body: pickFor(GOLDEN_NOTE[key], "golden")
          },
          {
            key: "tomorrow",
            title: "\uB0B4\uC77C\uC740 \uBBF8\uB9AC \uBCF4\uBA74",
            chip: tomorrowLabel,
            body: pickFor(TOMORROW[tm.key], "tomorrow")
          }
        ]
      },
      {
        key: "work",
        title: "\uC77C\uD558\uACE0 \uB3C8 \uC4F8 \uB54C \uAC78\uB9AC\uB294 \uAC83\uB4E4",
        items: [
          {
            key: "worktime",
            title: "\uC624\uB298 \uC77C \xB7 \uACB0\uC815 \uD0C0\uC774\uBC0D",
            body: avoidRepeat(((_g = (_f = fortune == null ? void 0 : fortune.points) == null ? void 0 : _f[0]) == null ? void 0 : _g.v) || "", pickFor(WORK_TAIL[key], "work"))
          },
          {
            key: "money",
            title: "\uC9C0\uAC11 \uC870\uC2EC\uD560 \uC21C\uAC04",
            body: avoidRepeat(((_i = (_h = fortune == null ? void 0 : fortune.points) == null ? void 0 : _h[1]) == null ? void 0 : _i.v) || "", pickFor(WALLET[key], "money"))
          },
          {
            key: "focus",
            title: "\uC624\uB298 \uC9D1\uC911 \uC798 \uB418\uB294 \uC790\uB9AC",
            body: `\uC790\uB9AC\uB294 ${((_j = fortune == null ? void 0 : fortune.lucky) == null ? void 0 : _j.place) || "\uC870\uC6A9\uD55C \uC790\uB9AC"}. ${pickFor(FOCUS_METHOD[key], "focus")}`
          },
          {
            key: "distract",
            title: "\uC77C\uD558\uB2E4 \uB534\uAE38 \uC0C8\uB294 \uD3EC\uC778\uD2B8",
            body: `${pickFor(DISTRACT[key], "distract")} ${DISTRACT_GOD[dom] || ""}`.trim()
          }
        ]
      },
      {
        key: "people",
        title: "\uC0AC\uB78C \uB9CC\uB098\uACE0 \uD1A1\uD560 \uB54C",
        items: [
          {
            key: "gap",
            title: "\uAC89\uC774\uB791 \uC18D\uC774 \uB2E4\uB978 \uC774\uC720",
            body: `\uC18D\uC740 ${GAP_INNER[me2.dayElement]}\uC778\uB370 \uBC16\uC5D0\uC11C\uB294 ${GOD_MASK[dom] || "\uAD1C\uCC2E\uC740 \uCC99 \uB118\uAE30\uB294 \uC5BC\uAD74"}. ${hiddenGod ? `\uADF8 \uBC11\uC5D0\uB294 ${GOD_HIDDEN[hiddenGod]}\uC774 \uAE54\uB824 \uC788\uC5B4\uC694. ` : ""}${pickFor(GAP_REL[key], "gap")}`
          },
          {
            key: "talk",
            title: "\uC624\uB298 \uC798 \uBA39\uD788\uB294 \uD1A1 \uB9D0\uD22C",
            body: `${pickFor(TALK_TONE[key], "talk")} ${TALK_GOD[dom] || ""}`.trim()
          },
          {
            key: "people-match",
            title: "\uC624\uB298 \uC798 \uBD99\uB294 \uC0AC\uB78C \xB7 \uD53C\uD560 \uC0AC\uB78C",
            body: peopleBody,
            links,
            empty: links.length ? "" : "\uB0B4 \uC0AC\uB78C\uB4E4\uC744 \uB4F1\uB85D\uD558\uBA74 \uC624\uB298 \uB204\uAD6C\uB791 \uC798 \uBD99\uB294\uC9C0 \uC774\uB984\uC73C\uB85C \uC9DA\uC5B4\uC918\uC694."
          },
          {
            key: "attract",
            title: "\uC624\uB298 \uB04C\uB9AC\uB294 \uC0AC\uB78C vs \uB3C4\uC6C0 \uB418\uB294 \uC0AC\uB78C",
            rows: [
              { k: "\uB04C\uB9AC\uB294 \uCABD", v: pickFor(ATTRACT[key], "attract") },
              { k: "\uB3C4\uC6C0 \uB418\uB294 \uCABD", v: pickFor(HELPFUL[key], "helpful") }
            ]
          },
          {
            key: "handle",
            title: "\uB204\uAC00 \uAC74\uB4DC\uB824\uB3C4 \uB118\uAE30\uB294 \uBC95",
            body: pickFor(HANDLE[key], "handle")
          },
          {
            key: "words",
            title: "\uC624\uB298 \uC785 \uBC16\uC5D0 \uB0B4\uC9C0 \uB9D0 \uB9D0",
            body: pickFor(WORDS[key], "words")
          }
        ]
      },
      {
        key: "night",
        title: "\uC624\uB298 \uD558\uB098\uB9CC \uCC59\uAE30\uACE0 \uC790\uB824\uBA74",
        items: [
          {
            key: "chance",
            title: "\uC740\uADFC\uD788 \uB4E4\uC5B4\uC624\uB294 \uAE30\uD68C",
            body: pickFor(CHANCE[key], "chance")
          },
          {
            key: "checks",
            title: "\uC624\uB298 \uD574\uCE58\uC6B8 \uC791\uC740 \uAC83 3\uAC1C",
            checks
          },
          {
            key: "empty",
            title: "\uC624\uB298 \uBE44\uC6B8 \uAC83 \uD558\uB098",
            body: pickFor(EMPTY_TIPS, "empty")
          },
          {
            key: "bite",
            title: "\uAE30\uBD84 \uD480\uB9AC\uB294 \uD55C \uC785 \xB7 \uC190\uC5D0 \uC958 \uC18C\uD488",
            body: `\uC785\uC5D0\uB294 ${food}. ${BITE_TAIL[key]}`,
            chips: [
              { k: "\uC0C9", v: ((_k = fortune == null ? void 0 : fortune.lucky) == null ? void 0 : _k.color) || "\uD30C\uB791" },
              { k: "\uBC29\uD5A5", v: ((_l = fortune == null ? void 0 : fortune.lucky) == null ? void 0 : _l.direction) || "\uBD81\uCABD" },
              { k: "\uC790\uB9AC", v: ((_m = fortune == null ? void 0 : fortune.lucky) == null ? void 0 : _m.place) || "\uC870\uC6A9\uD55C \uC790\uB9AC" }
            ]
          },
          {
            key: "amulet",
            title: "\uC624\uB298\uC758 \uD55C \uC904 \uBD80\uC801",
            body: pickFor(AMULET[key], "amulet"),
            share: true
          },
          {
            key: "night",
            title: "\uC7A0\uB4E4\uAE30 \uC804\uC5D0 \uD138\uACE0 \uAC08 \uC0DD\uAC01",
            body: pickFor(NIGHT[key], "reflection")
          }
        ]
      }
    ];
    return {
      date: iljin.date,
      dateLabel: dateLabelOf2(date),
      iljinLabel: `${iljin.stem}${iljin.branch}\uC77C`,
      elementLabel,
      key,
      score: t2.score,
      tier: t2.tier,
      tierWord: TIER_WORD[t2.tier],
      summary: {
        headline: (fortune == null ? void 0 : fortune.headline) || "",
        line: pickFor(HUB_LINE[key], "line"),
        decision: {
          code: decCode,
          label: decLabel,
          why: pickFor(decWhy, "decision")
        },
        mistake: pickFor(HUB_MISTAKE[key], "mistake"),
        move: pickFor(HUB_MOVE[key], "move")
      },
      chapters,
      /* 2장 '내일은 미리 보면' 카드 — 점수·등급·한 줄을 카드 안에 바로 채운다 */
      tomorrow: {
        label: tomorrowLabel,
        score: tm.score,
        tier: tm.tier,
        tierWord: TIER_WORD[tm.tier],
        line: pickFor(TOMORROW[tm.key], "tomorrow")
      },
      golden: timeRangeLabel(golden[0], golden[1]),
      amulet: pickFor(AMULET[key], "amulet"),
      share: {
        name: me2.name || "\uB098",
        headline: (fortune == null ? void 0 : fortune.headline) || "",
        amulet: pickFor(AMULET[key], "amulet"),
        score: t2.score,
        tierWord: TIER_WORD[t2.tier]
      }
    };
  }

  // src/content/wellbeing.js
  var WELL_ELEMENT = {
    \uBAA9: {
      body: "\uAE30\uC6B4\uC774 \uC548 \uBED7\uACE0 \uC548\uC73C\uB85C \uC6C0\uCE20\uB7EC\uB4E4\uAE30 \uC26C\uC6B4 \uACB0\uC774\uC5D0\uC694. \uBAB8\uC744 \uD3B4\uACE0 \uC0C8\uB85C \uC2DC\uC791\uD558\uB294 \uCABD\uC73C\uB85C \uC6C0\uC9C1\uC774\uBA74 \uCEE8\uB514\uC158\uC774 \uC0B4\uC544\uB098\uC694.",
      eat: [
        { name: "\uC0C8\uC2F9 \uCC44\uC18C \uC0D0\uB7EC\uB4DC \uD55C \uC811\uC2DC", why: "\uAC00\uBCCD\uAC8C \uC2DC\uC791\uD558\uB294 \uD55C \uB07C\uC608\uC694. \uC544\uCE68 \uB300\uC6A9\uC73C\uB85C\uB3C4 \uC88B\uC544\uC694." },
        { name: "\uD604\uBBF8\uBC25 + \uB098\uBB3C \uBC18\uCC2C", why: "\uBD80\uB2F4 \uC5C6\uC774 \uC624\uB798 \uAC00\uB294 \uC5D0\uB108\uC9C0\uAC00 \uB3FC\uC694." },
        { name: "\uB530\uB73B\uD55C \uB179\uCC28", why: "\uC785\uC548\uC744 \uC815\uB9AC\uD558\uACE0 \uC190\uC5D0 \uC950\uACE0 \uC788\uAE30 \uC88B\uC740 \uC628\uB3C4\uC8E0." }
      ],
      avoid: ["\uBC24\uB2A6\uC740 \uB2E8 \uC74C\uB8CC", "\uD55C \uB07C\uB97C \uAD76\uACE0 \uBAB0\uC544 \uBA39\uB294 \uC2B5\uAD00"],
      hobby: ["\uC544\uCE68 \uC0B0\uCC45\uC774\uB098 \uAC00\uBCBC\uC6B4 \uB4F1\uC0B0", "\uD654\uCD08\xB7\uD5C8\uBE0C \uD0A4\uC6B0\uAE30", "\uC548 \uD574\uBCF8 \uB3D9\uB124 \uCF54\uC2A4 \uAC78\uC5B4\uBCF4\uAE30"],
      sleep: "\uC7A0\uB4E4\uAE30 \uC804\uC5D0 \uB0B4\uC77C \uD560 \uC77C \uD558\uB098\uB9CC \uC815\uD574\uB450\uBA74 \uC544\uCE68\uC5D0 \uBAB8\uC774 \uBA3C\uC800 \uC6C0\uC9C1\uC5EC\uC694.",
      workout: "\uC2A4\uD2B8\uB808\uCE6D\uACFC \uAC77\uAE30\uCC98\uB7FC \uBAB8\uC744 \uAE38\uAC8C \uD3B4\uB294 \uCABD\uC774 \uB9DE\uC544\uC694. \uBB34\uAC8C\uBCF4\uB2E4 \uC790\uC138\uB97C \uBA3C\uC800 \uBCF4\uC138\uC694.",
      rhythm: "\uC624\uC804\uC5D0 \uBA38\uB9AC\uAC00 \uB9D1\uACE0 \uC624\uD6C4\uC5D0 \uCC98\uC9C0\uB294 \uD3B8\uC774\uC5D0\uC694. \uC911\uC694\uD55C \uACB0\uC815\uC740 \uC624\uC804\uC5D0 \uBAB0\uC544\uB450\uC138\uC694."
    },
    \uD654: {
      body: "\uC628\uB3C4\uAC00 \uB0AE\uC544\uC9C0\uBA74 \uAE30\uBD84\uAE4C\uC9C0 \uAC19\uC774 \uAC00\uB77C\uC549\uAE30 \uC26C\uC6B4 \uACB0\uC774\uC5D0\uC694. \uC0AC\uB78C\uACFC \uBE5B\uC744 \uAC00\uAE4C\uC774 \uB450\uB294 \uAC8C \uCEE8\uB514\uC158 \uAD00\uB9AC\uC758 \uD575\uC2EC\uC774\uC5D0\uC694.",
      eat: [
        { name: "\uB530\uB73B\uD55C \uAD6D\uBB3C \uD55C \uADF8\uB987", why: "\uBAB8\uC744 \uB370\uC6B0\uACE0 \uD558\uB8E8\uB97C \uC5EC\uB294 \uCABD\uC774\uC5D0\uC694." },
        { name: "\uB9E4\uCF64\uD55C \uBC18\uCC2C \uACC1\uB4E4\uC778 \uBC25", why: "\uC785\uB9DB\uC774 \uC5C6\uC744 \uB54C \uD55C \uB07C\uB97C \uC0B4\uB9AC\uB294 \uCE74\uB4DC\uC8E0." },
        { name: "\uC0DD\uAC15\uCC28\xB7\uB300\uCD94\uCC28", why: "\uC190\uC774 \uCC28\uAC00\uC6B4 \uB0A0\uC5D0 \uD2B9\uD788 \uD3B8\uD55C \uC628\uB3C4\uC608\uC694." }
      ],
      avoid: ["\uCC2C \uC74C\uB8CC\uB9CC\uC73C\uB85C \uB54C\uC6B0\uAE30", "\uB2A6\uC740 \uBC24 \uCE74\uD398\uC778"],
      hobby: ["\uC0AC\uB78C \uB9CC\uB098\uB294 \uBAA8\uC784 \uD558\uB098 \uC815\uD574\uB450\uAE30", "\uB178\uB798\xB7\uCDA4\uCC98\uB7FC \uBAB8\uC73C\uB85C \uD150\uC158 \uC62C\uB9AC\uAE30", "\uD587\uBCD5 \uB4DC\uB294 \uCC3D\uAC00 \uC790\uB9AC \uD655\uBCF4"],
      sleep: "\uC7A0\uB4E4\uAE30 \uD55C \uC2DC\uAC04 \uC804\uC5D4 \uBC1D\uC740 \uD654\uBA74\uC744 \uB044\uACE0, \uC774\uBD88\uC744 \uD55C \uACB9 \uB354 \uCC59\uAE30\uC138\uC694.",
      workout: "\uC9E7\uAC8C \uC5EC\uB7EC \uBC88, \uB540\uC774 \uC0B4\uC9DD \uB098\uB294 \uC815\uB3C4\uAC00 \uC88B\uC544\uC694. \uC624\uB798 \uBC84\uD2F0\uAE30\uBCF4\uB2E4 \uAE30\uBD84 \uC88B\uAC8C \uB05D\uB0B4\uC138\uC694.",
      rhythm: "\uC624\uC804\uC5D4 \uAD00\uB9DD\uD558\uACE0, \uC624\uD6C4 2~5\uC2DC\uC5D0 \uC2E4\uB825\uC774 \uC81C\uC77C \uC798 \uB098\uC624\uB294 \uD3B8\uC774\uC5D0\uC694."
    },
    \uD1A0: {
      body: "\uC911\uC2EC\uC774 \uD754\uB4E4\uB9AC\uBA74 \uC8FC\uBCC0\uC5D0 \uD729\uC4F8\uB9AC\uAE30 \uC26C\uC6B4 \uACB0\uC774\uC5D0\uC694. \uBA39\uACE0 \uC790\uB294 \uC2DC\uAC04\uC744 \uACE0\uC815\uD558\uB294 \uAC83\uB9CC\uC73C\uB85C \uCEE8\uB514\uC158\uC774 \uD06C\uAC8C \uB2EC\uB77C\uC838\uC694.",
      eat: [
        { name: "\uB4E0\uB4E0\uD55C \uBC25 \uD55C \uB07C, \uC815\uD574\uC9C4 \uC2DC\uAC04\uC5D0", why: "\uC774 \uCCB4\uC9C8\uC740 \uC2DC\uAC04\uC774 \uBC18\uC740 \uBA39\uB294 \uAC83\uBCF4\uB2E4 \uC911\uC694\uD574\uC694." },
        { name: "\uACE0\uAD6C\uB9C8\xB7\uAC10\uC790 \uAC19\uC740 \uBFCC\uB9AC \uCC44\uC18C", why: "\uCC9C\uCC9C\uD788 \uC624\uB798 \uAC00\uB294 \uC5D0\uB108\uC9C0\uAC00 \uB3FC\uC694." },
        { name: "\uB530\uB73B\uD55C \uBCF4\uB9AC\uCC28", why: "\uD558\uB8E8 \uC885\uC77C \uBB3C \uB300\uC2E0 \uB9C8\uC2DC\uAE30 \uC88B\uC740 \uCABD\uC774\uC5D0\uC694." }
      ],
      avoid: ["\uB07C\uB2C8 \uAC70\uB974\uACE0 \uAC04\uC2DD\uC73C\uB85C \uB54C\uC6B0\uAE30", "\uB2A6\uC740 \uBC24 \uC57C\uC2DD"],
      hobby: ["\uC9D1 \uADFC\uCC98 \uC0B0\uCC45 \uCF54\uC2A4 \uB9CC\uB4E4\uAE30", "\uC694\uB9AC\uB098 \uBC18\uCC2C \uBBF8\uB9AC \uD574\uB450\uAE30", "\uC815\uD574\uC9C4 \uC2DC\uAC04\uC5D0 \uD558\uB294 \uC2A4\uD2B8\uB808\uCE6D"],
      sleep: "\uC790\uACE0 \uC77C\uC5B4\uB098\uB294 \uC2DC\uAC04\uC744 \uC8FC\uB9D0\uC5D0\uB3C4 \uD55C \uC2DC\uAC04 \uC548\uC5D0\uC11C\uB9CC \uC720\uC9C0\uD558\uC138\uC694.",
      workout: "\uD558\uCCB4 \uC911\uC2EC\uC758 \uAFB8\uC900\uD55C \uC6B4\uB3D9\uC774 \uB9DE\uC544\uC694. \uBB34\uAC8C\uB97C \uC870\uAE08\uC529 \uB298\uB9AC\uB294 \uBC29\uC2DD\uC774 \uC798 \uBD99\uC5B4\uC694.",
      rhythm: "\uAE30\uBCF5\uC774 \uC801\uC740 \uB300\uC2E0 \uAD7C\uB728\uB294 \uC2DC\uAC04\uB300\uAC00 \uC788\uC5B4\uC694. \uADF8 \uC2DC\uAC04\uC5D4 \uB2E8\uC21C\uD55C \uC77C\uBD80\uD130 \uC2DC\uC791\uD558\uC138\uC694."
    },
    \uAE08: {
      body: "\uB05D\uC744 \uBABB \uB9FA\uACE0 \uBC8C\uC5EC\uB193\uAE30\uB9CC \uD558\uB294 \uACB0\uC774\uC5D0\uC694. \uC815\uB9AC\uD558\uACE0 \uB04A\uB294 \uC2B5\uAD00\uC774 \uBAB8\uC758 \uCEE8\uB514\uC158\uAE4C\uC9C0 \uC0B4\uB824\uC694.",
      eat: [
        { name: "\uB2F4\uBC31\uD55C \uB2E8\uBC31\uC9C8 \uD55C \uC811\uC2DC", why: "\uAD70\uB354\uB354\uAE30 \uC5C6\uC774 \uD544\uC694\uD55C \uAC83\uB9CC \uCC59\uAE30\uB294 \uCABD\uC774\uC5D0\uC694." },
        { name: "\uBB34\xB7\uBC30 \uAC19\uC740 \uC544\uC0AD\uD55C \uCC44\uC18C", why: "\uC785\uC548\uC774 \uAC1C\uC6B4\uD574\uC9C0\uACE0 \uACFC\uC2DD\uC744 \uC904\uC5EC\uC918\uC694." },
        { name: "\uB9D1\uC740 \uCC28", why: "\uB2E8\uB9DB \uC5C6\uC774 \uB118\uAE30\uB294 \uCABD\uC774 \uC798 \uB9DE\uC544\uC694." }
      ],
      avoid: ["\uB2E8 \uAC04\uC2DD \uACC4\uC18D \uC9D1\uC5B4 \uBA39\uAE30", "\uBC24\uC5D0 \uBB34\uAC70\uC6B4 \uC57C\uC2DD"],
      hobby: ["\uCC45\uC0C1\xB7\uC637\uC7A5 \uD55C \uCE78\uC529 \uC815\uB9AC\uD558\uAE30", "\uBC84\uB9AC\uB294 \uB0A0 \uC815\uD574\uB450\uAE30", "\uC9E7\uAC8C \uB05D\uB098\uB294 \uD648\uD2B8"],
      sleep: "\uC7A0\uB4E4\uAE30 \uC804 10\uBD84 \uC815\uB9AC \uC2DC\uAC04\uC774 \uC788\uC73C\uBA74 \uC7A0\uC774 \uBE68\uB9AC \uC640\uC694.",
      workout: "\uC9E7\uACE0 \uC815\uD655\uD558\uAC8C, \uC138\uD2B8 \uC218\uB97C \uC9C0\uD0A4\uB294 \uBC29\uC2DD\uC774 \uB9DE\uC544\uC694. \uB8E8\uD2F4\uC744 \uC9C0\uD0A4\uB294 \uAC83 \uC790\uCCB4\uAC00 \uC131\uACFC\uC608\uC694.",
      rhythm: "\uC624\uC804 \uC9D1\uC911\uC774 \uC88B\uACE0 \uC624\uD6C4\uC5D4 \uD310\uB2E8\uC774 \uAE09\uD574\uC838\uC694. \uC911\uC694\uD55C \uD655\uC778\uC740 \uC624\uC804\uC5D0 \uD558\uC138\uC694."
    },
    \uC218: {
      body: "\uC274 \uB54C\uB97C \uB193\uCCD0 \uBAB8\uC774 \uB9C8\uB974\uAE30 \uC26C\uC6B4 \uACB0\uC774\uC5D0\uC694. \uCC44\uC6B0\uACE0 \uC26C\uB294 \uCABD\uC73C\uB85C \uD558\uB8E8\uB97C \uC9DC\uBA74 \uCEE8\uB514\uC158\uC774 \uD655 \uB2EC\uB77C\uC838\uC694.",
      eat: [
        { name: "\uAD6D\uBB3C \uC788\uB294 \uB530\uB73B\uD55C \uD55C \uB07C", why: "\uBAB8\uC744 \uC801\uC2DC\uACE0 \uB370\uC6B0\uB294 \uCABD\uC774\uC5D0\uC694." },
        { name: "\uAC80\uC740\uCF69\xB7\uBBF8\uC5ED \uAC19\uC740 \uC9D9\uC740 \uC7AC\uB8CC", why: "\uC774 \uCCB4\uC9C8\uC774 \uC88B\uC544\uD558\uB294 \uACB0\uC758 \uC7AC\uB8CC\uC608\uC694." },
        { name: "\uBB3C \uC790\uC8FC \uB9C8\uC2DC\uAE30", why: "\uBAA9\uB9C8\uB984\uC744 \uB2A6\uAC8C \uB290\uB07C\uB294 \uD3B8\uC774\uB77C \uBBF8\uB9AC \uB9C8\uC154\uC57C \uD574\uC694." }
      ],
      avoid: ["\uCE74\uD398\uC778\uC73C\uB85C \uC7A0\uC744 \uBC00\uC5B4\uB0B4\uAE30", "\uBB3C \uB300\uC2E0 \uB2E8 \uC74C\uB8CC"],
      hobby: ["\uD63C\uC790 \uC870\uC6A9\uD788 \uD558\uB294 \uB3C5\uC11C\xB7\uC74C\uC545", "\uBB3C \uAC00\uAE4C\uC6B4 \uACF3 \uAC77\uAE30", "\uC77C\uAE30\uB098 \uAE30\uB85D \uB0A8\uAE30\uAE30"],
      sleep: "\uC790\uB294 \uC2DC\uAC04\uC744 \uB298\uB9AC\uAE30\uBCF4\uB2E4 \uC7A0\uB4E4\uAE30 \uC804 30\uBD84\uC744 \uC870\uC6A9\uD558\uAC8C \uC4F0\uC138\uC694.",
      workout: "\uC218\uC601\uC774\uB098 \uAC77\uAE30\uCC98\uB7FC \uAD00\uC808\uC5D0 \uBD80\uB2F4\uC774 \uC801\uC740 \uCABD\uC774 \uB9DE\uC544\uC694. \uAC15\uB3C4\uBCF4\uB2E4 \uD68C\uBCF5\uC744 \uBA3C\uC800 \uCC59\uAE30\uC138\uC694.",
      rhythm: "\uBC24\uC5D0 \uBA38\uB9AC\uAC00 \uB9D1\uC544\uC9C0\uB294 \uD3B8\uC774\uB77C, \uADF8 \uC2DC\uAC04\uC5D4 \uACB0\uC815\uBCF4\uB2E4 \uC815\uB9AC\uB97C \uC2DC\uD0A4\uB294 \uAC8C \uC88B\uC544\uC694."
    }
  };
  var WELL_STRENGTH = {
    strong: {
      label: "\uAE30\uC6B4\uC774 \uC13C \uD3B8\uC774\uB77C \uBE7C\uC8FC\uB294 \uCABD",
      line: "\uC5D0\uB108\uC9C0\uAC00 \uB118\uCE58\uB294 \uB300\uC2E0 \uC313\uC774\uBA74 \uB2F5\uB2F5\uD574\uC838\uC694. \uC6B4\uB3D9\uC740 \uB540\uC774 \uB098\uAC8C, \uC2DD\uC0AC\uB294 \uAC00\uBCCD\uAC8C, \uC7A0\uC740 \uC2DC\uAC04\uC744 \uC9C0\uD0A4\uB294 \uCABD\uC774 \uADE0\uD615\uC5D0 \uB9DE\uC544\uC694."
    },
    weak: {
      label: "\uAE30\uC6B4\uC774 \uC57D\uD55C \uD3B8\uC774\uB77C \uCC44\uC6B0\uB294 \uCABD",
      line: "\uBB34\uB9AC\uD558\uBA74 \uBC14\uB85C \uD2F0\uAC00 \uB098\uC694. \uC6B4\uB3D9\uC740 \uC9E7\uAC8C, \uC2DD\uC0AC\uB294 \uAC70\uB974\uC9C0 \uC54A\uAC8C, \uC7A0\uC740 30\uBD84 \uB354 \uCC59\uAE30\uB294 \uCABD\uC774 \uADE0\uD615\uC5D0 \uB9DE\uC544\uC694."
    },
    neutral: {
      label: "\uB458 \uB2E4 \uB418\uB294 \uD3B8\uC774\uB77C \uD328\uD134\uC774 \uAD00\uAC74",
      line: "\uCEE8\uB514\uC158 \uD3B8\uCC28\uAC00 \uD070 \uD3B8\uC774\uC5D0\uC694. \uC6B4\uB3D9\xB7\uC2DD\uC0AC\xB7\uC7A0 \uC911 \uD558\uB098\uB9CC \uACE0\uC815\uD574\uB3C4 \uD754\uB4E4\uB9BC\uC774 \uD655 \uC904\uC5B4\uB4E4\uC5B4\uC694."
    }
  };
  var WELL_MEAL_PLAN = {
    \uC544\uCE68: {
      \uBAA9: "\uC0C8\uC2F9 \uCC44\uC18C + \uC0B6\uC740 \uB2EC\uAC40 \uD558\uB098",
      \uD654: "\uB530\uB73B\uD55C \uC8FD \uD55C \uADF8\uB987 + \uC0DD\uAC15\uCC28",
      \uD1A0: "\uD604\uBBF8\uBC25 + \uB41C\uC7A5\uAD6D",
      \uAE08: "\uADF8\uB9AD\uC694\uAC70\uD2B8 + \uACAC\uACFC \uD55C \uC90C",
      \uC218: "\uBBF8\uC5ED\uAD6D + \uBC25 \uBC18 \uACF5\uAE30"
    },
    \uC810\uC2EC: {
      \uBAA9: "\uD604\uBBF8\uBC25 + \uB098\uBB3C \uBC18\uCC2C \uB450 \uAC00\uC9C0",
      \uD654: "\uB9E4\uCF64\uD55C \uAD6D\uBB3C \uC694\uB9AC \uD558\uB098",
      \uD1A0: "\uB4E0\uB4E0\uD55C \uBC31\uBC18, \uCC9C\uCC9C\uD788",
      \uAE08: "\uB2F4\uBC31\uD55C \uB2E8\uBC31\uC9C8 + \uCC44\uC18C",
      \uC218: "\uAD6D\uBB3C \uC788\uB294 \uD55C \uB07C"
    },
    \uC800\uB141: {
      \uBAA9: "\uAC00\uBCCD\uAC8C \uC0D0\uB7EC\uB4DC + \uB450\uBD80",
      \uD654: "\uB530\uB73B\uD55C \uCC0C\uAC1C, \uBC25\uC740 \uC801\uAC8C",
      \uD1A0: "\uC9D1\uBC25 \uD55C \uB07C, \uC2DC\uAC04 \uC9C0\uD0A4\uAE30",
      \uAE08: "\uAC00\uBCCD\uAC8C \uB2E8\uBC31\uC9C8 \uC704\uC8FC",
      \uC218: "\uB530\uB73B\uD55C \uAD6D\uBB3C, \uB2A6\uC9C0 \uC54A\uAC8C"
    }
  };
  var DAILY_ELEMENT = {
    \uBAA9: {
      name: "\uB098\uBB34",
      line: "\uC0C8\uB85C \uC2DC\uC791\uD558\uB294 \uCABD\uC73C\uB85C \uAE30\uC6B4\uC774 \uBED7\uB294 \uB0A0\uC774\uC5D0\uC694. \uBBF8\uB904\uB454 \uC2DC\uC791 \uD558\uB098\uB97C \uC624\uB298 \uAEBC\uB0B4\uBA74 \uC798 \uBD99\uC5B4\uC694.",
      dish: "\uC0C8\uC2F9 \uCC44\uC18C\uB098 \uCD08\uB85D \uC78E\uC744 \uD55C \uC90C \uB354",
      avoid: "\uC544\uCE68\uC744 \uAD76\uACE0 \uCEE4\uD53C\uB85C \uBC84\uD2F0\uAE30",
      activity: "10\uBD84\uC774\uB77C\uB3C4 \uBC16\uC744 \uAC78\uC5B4 \uBAB8\uC744 \uAE38\uAC8C \uD3B4\uAE30",
      sleep: "\uB0B4\uC77C \uD560 \uC77C \uD558\uB098\uB9CC \uC801\uC5B4\uB450\uACE0 \uB215\uAE30"
    },
    \uD654: {
      name: "\uBD88",
      line: "\uB4DC\uB7EC\uB0B4\uACE0 \uB370\uC6B0\uB294 \uCABD\uC73C\uB85C \uAE30\uC6B4\uC774 \uC624\uB974\uB294 \uB0A0\uC774\uC5D0\uC694. \uC0AC\uB78C\uC744 \uB9CC\uB098\uACE0 \uB9D0\uC744 \uAEBC\uB0B4\uAE30 \uC88B\uC544\uC694.",
      dish: "\uB530\uB73B\uD55C \uAD6D\uBB3C\uC774\uB098 \uB9E4\uCF64\uD55C \uBC18\uCC2C \uD55C \uAC00\uC9C0",
      avoid: "\uCC2C \uC74C\uB8CC\uB85C \uB07C\uB2C8 \uB54C\uC6B0\uAE30",
      activity: "\uD587\uBCD5 \uD55C \uBC88 \uCB10\uACE0 \uBAB8\uC744 \uAC00\uBCCD\uAC8C \uB370\uC6B0\uAE30",
      sleep: "\uC7A0\uB4E4\uAE30 \uD55C \uC2DC\uAC04 \uC804 \uD654\uBA74 \uB044\uAE30"
    },
    \uD1A0: {
      name: "\uD759",
      line: "\uC911\uC2EC\uC744 \uC7A1\uACE0 \uBC84\uD2F0\uB294 \uCABD\uC73C\uB85C \uAE30\uC6B4\uC774 \uAC00\uB77C\uC549\uB294 \uB0A0\uC774\uC5D0\uC694. \uC18D\uB3C4\uB97C \uC904\uC774\uBA74 \uC624\uD788\uB824 \uC548\uC815\uB3FC\uC694.",
      dish: "\uACE0\uAD6C\uB9C8\xB7\uAC10\uC790 \uAC19\uC740 \uBFCC\uB9AC \uCC44\uC18C \uD55C \uC870\uAC01",
      avoid: "\uB07C\uB2C8 \uC2DC\uAC04\uC744 \uBC00\uACE0 \uC57C\uC2DD\uC73C\uB85C \uCC44\uC6B0\uAE30",
      activity: "\uC815\uD574\uC9C4 \uC2DC\uAC04\uC5D0 \uBC25 \uBA39\uACE0 \uB3D9\uB124 \uD55C \uBC14\uD034",
      sleep: "\uC790\uB294 \uC2DC\uAC04\uC744 \uD3C9\uC18C\uBCF4\uB2E4 30\uBD84 \uC55E\uB2F9\uAE30\uAE30"
    },
    \uAE08: {
      name: "\uC1E0",
      line: "\uC815\uB9AC\uD558\uACE0 \uB04A\uB294 \uCABD\uC73C\uB85C \uAE30\uC6B4\uC774 \uC11C\uB294 \uB0A0\uC774\uC5D0\uC694. \uBBF8\uB904\uB454 \uB9C8\uBB34\uB9AC\uC5D0 \uC190\uB300\uBA74 \uC798 \uD480\uB824\uC694.",
      dish: "\uB2F4\uBC31\uD55C \uB2E8\uBC31\uC9C8\uC774\uB098 \uC544\uC0AD\uD55C \uCC44\uC18C",
      avoid: "\uB2E8 \uAC04\uC2DD\uC744 \uACC4\uC18D \uC9D1\uC5B4 \uBA39\uAE30",
      activity: "\uCC45\uC0C1 \uD55C \uCE78\uC774\uB098 \uC11C\uB78D \uD558\uB098 \uC815\uB9AC\uD558\uAE30",
      sleep: "\uB0B4\uC77C \uC785\uC744 \uC637\uACFC \uAC00\uBC29\uC744 \uBBF8\uB9AC \uC138\uD305\uD558\uAE30"
    },
    \uC218: {
      name: "\uBB3C",
      line: "\uC77D\uACE0 \uC2A4\uBA70\uB4DC\uB294 \uCABD\uC73C\uB85C \uAE30\uC6B4\uC774 \uD750\uB974\uB294 \uB0A0\uC774\uC5D0\uC694. \uC870\uC6A9\uD788 \uC815\uB9AC\uD558\uACE0 \uC26C\uB294 \uCABD\uC774 \uB9DE\uC544\uC694.",
      dish: "\uB530\uB73B\uD55C \uAD6D\uBB3C\uC774\uB098 \uC9D9\uC740 \uC7AC\uB8CC \uD55C \uAC00\uC9C0",
      avoid: "\uCE74\uD398\uC778\uC73C\uB85C \uC7A0\uC744 \uBC00\uC5B4\uB0B4\uAE30",
      activity: "\uD63C\uC790 \uC870\uC6A9\uD788 \uAC77\uAC70\uB098 \uBB3C \uD55C \uC794 \uC790\uC8FC \uB9C8\uC2DC\uAE30",
      sleep: "\uC7A0\uB4E4\uAE30 \uC804 30\uBD84\uC740 \uC870\uC6A9\uD55C \uC2DC\uAC04\uC73C\uB85C \uBE44\uC6CC\uB450\uAE30"
    }
  };
  var DAILY_BRANCH = {
    \uBAA9: { line: "\uB4A4\uC5D0\uC11C \uC0C8 \uAE30\uC6B4\uC744 \uBC00\uC5B4\uC918\uC11C \uC2DC\uC791\uC774 \uC870\uAE08 \uB354 \uC798 \uBD99\uB294 \uB0A0\uC774\uC5D0\uC694.", dish: "\uC0C8\uC2F9\uC774\uB098 \uC78E\uCC44\uC18C \uD55C \uC90C", activity: "\uCC3D\uAC00\uC5D0\uC11C 5\uBD84 \uC2A4\uD2B8\uB808\uCE6D" },
    \uD654: { line: "\uB4A4\uC5D0\uC11C \uC628\uB3C4\uB97C \uC62C\uB824\uC918\uC11C \uB9D0\uACFC \uD45C\uC815\uC774 \uBC1D\uC544\uC9C0\uB294 \uB0A0\uC774\uC5D0\uC694.", dish: "\uB530\uB73B\uD55C \uCC28 \uD55C \uC794", activity: "\uD587\uBCD5 \uC544\uB798 5\uBD84 \uAC77\uAE30" },
    \uD1A0: { line: "\uB4A4\uC5D0\uC11C \uBB34\uAC8C\uB97C \uC7A1\uC544\uC918\uC11C \uAE09\uD55C \uACB0\uC815\uC744 \uD55C \uBC88 \uB2A6\uCD94\uAC8C \uB3FC\uC694.", dish: "\uACE0\uAD6C\uB9C8 \uD55C \uC870\uAC01", activity: "\uC2DD\uD6C4 10\uBD84 \uAC77\uAE30" },
    \uAE08: { line: "\uB4A4\uC5D0\uC11C \uC120\uC744 \uADF8\uC5B4\uC918\uC11C \uC815\uB9AC\uD558\uACE0 \uB04A\uAE30 \uC88B\uC740 \uB0A0\uC774\uC5D0\uC694.", dish: "\uC544\uC0AD\uD55C \uCC44\uC18C \uD55C \uC811\uC2DC", activity: "\uCC45\uC0C1 5\uBD84 \uC815\uB9AC" },
    \uC218: { line: "\uB4A4\uC5D0\uC11C \uB9C8\uC74C\uC744 \uAC00\uB77C\uC549\uD600\uC918\uC11C \uD63C\uC790 \uC815\uB9AC\uD558\uAE30 \uC88B\uC740 \uB0A0\uC774\uC5D0\uC694.", dish: "\uBB3C \uD55C \uCEF5 \uB354", activity: "\uC870\uC6A9\uD788 5\uBD84 \uB208 \uAC10\uACE0 \uC26C\uAE30" }
  };
  var DAILY_RELATION = {
    in: {
      label: "\uC624\uB298 \uAE30\uC6B4\uC774 \uB098\uB97C \uCC44\uC6CC\uC694",
      line: "\uC624\uB298 \uB4E4\uC5B4\uC628 \uAE30\uC6B4\uC774 \uB0B4 \uCABD\uC73C\uB85C \uB4E4\uC5B4\uC640\uC694. \uBA39\uB294 \uAC83\uB3C4 \uC6C0\uC9C1\uC784\uB3C4 \uBB34\uB9AC \uC5C6\uC774 \uBC1B\uC544\uB4E4\uC5EC\uC9C0\uB294 \uB0A0\uC774\uB2C8, \uD3C9\uC18C\uBCF4\uB2E4 \uC870\uAE08 \uB354 \uCC59\uACA8\uB3C4 \uAD1C\uCC2E\uC544\uC694."
    },
    out: {
      label: "\uB0B4 \uAE30\uC6B4\uC774 \uBC16\uC73C\uB85C \uB098\uAC00\uC694",
      line: "\uC624\uB298\uC740 \uB0B4 \uAE30\uC6B4\uC774 \uBC16\uC73C\uB85C \uB098\uAC00\uB294 \uB0A0\uC774\uC5D0\uC694. \uC798 \uB418\uB294\uB370 \uC800\uB141\uC5D0 \uD145 \uBE44\uAE30 \uC26C\uC6B0\uB2C8, \uC810\uC2EC\uC744 \uB4E0\uB4E0\uD788 \uBA39\uACE0 \uC911\uAC04\uC5D0 \uD55C \uBC88 \uB04A\uC5B4 \uC26C\uC138\uC694."
    },
    same: {
      label: "\uAC19\uC740 \uACB0\uC774 \uACB9\uCCD0\uC694",
      line: "\uAC19\uC740 \uACB0\uC758 \uAE30\uC6B4\uC774 \uACB9\uCE58\uB294 \uB0A0\uC774\uC5D0\uC694. \uC775\uC219\uD55C \uB8E8\uD2F4\uC744 \uADF8\uB300\uB85C \uC9C0\uD0A4\uB294 \uAC8C \uC81C\uC77C \uD3B8\uD574\uC694. \uC0C8\uB85C\uC6B4 \uAC78 \uC5B9\uC73C\uBA74 \uBAB8\uC774 \uBA3C\uC800 \uB180\uB77C\uC694."
    },
    press: {
      label: "\uC624\uB298 \uAE30\uC6B4\uC774 \uB098\uB97C \uB20C\uB7EC\uC694",
      line: "\uC624\uB298 \uAE30\uC6B4\uC774 \uB098\uB97C \uB204\uB974\uB294 \uCABD\uC774\uC5D0\uC694. \uBB34\uB9AC\uD558\uAC8C \uBC00\uBA74 \uD53C\uACE4\uB9CC \uB0A8\uC73C\uB2C8, \uC2DD\uC0AC\uC640 \uC7A0\uC744 \uD3C9\uC18C\uBCF4\uB2E4 \uC870\uAE08 \uB354 \uCC59\uAE30\uC138\uC694."
    },
    push: {
      label: "\uB0B4\uAC00 \uC624\uB298 \uAE30\uC6B4\uC744 \uB20C\uB7EC\uC694",
      line: "\uB0B4\uAC00 \uC624\uB298 \uAE30\uC6B4\uC744 \uB204\uB974\uB294 \uB0A0\uC774\uC5D0\uC694. \uACB0\uC815\uC740 \uB418\uB294\uB370 \uBAB8\uC774 \uB530\uB77C\uC624\uAE30 \uC5B4\uB824\uC6B0\uB2C8, \uC6C0\uC9C1\uC784\uC744 \uC904\uC774\uACE0 \uC218\uBD84\uC744 \uBA3C\uC800 \uCC59\uAE30\uC138\uC694."
    }
  };
  var DAILY_TIER = {
    good: {
      label: "\uBAB8\uC774 \uBC1B\uC544\uC8FC\uB294 \uB0A0",
      line: "\uD3C9\uC18C \uD558\uB358 \uB8E8\uD2F4\uC744 \uC870\uAE08 \uB298\uB824\uB3C4 \uAD1C\uCC2E\uC740 \uB0A0\uC774\uC5D0\uC694. \uB2E4\uB9CC \uB298\uB9B0 \uB9CC\uD07C \uC800\uB141\uC5D0 \uC26C\uB294 \uC2DC\uAC04\uC744 \uAF2D \uB0A8\uAE30\uC138\uC694.",
      sleep: "\uC544\uCE68\uC740 10\uBD84 \uC77C\uCC0D \uC77C\uC5B4\uB098 \uBCF4\uC138\uC694."
    },
    flat: {
      label: "\uBB34\uB09C\uD558\uAC8C \uAC00\uB294 \uB0A0",
      line: "\uD06C\uAC8C \uBC14\uAFB8\uC9C0 \uB9D0\uACE0 \uD558\uB358 \uB300\uB85C \uAC00\uB294 \uAC8C \uB9DE\uC544\uC694. \uBB3C \uD55C \uC794\uACFC \uC9E7\uC740 \uC0B0\uCC45\uB9CC \uB354\uD574\uB3C4 \uCDA9\uBD84\uD574\uC694.",
      sleep: "\uB215\uB294 \uC2DC\uAC04\uC744 30\uBD84 \uC548\uC5D0\uC11C\uB9CC \uC720\uC9C0\uD558\uC138\uC694."
    },
    low: {
      label: "\uBAB8\uC774 \uBA3C\uC800 \uC9C0\uCE58\uB294 \uB0A0",
      line: "\uD3C9\uC18C\uBCF4\uB2E4 \uD798\uC774 \uB35C \uB098\uB294 \uB0A0\uC774\uC5D0\uC694. \uC77C\uC815 \uD558\uB098\uB294 \uBE44\uC6B0\uACE0, \uBA39\uB294 \uAC83\uC740 \uB530\uB73B\uD558\uACE0 \uBD80\uB4DC\uB7EC\uC6B4 \uCABD\uC73C\uB85C \uACE0\uB974\uC138\uC694.",
      sleep: "\uC624\uB298\uC740 30\uBD84 \uB354 \uC790\uB294 \uCABD\uC774 \uB098\uC544\uC694. \uB300\uC2E0 \uC7A0\uB4E4\uAE30 \uC804 \uD654\uBA74\uC740 \uB044\uC138\uC694."
    }
  };

  // src/core/wellbeing.js
  function relationKeyOf(todayEl, myEl) {
    if (!todayEl || !myEl) return "same";
    if (todayEl === myEl) return "same";
    if (GENERATES[todayEl] === myEl) return "in";
    if (GENERATES[myEl] === todayEl) return "out";
    if (CONTROLS[todayEl] === myEl) return "press";
    if (CONTROLS[myEl] === todayEl) return "push";
    return "same";
  }
  function buildWellbeing(me2, adv, iljin = null, date = /* @__PURE__ */ new Date()) {
    var _a;
    if (!me2) return null;
    const lack = me2.lacking || "\uC218";
    const yong = adv && adv.ok ? adv.yongsin.element : "";
    const target = yong || lack;
    const info = WELL_ELEMENT[target] || WELL_ELEMENT.\uC218;
    const strengthKey = adv && adv.ok ? adv.strength : "neutral";
    const strength = WELL_STRENGTH[strengthKey] || WELL_STRENGTH.neutral;
    const todayEl = iljin ? iljin.stemElement : "";
    const branchEl = iljin ? iljin.branchElement : "";
    const dEl = DAILY_ELEMENT[todayEl] || null;
    const dBranch = DAILY_BRANCH[branchEl] || null;
    const relKey = relationKeyOf(todayEl, me2.dayElement);
    const rel = DAILY_RELATION[relKey] || DAILY_RELATION.same;
    const tier = iljin ? todayScore(me2, iljin).tier : "flat";
    const dt = DAILY_TIER[tier] || DAILY_TIER.flat;
    const SLOT = { \uBAA9: 0, \uD654: 1, \uD1A0: 1, \uAE08: 2, \uC218: 0 };
    const slotIdx = (_a = SLOT[branchEl]) != null ? _a : 1;
    const meals = Object.entries(WELL_MEAL_PLAN).map(([when, table], i2) => {
      const base2 = table[target] || "";
      const extra = i2 === slotIdx && dEl ? [dEl.dish, dBranch ? dBranch.dish : ""].filter(Boolean).join(" + ") : "";
      return { when, menu: extra ? `${base2} + ${extra}` : base2, base: base2, extra };
    });
    const avoid = dEl ? [dEl.avoid, ...info.avoid.slice(0, 1)] : info.avoid.slice(0, 2);
    const activity = dEl ? [dEl.activity, dBranch ? dBranch.activity : "", info.hobby[0]].filter(Boolean) : info.hobby;
    const sleep = dEl ? `${info.sleep} ${dt.sleep}` : info.sleep;
    const conditionLine = dEl ? `${dt.line} ${dBranch ? dBranch.line : ""}` : dt.line;
    return {
      element: target,
      label: ELEMENT_LABEL[target] || target,
      color: ELEMENT_COLOR[target],
      soft: ELEMENT_SOFT[target],
      from: yong ? "yongsin" : "lack",
      body: info.body,
      meals,
      eat: info.eat,
      avoid,
      activity,
      hobby: info.hobby,
      sleep,
      workout: info.workout,
      rhythm: info.rhythm,
      strength: {
        key: strengthKey,
        label: strength.label,
        line: strength.line
      },
      today: {
        date: iljin ? iljin.date : "",
        dateLabel: `${date.getMonth() + 1}\uC6D4 ${date.getDate()}\uC77C`,
        element: todayEl,
        label: dEl ? `${dEl.name} \uAE30\uC6B4` : "",
        line: dEl ? dEl.line : "",
        branchElement: branchEl,
        branchLabel: branchEl ? `${ELEMENT_LABEL[branchEl]} \uAE30\uC6B4` : "",
        branchLine: dBranch ? dBranch.line : "",
        relation: { key: relKey, label: rel.label, line: rel.line },
        tier,
        condition: { label: dt.label, line: conditionLine },
        dish: dEl ? dEl.dish : "",
        avoid: dEl ? dEl.avoid : "",
        activity: dEl ? dEl.activity : "",
        header: `${ELEMENT_LABEL[target]} \uCCB4\uC9C8 + \uC624\uB298 ${dEl ? dEl.name : ""} \uAE30\uC6B4`
      }
    };
  }

  // src/core/calendarMonth.js
  var BRANCH_ADJ2 = { \uC721\uD569: 8, \uC0BC\uD569: 7, \uBC18\uD569: 4, \uD569: 5, \uBB34\uAD00: 0, \uD574: -3, \uD30C: -4, \uD615: -6, \uCDA9: -9 };
  function isoOf(y2, m2, d2) {
    return `${y2}-${String(m2).padStart(2, "0")}-${String(d2).padStart(2, "0")}`;
  }
  function dayOf(me2, date) {
    const iljin = computeTodayIljin(date);
    const t2 = todayScore(me2, iljin);
    const level = levelOf(t2.score);
    const seed = `${me2.key}|${iljin.date}`;
    return {
      date: iljin.date,
      day: date.getDate(),
      month: date.getMonth() + 1,
      iljin,
      iljinLabel: `${iljin.stem}${iljin.branch}\uC77C`,
      elementLabel: `${iljin.stemElement}`,
      relKey: t2.key,
      branchRel: t2.branchRel,
      score: t2.score,
      level,
      levelWord: DAY_LEVEL[level].word,
      line: pick(DAY_LINE[level], `${seed}|day`),
      decision: DECISION[decisionOf(t2.score) === "O" ? "good" : decisionOf(t2.score) === "\u25B3" ? "normal" : "caution"],
      relLine: REL_LINE[t2.key] || REL_LINE.same
    };
  }
  function buildMonth(me2, year, month) {
    const first = new Date(year, month - 1, 1);
    const last = new Date(year, month, 0);
    const days = last.getDate();
    const startDow = first.getDay();
    const todayIso = isoOf((/* @__PURE__ */ new Date()).getFullYear(), (/* @__PURE__ */ new Date()).getMonth() + 1, (/* @__PURE__ */ new Date()).getDate());
    const cells = [];
    for (let i2 = 0; i2 < startDow; i2 += 1) cells.push({ blank: true, key: `b${i2}` });
    const rows2 = [];
    let good = 0;
    let caution = 0;
    for (let d2 = 1; d2 <= days; d2 += 1) {
      const date = new Date(year, month - 1, d2);
      const info = dayOf(me2, date);
      if (info.level === "good") good += 1;
      if (info.level === "bad" || info.level === "caution") caution += 1;
      cells.push({
        key: info.date,
        date: info.date,
        day: d2,
        level: info.level,
        isToday: info.date === todayIso,
        iljin: info.iljinLabel
      });
    }
    while (cells.length % 7 !== 0) cells.push({ blank: true, key: `e${cells.length}` });
    for (let i2 = 0; i2 < cells.length; i2 += 7) rows2.push(cells.slice(i2, i2 + 7));
    const monthLevel = good >= 12 ? "good" : caution >= 15 ? "caution" : "normal";
    return {
      year,
      month,
      label: `${year}\uB144 ${month}\uC6D4`,
      head: WEEK_HEAD,
      rows: rows2,
      good,
      caution,
      monthLevel,
      monthLine: MONTH_LINE[monthLevel]
    };
  }
  function buildYearChips(me2, year) {
    var _a;
    const out = [];
    for (let m2 = 1; m2 <= 12; m2 += 1) {
      const mid = new Date(year, m2 - 1, 15);
      const flow = computeFlow(me2, mid);
      const piece = flow.month;
      const rel = elementRelation(piece.stemElement, me2.dayElement);
      const br = branchRelation(piece.branch, me2.dayBranch);
      let s2 = 66;
      s2 += rel.type === "\uC0DD" ? rel.direction === "theirsToMine" ? 12 : 8 : rel.type === "\uBE44" ? 4 : -8;
      s2 += (_a = BRANCH_ADJ2[br]) != null ? _a : 0;
      const level = levelOf(s2);
      out.push({
        month: m2,
        label: `${m2}\uC6D4`,
        level,
        word: MONTH_CHIP[level === "bad" ? "caution" : level],
        pillar: piece.pillar,
        stemGod: piece.stemGod,
        score: Math.max(30, Math.min(96, s2))
      });
    }
    return out;
  }

  // src/content/samples.js
  var SAMPLE_PEOPLE = [
    {
      key: "coworker",
      name: "\uAE40\uB300\uB9AC",
      role: "\uC9C1\uC7A5 \uB3D9\uB8CC",
      birth: "1990-07-02",
      gender: "M",
      line: "\uC5C5\uBB34 \uD1A4\uC774 \uC5B4\uB514\uC11C \uB9DE\uACE0 \uC5B4\uB514\uC11C \uC5B4\uAE0B\uB098\uB294\uC9C0 \uBCFC \uC218 \uC788\uC5B4\uC694"
    },
    {
      key: "friend",
      name: "\uD558\uC740",
      role: "\uCE5C\uD55C \uCE5C\uAD6C",
      birth: "1996-05-12",
      gender: "F",
      line: "\uC624\uB798 \uD3B8\uD55C \uC0AC\uC774\uAC00 \uC5B4\uB290 \uC9C0\uC810\uC5D0\uC11C \uC11C\uC6B4\uD574\uC9C0\uB294\uC9C0 \uBCFC \uC218 \uC788\uC5B4\uC694"
    }
  ];
  function sampleByKey(key) {
    return SAMPLE_PEOPLE.find((s2) => s2.key === key) || null;
  }

  // src/content/trust.js
  var CALM = {
    calendar: "\uD2B9\uC815 \uC0AC\uAC74\uC744 \uC608\uC5B8\uD558\uB294 \uAC8C \uC544\uB2C8\uC5D0\uC694. \uCEE8\uB514\uC158\uACFC \uB9D0\uC2E4\uC218\uB9CC \uCC59\uAE30\uBA74 \uB418\uB294 \uB0A0\uC774\uC5D0\uC694.",
    pair: "\uC774 \uC0AC\uB78C\uACFC \uC548 \uB9DE\uB294\uB2E4\uB294 \uB73B\uC774 \uC544\uB2C8\uC5D0\uC694. \uC624\uB298 \uD558\uB8E8 \uB9D0\uACFC \uAE30\uC6B4\uB9CC \uC870\uC2EC\uD558\uBA74 \uB418\uB294 \uB0A0\uC774\uC5D0\uC694.",
    friction: "\uBD80\uB52A\uD788\uB294 \uC9C0\uC810\uC774 \uC788\uB2E4\uB294 \uB73B\uC774\uC9C0, \uC548 \uB9DE\uB294 \uC0AC\uC774\uB77C\uB294 \uB73B\uC740 \uC544\uB2C8\uC5D0\uC694.",
    score: "\uC810\uC218\uAC00 \uB0AE\uB2E4\uB294 \uAC74 \uB178\uB825\uD574\uB3C4 \uC548 \uB41C\uB2E4\uB294 \uB73B\uC774 \uC544\uB2C8\uB77C, \uC624\uB298 \uC190\uC774 \uB354 \uAC00\uB294 \uB0A0\uC774\uB77C\uB294 \uB73B\uC774\uC5D0\uC694."
  };
  var DAY_CHECK = {
    bad: ["\uC911\uC694\uD55C \uD655\uB2F5\uC740 \uD558\uB8E8 \uBBF8\uB8E8\uAE30", "\uD070 \uACB0\uC81C\uB294 \uB0B4\uC77C\uB85C \uB118\uAE30\uAE30", "\uC608\uBBFC\uD55C \uC598\uAE30\uB294 \uC624\uB298 \uAEBC\uB0B4\uC9C0 \uC54A\uAE30"],
    caution: ["\uB2F5\uC7A5\uC740 \uD55C \uBC15\uC790 \uB2A6\uAC8C \uBCF4\uB0B4\uAE30", "\uC57D\uC18D\uC740 \uD558\uB098\uB9CC \uB0A8\uAE30\uAE30", "\uD53C\uACE4\uD558\uBA74 \uBA3C\uC800 \uC790\uB9AC\uC5D0\uC11C \uC77C\uC5B4\uB098\uAE30"]
  };

  // src/ui/dom.js
  var $2 = (sel, root = document) => root.querySelector(sel);
  function esc(str = "") {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function birthLabel(p3) {
    if (!(p3 == null ? void 0 : p3.birth)) return "";
    const [y2, m2, d2] = p3.birth.split("-");
    const t2 = p3.time ? ` ${p3.time}` : "";
    const lunar = p3.cal === "lunar" ? `\uC74C\uB825 ${p3.leap ? "\uC724\uB2EC " : ""}` : "";
    return `${lunar}${y2}.${m2}.${d2}${t2}`;
  }
  function initials(name = "") {
    const s2 = String(name).trim();
    return Array.from(s2)[0] || "\xB7";
  }
  var toastTimer = null;
  function toast(msg, opts = {}) {
    let node = $2("#toast");
    if (!node) {
      node = document.createElement("div");
      node.id = "toast";
      node.className = "toast";
      node.setAttribute("role", "status");
      node.setAttribute("aria-live", "polite");
      document.body.appendChild(node);
    }
    const inSheet = Boolean(document.querySelector("#sheet-root .sheet-wrap.on"));
    node.classList.toggle("toast-sheet", inSheet);
    const arcOn = Boolean(document.querySelector("#pt-arcbar.on"));
    node.classList.toggle("toast-arc", !inSheet && arcOn);
    node.textContent = msg;
    node.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.classList.remove("on"), opts.ms || (inSheet ? 2800 : 2200));
    return node;
  }
  function todayLabel(date = /* @__PURE__ */ new Date()) {
    const days = ["\uC77C", "\uC6D4", "\uD654", "\uC218", "\uBAA9", "\uAE08", "\uD1A0"];
    return `${date.getMonth() + 1}\uC6D4 ${date.getDate()}\uC77C ${days[date.getDay()]}\uC694\uC77C`;
  }
  function copyText(text) {
    var _a;
    if ((_a = navigator.clipboard) == null ? void 0 : _a.writeText) {
      return navigator.clipboard.writeText(text).then(() => true).catch(() => fallbackCopy(text));
    }
    return Promise.resolve(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e2) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }
  function base64UrlEncode(obj) {
    const json = JSON.stringify(obj);
    const b64 = btoa(unescape(encodeURIComponent(json)));
    return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function base64UrlDecode(str) {
    try {
      const b64 = str.replace(/-/g, "+").replace(/_/g, "/");
      const pad = b64.length % 4 ? "=".repeat(4 - b64.length % 4) : "";
      return JSON.parse(decodeURIComponent(escape(atob(b64 + pad))));
    } catch (e2) {
      return null;
    }
  }
  var APP_VERSION = "13.1.0";
  function inviteUrl(payload) {
    const base2 = location.protocol === "file:" ? location.href.split(/[?#]/)[0] : `${location.origin}${location.pathname}`;
    return `${base2}?invite=${base64UrlEncode(payload)}&v=${APP_VERSION}`;
  }
  function hasInviteParam() {
    try {
      if (new URLSearchParams(location.search).has("invite")) return true;
    } catch (e2) {
    }
    return /[?&#]invite=/.test(`${location.search}${location.hash}`);
  }
  function readInvite() {
    const q3 = new URLSearchParams(location.search).get("invite");
    if (q3) return base64UrlDecode(q3);
    const hash = location.hash.match(/invite=([^&]+)/);
    if (hash) return base64UrlDecode(hash[1]);
    return null;
  }

  // src/ui/evidence.js
  var el = (e2) => ELEMENT_LABEL[e2] || e2 || "";
  var esc2 = (t2) => esc(String(t2 == null ? "" : t2));
  function rowsHtml(rows2) {
    return `<div class="brows why-rows">${rows2.filter((r2) => r2 && r2.v).map((r2) => `<div class="brow"><span class="br-k">${esc2(r2.k)}</span><span class="br-v">${esc2(r2.v)}</span></div>`).join("")}</div>`;
  }
  function baseRows(app2) {
    var _a;
    const sd = app2.sajuDetail;
    const rows2 = [];
    if (!sd) return rows2;
    const day = sd.pillars.find((p3) => p3.isDay);
    if (day) {
      rows2.push({ k: "\uB0B4 \uC77C\uAC04", v: `${day.stem}(${day.stemHanja}) \xB7 ${el(day.stemElement)} \u2014 \uB098\uB97C \uB73B\uD558\uB294 \uAE00\uC790` });
      rows2.push({ k: "\uB0B4 \uC77C\uC8FC", v: `${day.stem}${day.branch}\uC77C \xB7 \uC544\uB798 \uAE00\uC790 ${day.branch}(${day.branchHanja}) ${el(day.branchElement)}` });
    }
    const pillarsText = sd.pillars.slice().reverse().map((p3) => `${p3.label.replace("\uC8FC", "")} ${p3.stem}${p3.branch}`).join(" \xB7 ");
    rows2.push({ k: "\uB124 \uAE30\uB465", v: sd.hasHour ? pillarsText : `${pillarsText} (\uC2DC\uAC04 \uBBF8\uC0C1 \u2014 \uC2DC\uC8FC \uC5C6\uC74C)` });
    rows2.push({ k: "\uAC15\uC57D\xB7\uACA9", v: `${sd.strength.plain}${sd.strength.label ? ` (${sd.strength.label})` : ""} \xB7 ${sd.geukguk.name}` });
    const dist = sd.bars.map((b2) => `${b2.label} ${b2.n}`).join(" \xB7 ");
    rows2.push({ k: "\uC624\uD589 \uAC1C\uC218", v: dist });
    const gods = [...sd.godBars].sort((a2, b2) => b2.n - a2.n).slice(0, 2).map((g2) => `${g2.label} ${g2.pct}%`).join(" \xB7 ");
    rows2.push({ k: "\uC2ED\uC131 \uBD84\uD3EC", v: `${gods} (\uAE30\uC900: \uC77C\uAC04 ${sd.stem})` });
    const rel = (sd.relations || []).map((r2) => r2.text).join(" \xB7 ");
    rows2.push({ k: "\uAE30\uB465 \uC0AC\uC774", v: rel || "\uD569\xB7\uCDA9\uC774 \uB418\uB294 \uC870\uD569\uC774 \uC5C6\uC5B4\uC694" });
    if ((_a = sd.yongsin) == null ? void 0 : _a.element) rows2.push({ k: "\uC0B4\uB9AC\uB294 \uAE30\uC6B4", v: `${el(sd.yongsin.element)} \u2014 ${sd.yongsin.why || ""}`.trim() });
    return rows2;
  }
  function todayRows(app2) {
    var _a, _b;
    const t2 = app2.today;
    const s2 = app2.self;
    const rows2 = [];
    if (!t2) return rows2;
    rows2.push({ k: "\uC624\uB298 \uC77C\uC9C4", v: `${t2.stem}${t2.branch}\uC77C \xB7 \uC704 ${t2.stem}(${el(t2.stemElement)}) \xB7 \uC544\uB798 ${t2.branch}(${el(t2.branchElement)})` });
    if (s2 == null ? void 0 : s2.balance) rows2.push({ k: "\uC624\uB298 \uCEE8\uB514\uC158", v: `${s2.balance.label || ""} ${s2.balance.tip || ""}`.trim() });
    const relLabel = (_b = (_a = app2.todayHub) == null ? void 0 : _a.summary) == null ? void 0 : _b.decision;
    if (relLabel) rows2.push({ k: "\uC624\uB298 \uACB0\uC815 \uC2E0\uD638", v: `${relLabel.code} ${relLabel.label} \u2014 ${relLabel.why}` });
    return rows2;
  }
  function calcBasis(me2 = {}) {
    const cal = me2.cal === "lunar" ? me2.leap ? "\uC74C\uB825 \uC724\uB2EC" : "\uC74C\uB825" : "\uC591\uB825";
    const time = me2.time ? "\uCD9C\uC0DD\uC2DC\uAC04 \uBC18\uC601" : "\uCD9C\uC0DD\uC2DC\uAC04 \uBBF8\uC0C1";
    return `${cal} \xB7 24\uC808\uAE30 \uAE30\uC900 \xB7 ${time}`;
  }
  function evidenceRows(app2, key = "today-1") {
    var _a, _b, _c, _d, _e2, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r;
    const sd = app2.sajuDetail;
    const me2 = app2.state.me || {};
    const t2 = app2.today;
    const pair2 = app2.pair;
    const extra = [];
    switch (key) {
      case "today-1":
        extra.push({
          k: "\uC9C0\uC218 \uACC4\uC0B0",
          v: `\uC624\uB298 \uCC9C\uAC04 ${t2 == null ? void 0 : t2.stem}(${el(t2 == null ? void 0 : t2.stemElement)})\uACFC \uB0B4 \uC77C\uAC04 ${sd == null ? void 0 : sd.stem}(${el(sd == null ? void 0 : sd.dayElement)})\uC758 \uAD00\uACC4\uB97C \uBA3C\uC800 \uBCF4\uACE0, \uB0B4 \uC77C\uC9C0 ${(_b = (_a = sd == null ? void 0 : sd.pillars) == null ? void 0 : _a.find((p3) => p3.isDay)) == null ? void 0 : _b.branch}\uACFC \uC624\uB298 \uC9C0\uC9C0 ${t2 == null ? void 0 : t2.branch}\uC758 \uD569\xB7\uCDA9\uC744 \uB354\uD588\uC5B4\uC694.`
        });
        break;
      case "today-2":
        extra.push({
          k: "\uC65C \uC774 \uC2E4\uC218",
          v: `\uC624\uB298 \uAE30\uC6B4\uC774 ${((_e2 = (_d = (_c = app2.todayHub) == null ? void 0 : _c.summary) == null ? void 0 : _d.decision) == null ? void 0 : _e2.label) || ""} \uCABD\uC774\uB77C, \uD3C9\uC18C\uBCF4\uB2E4 ${(t2 == null ? void 0 : t2.stemElement) === (sd == null ? void 0 : sd.dayElement) ? "\uAC19\uC740 \uC2B5\uAD00\uC774 \uADF8\uB300\uB85C" : "\uB9D0\uACFC \uD310\uB2E8\uC774 \uC55E\uC11C\uAE30 \uC26C\uC6B4"} \uB0A0\uB85C \uBD24\uC5B4\uC694.`
        });
        break;
      case "today-3":
        extra.push({ k: "\uACE8\uB4E0\uD0C0\uC784 \uACC4\uC0B0", v: `\uC624\uB298 \uCC9C\uAC04 \uAE30\uC6B4\uC774 ${el(t2 == null ? void 0 : t2.stemElement)}\uC774\uB77C, \uADF8 \uAE30\uC6B4\uC774 \uB3C4\uB294 \uC2DC\uAC04\uB300(${((_f = app2.todayHub) == null ? void 0 : _f.golden) || ""})\uB97C \uACE8\uB790\uC5B4\uC694.` });
        break;
      case "today-4": {
        const w2 = app2.dailyWellbeing;
        extra.push({ k: "\uCCB4\uC9C8 \uAE30\uC900", v: w2 ? `\uB0B4 \uD310\uC5D0\uC11C ${w2.from === "yongsin" ? "\uC0B4\uB9AC\uB294 \uAE30\uC6B4" : "\uBE44\uC5B4 \uC788\uB294 \uAE30\uC6B4"}\uC778 ${el(w2.element)}\uC744 \uCCB4\uC9C8 \uAE30\uC900\uC73C\uB85C \uC7A1\uC558\uC5B4\uC694.` : "" });
        if ((_h = (_g = w2 == null ? void 0 : w2.today) == null ? void 0 : _g.relation) == null ? void 0 : _h.label) extra.push({ k: "\uC624\uB298 \uCEE8\uB514\uC158\uC758 \uADFC\uAC70", v: `\uC624\uB298 \uC77C\uC9C4\uACFC \uB0B4 \uC77C\uAC04\uC758 \uAD00\uACC4\uAC00 ${w2.today.relation.label}\uC774\uB77C \uCEE8\uB514\uC158\uC744 \uADF8\uCABD\uC73C\uB85C \uBD24\uC5B4\uC694.` });
        break;
      }
      case "today-5":
        extra.push({ k: "\uB124 \uCC55\uD130", v: "\uC624\uB298 \uC9C0\uC218\uC640 \uC77C\uC9C4 \uAE30\uC6B4\uC73C\uB85C \uD558\uB8E8\xB7\uC77C\uACFC \uB3C8\xB7\uC0AC\uB78C\xB7\uBC24 \uB124 \uAC08\uB798\uB97C \uB098\uB220 \uB2F4\uC558\uC5B4\uC694." });
        break;
      case "me-1":
        extra.push({ k: "\uC77C\uC8FC\uAC00 \uBB54\uAC00\uC694", v: "\uD0DC\uC5B4\uB09C \uB0A0\uC758 \uAC04\uC9C0\uC608\uC694. \uC0AC\uC8FC\uC5D0\uC11C \uB098\uB97C \uB73B\uD558\uB294 \uC790\uB9AC\uB77C, \uC131\uACA9\xB7\uC18D\uB3C4\uB97C \uC774 \uC790\uB9AC\uC5D0\uC11C \uBA3C\uC800 \uBD10\uC694." });
        break;
      case "me-2":
        extra.push({ k: "\uC808\uAE30", v: "\uC6D4\uC740 \uB2EC\uB825\uC774 \uC544\uB2C8\uB77C \uC808\uAE30(\uC785\uCD98\xB7\uACBD\uCE69 \uAC19\uC740 24\uC808\uAE30)\uB85C \uB098\uB220\uC694. \uADF8\uB798\uC11C \uC0DD\uC77C\uC774 \uAC19\uC544\uB3C4 \uC808\uAE30 \uC55E\uB4A4\uBA74 \uB2EC\uC774 \uB2EC\uB77C\uC838\uC694." });
        extra.push({ k: "\uC2DC\uAC04", v: me2.time ? `\uD0DC\uC5B4\uB09C \uC2DC\uAC01 ${me2.time} \uADF8\uB300\uB85C \uACC4\uC0B0\uD588\uC5B4\uC694.` : "\uC2DC\uAC04\uC744 \uBAB0\uB77C \uC138 \uAE30\uB465\uC73C\uB85C \uBD24\uC5B4\uC694. \uC2DC\uAC04\uC744 \uB123\uC73C\uBA74 \uC2DC\uC8FC\uC640 \uB9D0\uB144 \uC790\uB9AC\uAC00 \uCC44\uC6CC\uC838\uC694." });
        extra.push({ k: "\uB2E4\uB978 \uC571\uACFC \uB2E4\uB97C \uB54C", v: "\uC9C4\uD0DC\uC591\uC2DC(\uC9C0\uC5ED \uACBD\uB3C4) \uBCF4\uC815\uC744 \uD558\uC9C0 \uC54A\uACE0, \uD0DC\uC5B4\uB09C \uC2DC\uAC01 \uADF8\uB300\uB85C \uACC4\uC0B0\uD574\uC694. \uAC19\uC740 \uC0DD\uC77C\uC778\uB370 \uACB0\uACFC\uAC00 \uB2E4\uB974\uBA74 \uC774 \uB450 \uAC00\uC9C0\uB97C \uBA3C\uC800 \uBE44\uAD50\uD574 \uBCF4\uC138\uC694." });
        break;
      case "me-3": {
        const lines = ["year", "month", "day", "hour"].map((k2) => {
          var _a2;
          return (_a2 = sd == null ? void 0 : sd.panels) == null ? void 0 : _a2[k2];
        }).filter((p3) => p3 && !p3.empty).map((p3) => `${p3.label.replace("\uC8FC", "")} ${p3.rows.map((r2) => r2.name).filter(Boolean).join("\xB7")}${p3.stage ? ` / ${p3.stage}` : ""}`);
        extra.push({ k: "\uC790\uB9AC\uBCC4 \uC2ED\uC131", v: lines.join(" | ") });
        break;
      }
      case "me-4":
        extra.push({ k: "\uB118\uCE68\xB7\uBD80\uC871", v: `\uAC00\uC7A5 \uB9CE\uC740 \uAE30\uC6B4 ${(_i = sd == null ? void 0 : sd.strong) == null ? void 0 : _i.label}, \uAC00\uC7A5 \uC801\uC740 \uAE30\uC6B4 ${(_j = sd == null ? void 0 : sd.weak) == null ? void 0 : _j.label}\uB85C \uBD24\uC5B4\uC694.` });
        break;
      case "me-5":
      case "me-6": {
        const g2 = ((_k = app2.me) == null ? void 0 : _k.godCount) || {};
        extra.push({ k: "\uC77C\xB7\uC7AC\uBB3C \uAE30\uC900", v: `\uC2ED\uC131 \uBD84\uD3EC\uC5D0\uC11C \uC7AC\uC131 ${g2.\uC7AC\uC131 || 0}\uAC1C \xB7 \uAD00\uC131 ${g2.\uAD00\uC131 || 0}\uAC1C \xB7 \uC2DD\uC0C1 ${g2.\uC2DD\uC0C1 || 0}\uAC1C\uB97C \uBA3C\uC800 \uBD24\uC5B4\uC694.` });
        extra.push({ k: "\uC5F0\uC560\xB7\uC0AC\uB78C \uAE30\uC900", v: `${me2.gender === "M" ? "\uB0A8\uC131\uC740 \uC7AC\uC131" : "\uC5EC\uC131\uC740 \uAD00\uC131"}\uC744 \uBC30\uC6B0\uC790 \uC790\uB9AC\uB85C \uBCF4\uACE0, \uC2DD\uC0C1\xB7\uC778\uC131 \uAC1C\uC218\uB97C \uD568\uAED8 \uBD24\uC5B4\uC694.` });
        break;
      }
      case "me-7": {
        const cur = (_l = sd == null ? void 0 : sd.daeun) == null ? void 0 : _l.current;
        extra.push({ k: "\uC9C0\uAE08 \uB300\uC6B4", v: cur ? `${cur.ganzhi} \xB7 ${cur.stemGod} \xB7 ${cur.startAge}\uC0B4\uBD80\uD130` : "\uB300\uC6B4 \uC815\uBCF4\uAC00 \uC5C6\uC5B4 \uC62C\uD574\xB7\uC774\uB2EC\uB9CC \uBD24\uC5B4\uC694" });
        extra.push({ k: "\uC62C\uD574", v: `${((_m = sd == null ? void 0 : sd.year) == null ? void 0 : _m.label) || ""} ${((_n = sd == null ? void 0 : sd.year) == null ? void 0 : _n.pillar) || ""} ${((_o = sd == null ? void 0 : sd.year) == null ? void 0 : _o.stemGod) || ""}`.trim() });
        extra.push({ k: "\uC774\uB2EC", v: `${((_p = sd == null ? void 0 : sd.month) == null ? void 0 : _p.label) || ""} ${((_q = sd == null ? void 0 : sd.month) == null ? void 0 : _q.pillar) || ""} ${((_r = sd == null ? void 0 : sd.month) == null ? void 0 : _r.stemGod) || ""}`.trim() });
        break;
      }
      default:
        break;
    }
    if (key.startsWith("chemi") && pair2) {
      const { a: a2, b: b2 } = pair2;
      const rel = pair2.elementRelation;
      const relArrow = rel.direction === "theirsToMine" ? " (\uC0C1\uB300\uAC00 \uB0B4\uAC8C)" : rel.direction === "mineToTheirs" ? " (\uB0B4\uAC00 \uC0C1\uB300\uC5D0\uAC8C)" : "";
      const relText = rel.type === "\uBE44" ? `${el(a2.dayElement)}\xB7${el(b2.dayElement)} \uAC19\uC740 \uAE30\uC6B4` : `${elementRelationText(a2.dayElement, b2.dayElement)}${relArrow}`;
      extra.push({ k: "\uB450 \uC0AC\uB78C", v: `\uB098 ${a2.dayStem}${a2.dayElement} \xB7 ${b2.name} ${b2.dayStem}${b2.dayElement}` });
      extra.push({ k: "\uC624\uD589 \uAD00\uACC4", v: relText });
      extra.push({ k: "\uC77C\uC9C0 \uAD00\uACC4", v: `${a2.dayBranch} \xB7 ${b2.dayBranch} \u2192 ${pair2.branchRelation}` });
      extra.push({ k: "\uC77C\uAC04 \uAD00\uACC4", v: `${a2.dayStem} \xB7 ${b2.dayStem} \u2192 ${pair2.stemRelation} (\uC0C1\uB300\uB294 \uB0B4\uAC8C ${pair2.tenGod})` });
      extra.push({ k: "\uCF00\uBBF8 \uC810\uC218", v: `${pair2.score}\uC810 \xB7 \uC624\uD589\xB7\uC77C\uC9C0 \uD569\uCDA9\xB7\uC77C\uAC04 \uAD00\uACC4\xB7\uC2ED\uC131\uC744 \uB354\uD574 \uACC4\uC0B0\uD588\uC5B4\uC694` });
      if (key === "chemi-3" && pair2.today) {
        extra.push({ k: "\uC624\uB298 \uC810\uC218", v: `${pair2.todayScore}\uC810 \u2014 \uB450 \uC0AC\uB78C\uC774 \uC624\uB298 \uC77C\uC9C4\uACFC \uC5BC\uB9C8\uB098 \uBD99\uB294\uC9C0\uB97C \uB354\uD588\uC5B4\uC694` });
      }
      if (key === "chemi-5") {
        extra.push({ k: "\uBD80\uB52A\uD788\uB294 \uADFC\uAC70", v: `\uC77C\uC9C0 ${pair2.branchRelation}${pair2.stemRelation === "\uCDA9" ? " \xB7 \uC77C\uAC04 \uCDA9" : ""}${rel.type === "\uADF9" ? " \xB7 \uC624\uD589 \uC0C1\uADF9" : ""}\uC5D0\uC11C \uB098\uC628 \uC9C0\uC810\uC774\uC5D0\uC694` });
      }
      extra.push({ k: "\uAE30\uC900", v: pair2.how.label });
    }
    return {
      lead: key.startsWith("chemi") ? "\uB450 \uC0AC\uB78C\uC758 \uC77C\uAC04\xB7\uC77C\uC9C0\xB7\uC624\uD589\uC774 \uB9CC\uB098\uB294 \uBC29\uC2DD\uC73C\uB85C \uACC4\uC0B0\uD588\uC5B4\uC694." : "\uB0B4 \uC6D0\uAD6D\uACFC \uC624\uB298 \uC77C\uC9C4\uC774 \uB9CC\uB098\uB294 \uBC29\uC2DD\uC73C\uB85C \uACC4\uC0B0\uD588\uC5B4\uC694.",
      rows: [...baseRows(app2), ...todayRows(app2), ...extra].filter((r2) => r2 && r2.v),
      basis: calcBasis(me2)
    };
  }
  function evidenceSheetHtml(app2, key = "today-1") {
    const { lead, rows: rows2, basis } = evidenceRows(app2, key);
    return `<h2>\uC0AC\uC8FC \uADFC\uAC70</h2>
    <p class="sub">\uC65C \uC774\uB807\uAC8C \uB098\uC654\uB098\uC694? \u2014 \uD654\uBA74\uC5D0 \uC4F4 \uAC12\uB9CC \uBAA8\uC558\uC5B4\uC694.</p>
    <p class="why-lead">${esc2(lead)}</p>
    ${rowsHtml(rows2)}
    <p class="why-note">\uACC4\uC0B0 \uAE30\uC900 \u2014 ${esc2(basis)}. \uC0AC\uAC74\uC744 \uC608\uC5B8\uD558\uC9C0 \uC54A\uACE0, \uC624\uB298 \uC5B4\uB5BB\uAC8C \uC4F0\uBA74 \uC88B\uC744\uC9C0\uB9CC \uBD05\uB2C8\uB2E4.</p>
    <button class="btn ghost mt16" data-act="close-sheet">\uB2EB\uAE30</button>`;
  }

  // src/core/lunar.js
  var LUNAR_SRC = "assets/lunar.js?v=12.5.1";
  var loading = null;
  function bridge() {
    return typeof window !== "undefined" && window.__lunarBridge || null;
  }
  function loadLunar() {
    if (bridge()) return Promise.resolve(bridge());
    if (loading) return loading;
    if (typeof document === "undefined") return Promise.resolve(null);
    loading = new Promise((resolve, reject) => {
      const el2 = document.createElement("script");
      el2.src = LUNAR_SRC;
      el2.async = true;
      el2.onload = () => bridge() ? resolve(bridge()) : reject(new Error("lunar-empty"));
      el2.onerror = () => {
        loading = null;
        reject(new Error("lunar-load"));
      };
      document.head.appendChild(el2);
    });
    return loading;
  }
  var pad2 = (n2) => String(n2).padStart(2, "0");
  function leapMonthOf(year, tools = bridge()) {
    if (!tools) return 0;
    try {
      return tools.LunarYear.fromYear(Number(year)).getLeapMonth() || 0;
    } catch (e2) {
      return 0;
    }
  }
  function lunarToSolar({ y: y2, m: m2, d: d2, leap }, tools = bridge()) {
    if (!tools) throw new Error("lunar-not-ready");
    const lunar = tools.Lunar.fromYmd(Number(y2), leap ? -Number(m2) : Number(m2), Number(d2));
    const solar = lunar.getSolar();
    const out = { y: solar.getYear(), m: solar.getMonth(), d: solar.getDay() };
    out.iso = `${out.y}-${pad2(out.m)}-${pad2(out.d)}`;
    return out;
  }
  function solarOf(person, tools = bridge()) {
    const iso = String((person == null ? void 0 : person.birth) || "");
    if (!iso || person.cal !== "lunar") return iso;
    const [y2, m2, d2] = iso.split("-").map(Number);
    if (!(y2 && m2 && d2)) return iso;
    try {
      return lunarToSolar({ y: y2, m: m2, d: d2, leap: Boolean(person.leap) }, tools).iso;
    } catch (e2) {
      return iso;
    }
  }
  function lunarError(person, tools = bridge()) {
    const iso = String((person == null ? void 0 : person.birth) || "");
    if (!iso) return null;
    const [y2, m2, d2] = iso.split("-").map(Number);
    if (!tools) return "\uC74C\uB825 \uACC4\uC0B0\uC744 \uC900\uBE44\uD558\uACE0 \uC788\uC5B4\uC694. \uC7A0\uC2DC \uB4A4 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.";
    if (person.leap) {
      const lm2 = leapMonthOf(y2, tools);
      if (lm2 !== m2) return `${y2}\uB144\uC5D0\uB294 ${m2}\uC6D4 \uC724\uB2EC\uC774 \uC5C6\uC5B4\uC694. \uD3C9\uB2EC\uB85C \uBC14\uAFD4\uC11C \uC800\uC7A5\uD574 \uC8FC\uC138\uC694.`;
    }
    const lm = tools.LunarMonth ? tools.LunarMonth.fromYm(y2, person.leap ? -m2 : m2) : null;
    const dayCount = lm ? lm.getDayCount() : 30;
    if (d2 > dayCount) {
      return `${y2}\uB144 \uC74C\uB825 ${m2}\uC6D4\uC740 ${dayCount}\uC77C\uAE4C\uC9C0\uC608\uC694. \uB0A0\uC9DC\uB97C \uD55C \uBC88 \uB354 \uD655\uC778\uD574 \uC8FC\uC138\uC694.`;
    }
    try {
      lunarToSolar({ y: y2, m: m2, d: d2, leap: Boolean(person.leap) }, tools);
    } catch (e2) {
      return `${y2}\uB144 \uC74C\uB825 ${m2}\uC6D4 ${d2}\uC77C\uC740 \uB2EC\uB825\uC5D0 \uC5C6\uC5B4\uC694. \uB0A0\uC9DC\uB97C \uD55C \uBC88 \uB354 \uD655\uC778\uD574 \uC8FC\uC138\uC694.`;
    }
    return null;
  }
  function lunarNote(person, tools = bridge()) {
    const iso = String((person == null ? void 0 : person.birth) || "");
    if (!iso || person.cal !== "lunar") return "";
    const [y2, m2, d2] = iso.split("-").map(Number);
    if (!tools) return "\uC74C\uB825\uC73C\uB85C \uB123\uC740 \uB0A0\uC9DC\uB97C \uC591\uB825\uC73C\uB85C \uBC14\uAFD4\uC11C \uACC4\uC0B0\uD574\uC694.";
    const leap = person.leap ? "\uC724\uB2EC " : "";
    const err = lunarError(person, tools);
    if (err) return err;
    const s2 = lunarToSolar({ y: y2, m: m2, d: d2, leap: Boolean(person.leap) }, tools);
    return `\uC74C\uB825 ${leap}${y2}.${pad2(m2)}.${pad2(d2)} \u2192 \uC591\uB825 ${s2.y}.${pad2(s2.m)}.${pad2(s2.d)}\uB85C \uACC4\uC0B0\uD574\uC694`;
  }
  function needsLunarBridge({ me: me2, people, invite } = {}) {
    const lunar = (p3) => p3 && p3.cal === "lunar" && p3.birth;
    return Boolean(lunar(me2) || Array.isArray(people) && people.some(lunar) || invite && invite.c === "lunar");
  }

  // src/content/relation.js
  var RELATIONS = ["\uCE5C\uAD6C", "\uB3D9\uB8CC", "\uC5F0\uC778"];
  var RELATION_META = {
    \uCE5C\uAD6C: {
      key: "\uCE5C\uAD6C",
      label: "\uCE5C\uAD6C",
      tone: "friend",
      kicker: "\uCE5C\uAD6C \uC0AC\uC774",
      coverLabel: "\uCE5C\uAD6C\uB85C \uBCF8 \uCF00\uBBF8",
      voiceLabel: "\uD3B8\uD558\uAC8C \uC624\uB798 \uAC00\uB294 \uC0AC\uC774",
      next: "\uB2E4\uB978 \uC0AC\uB78C \uBCF4\uAE30",
      situations: [
        { key: "usual", label: "\uD3C9\uC18C" },
        { key: "fight", label: "\uC2F8\uC6E0\uC744 \uB54C" },
        { key: "closer", label: "\uCE5C\uD574\uC9C0\uACE0 \uC2F6\uC744 \uB54C" }
      ]
    },
    \uB3D9\uB8CC: {
      key: "\uB3D9\uB8CC",
      label: "\uB3D9\uB8CC",
      tone: "work",
      kicker: "\uC77C\uB85C \uB9CC\uB09C \uC0AC\uC774",
      coverLabel: "\uB3D9\uB8CC\uB85C \uBCF8 \uCF00\uBBF8",
      voiceLabel: "\uC77C\uD560 \uB54C \uB9DE\uCDB0 \uAC00\uB294 \uC0AC\uC774",
      next: "\uB2E4\uB978 \uC0AC\uB78C \uBCF4\uAE30",
      situations: [
        { key: "usual", label: "\uD3C9\uC18C" },
        { key: "fight", label: "\uBD80\uB52A\uD614\uC744 \uB54C" },
        { key: "closer", label: "\uAC00\uAE4C\uC6CC\uC9C0\uACE0 \uC2F6\uC744 \uB54C" }
      ]
    },
    \uC5F0\uC778: {
      key: "\uC5F0\uC778",
      label: "\uC5F0\uC778",
      tone: "love",
      kicker: "\uB9C8\uC74C\uC744 \uB098\uB204\uB294 \uC0AC\uC774",
      coverLabel: "\uC5F0\uC778\uC73C\uB85C \uBCF8 \uCF00\uBBF8",
      voiceLabel: "\uB9C8\uC74C\uC774 \uC624\uAC00\uB294 \uC0AC\uC774",
      next: "\uB2E4\uB978 \uC0AC\uB78C \uBCF4\uAE30",
      situations: [
        { key: "usual", label: "\uD3C9\uC18C" },
        { key: "fight", label: "\uB2E4\uD25C\uC744 \uB54C" },
        { key: "closer", label: "\uB354 \uAC00\uAE4C\uC6CC\uC9C0\uACE0 \uC2F6\uC744 \uB54C" }
      ]
    }
  };
  function relationOf(person) {
    var _a;
    const r2 = ((_a = person == null ? void 0 : person.raw) == null ? void 0 : _a.relation) || (person == null ? void 0 : person.relation);
    return RELATIONS.includes(r2) ? r2 : "\uCE5C\uAD6C";
  }
  function metaOf(relation) {
    return RELATION_META[relation] || RELATION_META.\uCE5C\uAD6C;
  }
  function voiceLabelFor(relation, score) {
    const meta = metaOf(relation);
    if (score >= 70) return meta.voiceLabel;
    if (score >= 60) return "\uCC9C\uCC9C\uD788 \uB9DE\uCDB0\uAC00\uB294 \uC0AC\uC774";
    return "\uD55C \uBC88 \uB354 \uB9DE\uCDB0\uBCFC \uC0AC\uC774";
  }
  var WORK_GROUP = {
    bond: "fit",
    magnet: "fit",
    comfy: "fit",
    mirror: "fit",
    spark: "pull",
    pushpull: "pull",
    rival: "friction",
    clash: "friction",
    tension: "friction"
  };
  var FRIEND_LABEL = {
    bond: { nickname: "\uB9D0 \uC548 \uD574\uB3C4 \uD1B5\uD558\uB294 \uB2E8\uC9DD", tag: "\uC228\uB9CC \uC26C\uC5B4\uB3C4 \uD1B5\uD558\uB294" },
    magnet: { nickname: "\uBD99\uC73C\uBA74 \uB5A8\uC5B4\uC9C0\uAE30 \uC544\uC26C\uC6B4 \uC0AC\uC774", tag: "\uC788\uC73C\uBA74 \uC790\uAFB8 \uCC3E\uAC8C \uB418\uB294" },
    comfy: { nickname: "\uC624\uB798\uB41C \uC2AC\uB9AC\uD37C \uAC19\uC740 \uC0AC\uC774", tag: "\uD3B8\uD574\uC11C \uC790\uAFB8 \uCC3E\uB294" },
    mirror: { nickname: "\uAC70\uC6B8 \uAC19\uC740 \uB2E8\uC9DD", tag: "\uCDE8\uD5A5\uC774 \uACB9\uCE58\uB294" },
    spark: { nickname: "\uB9CC\uB098\uBA74 \uC2DC\uB044\uB7EC\uC6B4 \uC0AC\uC774", tag: "\uBD80\uB52A\uD600\uB3C4 \uC6C3\uAE34" },
    pushpull: { nickname: "\uBC00\uB2F9\uD558\uB294 \uB2E8\uC9DD", tag: "\uAC00\uAE4C\uC6E0\uB2E4 \uBA40\uC5B4\uC84C\uB2E4 \uD558\uB294" },
    rival: { nickname: "\uD2F0\uACA9\uD0DC\uACA9 \uC559\uC219", tag: "\uC790\uADF9 \uC8FC\uB294" },
    clash: { nickname: "\uC815\uBC18\uB300 \uB2E8\uC9DD", tag: "\uBD80\uB52A\uD788\uB294\uB370 \uB04C\uB9AC\uB294" },
    tension: { nickname: "\uC5B4\uC0C9\uD55C \uC0AC\uC774", tag: "\uC544\uC9C1 \uC11C\uBA39\uD55C" }
  };
  var LOVE_LINE = {
    bond: "\uB9D0\uD558\uC9C0 \uC54A\uC544\uB3C4 \uC544\uB294 \uAC8C \uD3B8\uD55C\uB370, \uAC00\uB054\uC740 \uB9D0\uB85C \uD655\uC778\uD574 \uC8FC\uB294 \uAC8C \uD544\uC694\uD574\uC694.",
    magnet: "\uC790\uAFB8 \uBCF4\uACE0 \uC2F6\uC5B4\uC9C0\uB294 \uC0AC\uC774\uC608\uC694. \uADF8 \uB9C8\uC74C\uC744 \uC544\uAEF4\uB450\uC9C0 \uB9D0\uACE0 \uC624\uB298 \uD55C \uBC88 \uAEBC\uB0B4\uBCF4\uC138\uC694.",
    comfy: "\uD3B8\uD55C \uAC8C \uC624\uB798\uAC00\uB294 \uD798\uC774\uC5D0\uC694. \uB2E4\uB9CC \uD3B8\uD55C \uAC83\uACFC \uB9C8\uC74C\uC774 \uC2DD\uC740 \uAC83\uC740 \uB2EC\uB77C\uC694.",
    mirror: "\uB2EE\uC544\uC11C \uD3B8\uD55C \uC0AC\uC774\uC608\uC694. \uC11C\uB85C \uB2E4\uB978 \uBD80\uBD84\uC744 \uBB3C\uC5B4\uBCF4\uBA74 \uB300\uD654\uAC00 \uB354 \uAE4A\uC5B4\uC838\uC694.",
    spark: "\uBD80\uB52A\uD788\uBA74\uC11C\uB3C4 \uC11C\uB85C\uB97C \uB193\uC9C0 \uBABB\uD558\uB294 \uC0AC\uC774\uC608\uC694. \uC138\uAC8C \uB9D0\uD55C \uB0A0\uC5D4 \uBA3C\uC800 \uC190 \uB0B4\uBC00\uC5B4 \uC8FC\uC138\uC694.",
    pushpull: "\uB2F9\uAE30\uB294 \uD798\uACFC \uBBF8\uB8E8\uB294 \uD798\uC774 \uAC19\uC774 \uC788\uC5B4\uC694. \uC624\uB298\uC740 \uD55C \uC0AC\uB78C\uC774 \uBA3C\uC800 \uB9C8\uC74C\uC744 \uC5F4\uBA74 \uD480\uB824\uC694.",
    rival: "\uC790\uADF9\uC774 \uD070 \uC0AC\uC774\uC608\uC694. \uC774\uAE30\uB294 \uB9D0\uBCF4\uB2E4 \uC194\uC9C1\uD55C \uB9D0\uC774 \uC624\uB798 \uB0A8\uC544\uC694.",
    clash: "\uB2E4\uB978 \uB370\uC11C \uB04C\uB9AC\uB294 \uC0AC\uC774\uC608\uC694. \uB9DE\uCD94\uB824 \uD558\uAE30\uBCF4\uB2E4 \uAD81\uAE08\uD574\uD558\uBA74 \uAC00\uAE4C\uC6CC\uC838\uC694.",
    tension: "\uC544\uC9C1 \uB9C8\uC74C\uC774 \uC870\uC2EC\uC2A4\uB7EC\uC6B4 \uC0AC\uC774\uC608\uC694. \uC624\uB298 \uD55C \uACB9\uB9CC \uAC00\uAE4C\uC6CC\uC838\uB3C4 \uCDA9\uBD84\uD574\uC694."
  };
  var WORK_VOICE = {
    fit: {
      nickname: "\uC190\uBC1C \uB9DE\uB294 \uD30C\uD2B8\uB108",
      tag: "\uB9D0\uC774 \uC9E7\uC544\uB3C4 \uD1B5\uD558\uB294",
      fit: [
        "\uB9D0\uC774 \uC9E7\uC544\uB3C4 \uD1B5\uD558\uB294 \uD30C\uD2B8\uB108\uC608\uC694. \uD68C\uC758\uC5D0\uC11C \uC124\uBA85\uC744 \uC904\uC5EC\uB3C4 \uC9C4\uD589\uC774 \uB3FC\uC694.",
        "\uC11C\uB85C\uAC00 \uC54C\uC544\uC11C \uD558\uB294 \uD3B8\uC774\uB77C, \uC77C\uC774 \uACB9\uCCD0\uB3C4 \uAE08\uBC29 \uC815\uB9AC\uB3FC\uC694."
      ],
      fact: [
        "\uAC19\uC774 \uC77C\uD558\uBA74 \uC18D\uB3C4\uAC00 \uBD99\uB294 \uC0AC\uC774\uC608\uC694. \uB2E4\uB9CC \uC11C\uB85C \uC54C\uC544\uC11C \uD558\uACA0\uAC70\uB2C8 \uD558\uACE0 \uD655\uC778\uC744 \uAC74\uB108\uB6F0\uBA74 \uADF8\uB0A0 \uBC14\uB85C \uC5B4\uAE0B\uB098\uC694.",
        "\uC774 \uC0AC\uC774\uB294 \uC2E0\uB8B0\uAC00 \uC774\uBBF8 \uAE54\uB824 \uC788\uC5B4\uC694. \uADF8\uB798\uC11C \uACE0\uB9D9\uB2E4\uB294 \uB9D0\uC744 \uC544\uB07C\uBA74 \uC11C\uC6B4\uD568\uC774 \uC870\uC6A9\uD788 \uC313\uC5EC\uC694.",
        "\uC5C5\uBB34\uB85C\uB294 \uC798 \uB9DE\uB294\uB370, \uADF8 \uC798 \uB9DE\uC74C\uC774 \uB2F9\uC5F0\uD574\uC9C0\uBA74 \uD55C \uC0AC\uB78C\uB9CC \uACC4\uC18D \uB5A0\uC548\uAC8C \uB3FC\uC694."
      ],
      usual: {
        point: [
          "\uD68C\uC758 \uC804\uC5D0 \uB208\uB9CC \uB9C8\uC8FC\uCCD0\uB3C4 \uACB0\uB860\uC774 \uC774\uBBF8 \uB9DE\uC544 \uC788\uC744 \uB54C\uAC00 \uC788\uC5B4\uC694. \uADF8\uB798\uC11C \uB9D0\uC774 \uC9E7\uC544\uC838\uC694.",
          "\uAC19\uC774 \uB9E1\uC740 \uC77C\uC740 \uC124\uBA85\uC744 \uC904\uC5EC\uB3C4 \uC9C4\uD589\uC774 \uB3FC\uC694. \uB300\uC2E0 \uC0C8\uB85C \uC628 \uC0AC\uB78C\uC740 \uB458\uC758 \uB9D0\uC744 \uBABB \uB530\uB77C\uC640\uC694."
        ],
        ban: [
          '"\uADF8\uAC74 \uC81C\uAC00 \uC54C\uC544\uC11C \uD560\uAC8C\uC694"\uB97C \uC11C\uC6B4\uD55C \uD1A4\uC73C\uB85C \uAEBC\uB0B4\uBA74 \uD611\uC5C5\uC774 \uC544\uB2C8\uB77C \uC120 \uAE0B\uAE30\uB85C \uB4E4\uB824\uC694.',
          "\uB2E4\uB978 \uC0AC\uB78C \uC55E\uC5D0\uC11C \uBC29\uC2DD\uC744 \uC9C0\uC801\uD558\uBA74 \uADF8 \uC790\uB9AC\uC5D0\uC11C \uBC14\uB85C \uAD73\uC5B4\uC694. \uD655\uC778\uC740 \uB458\uC774 \uC788\uC744 \uB54C \uD558\uC138\uC694."
        ],
        cheat: [
          '\uACB0\uB860\uB9CC \uB358\uC9C0\uC9C0 \uB9D0\uACE0 "\uC774\uB807\uAC8C \uAC00\uB824\uB294\uB370 \uC5B4\uB54C\uC694"\uB85C \uBB3C\uC73C\uBA74 \uBC14\uB85C \uBD99\uC5B4\uC694.',
          "\uACE0\uB9D9\uB2E4\uB294 \uB9D0\uC744 \uD55C \uBC88 \uBD99\uC774\uBA74 \uB2E4\uC74C \uC694\uCCAD\uC774 \uD6E8\uC52C \uD3B8\uD574\uC838\uC694. \uC774 \uC0AC\uC774\uB294 \uC778\uC815\uC774 \uC5F0\uB8CC\uC608\uC694."
        ],
        doTogether: [
          "\uC810\uC2EC\uC744 \uAC19\uC774 \uBA39\uC73C\uBA74\uC11C \uC5C5\uBB34 \uC598\uAE30\uB97C \uC548 \uD558\uB294 \uC2DC\uAC04",
          "\uC11C\uB85C \uB9C9\uD78C \uBD80\uBD84\uB9CC 30\uBD84 \uAC19\uC774 \uB4E4\uC5EC\uB2E4\uBCF4\uAE30"
        ]
      },
      fight: {
        point: [
          "\uC5C5\uBB34\uB85C \uBD80\uB52A\uD788\uBA74 \uAC10\uC815\uC774 \uC544\uB2C8\uB77C \uBC29\uC2DD \uC2F8\uC6C0\uC774 \uB3FC\uC11C, \uC11C\uB85C \uC65C \uADF8\uB7EC\uB294\uC9C0 \uC9C4\uC9DC\uB85C \uBAB0\uB77C\uC694.",
          "\uC774 \uC0AC\uC774\uB294 \uB9D0\uD22C\uBCF4\uB2E4 \uC21C\uC11C\uC5D0\uC11C \uD2C0\uC5B4\uC838\uC694. \uB204\uAC00 \uBA3C\uC800 \uD655\uC778\uD588\uC5B4\uC57C \uD558\uB294\uC9C0\uC5D0\uC11C \uC2DC\uC791\uB3FC\uC694."
        ],
        ban: [
          '"\uADF8\uAC70 \uC81C\uAC00 \uB9D0\uD588\uC796\uC544\uC694"\uB294 \uAE30\uB85D \uC2F8\uC6C0\uC73C\uB85C \uBC88\uC838\uC694. \uB204\uAC00 \uB9DE\uB294\uC9C0\uBCF4\uB2E4 \uB2E4\uC74C\uC744 \uC815\uD558\uC138\uC694.',
          '"\uADF8\uB807\uAC8C \uD558\uBA74 \uC548 \uB418\uB294\uB370"\uB9CC \uB0A8\uAE30\uBA74 \uC0C1\uB300\uB294 \uBB58 \uD574\uC57C \uD558\uB294\uC9C0 \uBAA8\uB978 \uCC44 \uAD73\uC5B4\uC694.'
        ],
        cheat: [
          "\uB204\uAC00 \uB9DE\uB294\uC9C0\uBCF4\uB2E4 \uB2E4\uC74C\uC5D0 \uC5B4\uB5BB\uAC8C \uD560\uC9C0\uB97C \uBA3C\uC800 \uC801\uC5B4\uB450\uBA74 \uBC14\uB85C \uD480\uB824\uC694.",
          "\uC790\uB9AC\uB97C \uC62E\uACA8\uC11C \uC9E7\uAC8C \uB2E4\uC2DC \uB9D0\uD574\uBCF4\uC138\uC694. \uAC19\uC740 \uC790\uB9AC\uC5D0\uC11C \uAE38\uAC8C \uB9D0\uD558\uBA74 \uB610 \uC5B4\uAE0B\uB098\uC694."
        ],
        doTogether: ["\uC11C\uB85C \uC798\uBABB\uD55C \uAC83 \uD558\uB098\uC529\uB9CC \uB9D0\uD558\uACE0 \uBC14\uB85C \uB2E4\uC74C \uC77C\uB85C \uB118\uC5B4\uAC00\uAE30"],
        fightTogether: ["\uADF8 \uC77C\uC744 \uB2E4\uC2DC \uAEBC\uB0B4\uC11C \uACFC\uC815\uC744 \uB418\uC9DA\uB294 \uAC83\uC774\uC694. \uACB0\uB860\uC774 \uB0AC\uC73C\uBA74 \uAC70\uAE30\uC11C \uB36E\uB294 \uAC8C \uC88B\uC544\uC694."]
      },
      closer: {
        point: [
          "\uC77C\uB85C\uB9CC \uC544\uB294 \uC0AC\uC774\uC5D0\uC11C \uD55C \uACB9 \uAC00\uAE4C\uC6CC\uC9C0\uB824\uBA74 \uC5C5\uBB34 \uBC16 \uC598\uAE30\uAC00 \uD55C \uBC88 \uD544\uC694\uD574\uC694.",
          "\uC774 \uC0AC\uC774\uB294 \uC798\uD574\uC11C \uAC00\uAE4C\uC6CC\uC9C0\uB294 \uAC8C \uC544\uB2C8\uB77C, \uD3B8\uD558\uAC8C \uBB3C\uC5B4\uBD10\uC11C \uAC00\uAE4C\uC6CC\uC838\uC694."
        ],
        ban: ["\uAC11\uC790\uAE30 \uC0AC\uC801\uC778 \uC598\uAE30\uB85C \uAE4A\uAC8C \uB4E4\uC5B4\uAC00\uBA74 \uBD80\uB2F4\uC2A4\uB7EC\uC6CC\uC694. \uD55C \uB9C8\uB514\uC529\uB9CC \uC8FC\uACE0\uBC1B\uC73C\uC138\uC694."],
        cheat: [
          '"\uC774\uBC88 \uAC74\uC740 \uAC19\uC774 \uD574\uC11C \uBE68\uB790\uC5B4\uC694"\uCC98\uB7FC \uACB0\uACFC\uB97C \uC778\uC815\uD558\uB294 \uD55C\uB9C8\uB514\uAC00 \uC81C\uC77C \uC798 \uD1B5\uD574\uC694.',
          '"\uC774\uB7F0 \uAC74 \uC5B4\uB5A4 \uBC29\uC2DD\uC774 \uD3B8\uD574\uC694?"\uB77C\uACE0 \uBB3C\uC73C\uBA74 \uBB38\uC774 \uC5F4\uB824\uC694. \uC774 \uC0AC\uC774\uB294 \uC874\uC911\uC5D0 \uBC18\uC751\uD574\uC694.'
        ],
        doTogether: ["\uCEE4\uD53C \uD55C \uC794 \uB4E4\uACE0 10\uBD84\uB9CC \uC774\uC57C\uAE30\uD558\uAE30", "\uB2E4\uC74C \uD504\uB85C\uC81D\uD2B8\uC5D0\uC11C \uD55C \uBC88 \uAC19\uC774 \uB9E1\uC544\uBCF4\uAE30"],
        fightTogether: ["\uC5C5\uBB34 \uBC16 \uC774\uC57C\uAE30\uB97C \uBA3C\uC800 \uAEBC\uB0B4\uB294 \uAC83\uC774\uC694. \uAC00\uBCBC\uC6B4 \uC8FC\uC81C\uBD80\uD130 \uC2DC\uC791\uD558\uC138\uC694."]
      },
      lens: {
        myLens: [
          "\uB098\uB294 \uC774 \uC0AC\uB78C\uC774 \uC77C\uC744 \uBE60\uB974\uAC8C \uCC98\uB9AC\uD558\uB294 \uC0AC\uB78C\uC774\uB77C\uACE0\uB9CC \uBD24\uC5B4\uC694. \uADF8\uB798\uC11C \uD655\uC778\uC744 \uAC74\uB108\uB6F0\uC5C8\uC5B4\uC694.",
          "\uB098\uB294 \uC774 \uC0AC\uB78C\uC774 \uC54C\uC544\uC11C \uD560 \uAC70\uB77C\uACE0 \uC0DD\uAC01\uD588\uC5B4\uC694. \uADF8 \uC0DD\uAC01\uC774 \uC11C\uC6B4\uD568\uC744 \uB9CC\uB4E0 \uAC78 \uBAB0\uB790\uC5B4\uC694."
        ],
        theirLens: [
          "\uC774 \uC0AC\uB78C\uC740 \uB098\uB97C \uAE30\uC900\uC774 \uD655\uC2E4\uD55C \uC0AC\uB78C\uC73C\uB85C \uBD10\uC694. \uADF8\uB798\uC11C \uB9D0\uC744 \uACE0\uB974\uB290\uB77C \uB2F5\uC774 \uB2A6\uC5B4\uC694.",
          "\uC774 \uC0AC\uB78C\uC740 \uB098\uD55C\uD14C \uB9DE\uCD94\uB290\uB77C \uC790\uAE30 \uC758\uACAC\uC744 \uC904\uC774\uACE0 \uC788\uC5B4\uC694. \uD3B8\uD55C \uAC8C \uC544\uB2C8\uB77C \uCC38\uB294 \uCABD\uC774\uC5D0\uC694."
        ],
        translated: [
          '"\uD655\uC778\uB9CC \uD55C \uBC88 \uD574\uC8FC\uBA74 \uC81C\uAC00 \uB354 \uBE68\uB77C\uC838\uC694."',
          '"\uC81C\uAC00 \uB193\uCE5C \uBD80\uBD84 \uC788\uC73C\uBA74 \uBC14\uB85C \uB9D0\uD574\uC8FC\uC138\uC694. \uADF8\uAC8C \uD3B8\uD574\uC694."'
        ],
        experiment: [
          "\uC774\uBC88 \uC8FC\uC5D0 \uD55C \uBC88, \uC5C5\uBB34 \uBC16 \uC774\uC57C\uAE30\uB97C \uBA3C\uC800 \uAEBC\uB0B4\uBCF4\uC138\uC694. 10\uBD84\uC774\uBA74 \uCDA9\uBD84\uD574\uC694.",
          '\uB2E4\uC74C \uC694\uCCAD\uC5D0\uB294 \uAE30\uD55C\uACFC \uD568\uAED8 "\uC5B4\uB824\uC6B4 \uBD80\uBD84"\uC744 \uAC19\uC774 \uBB3C\uC5B4\uBCF4\uC138\uC694. \uC774 \uC0AC\uC774\uB294 \uADF8 \uD55C \uC904\uC5D0\uC11C \uAC00\uAE4C\uC6CC\uC838\uC694.'
        ]
      }
    },
    friction: {
      nickname: "\uBD80\uB52A\uD788\uBA70 \uB9DE\uCD94\uB294 \uD30C\uD2B8\uB108",
      tag: "\uC138\uAC8C \uB9D0\uD558\uBA74 \uC5B4\uAE0B\uB098\uB294",
      fit: [
        "\uC11C\uB85C \uB2E4\uB978 \uAC78 \uBD10\uC8FC\uB294 \uD30C\uD2B8\uB108\uC608\uC694. \uD55C \uC0AC\uB78C\uC774 \uB193\uCE5C \uAC78 \uB2E4\uB978 \uC0AC\uB78C\uC774 \uC9DA\uC5B4\uC918\uC694.",
        "\uBD80\uB52A\uD600\uB3C4 \uACB0\uB860\uC774 \uBE68\uB9AC \uB098\uB294 \uD3B8\uC774\uB77C, \uD68C\uC758\uAC00 \uAE38\uC5B4\uC9C0\uC9C0 \uC54A\uC544\uC694."
      ],
      fact: [
        "\uB450 \uC0AC\uB78C \uB2E4 \uBB3C\uB7EC\uC11C\uC9C0 \uC54A\uB294 \uCABD\uC774\uB77C, \uD55C \uBC88 \uD2C0\uC5B4\uC9C0\uBA74 \uACB0\uB860 \uC5C6\uC774 \uAE38\uC5B4\uC838\uC694. \uB300\uC2E0 \uB05D\uB098\uACE0 \uB098\uBA74 \uC11C\uB85C \uB354 \uC815\uD655\uD574\uC838\uC694.",
        "\uC774 \uC0AC\uC774\uB294 \uC0AC\uC774\uAC00 \uB098\uBE60\uC11C \uBD80\uB52A\uD788\uB294 \uAC8C \uC544\uB2C8\uB77C, \uAE30\uC900\uC774 \uB2EC\uB77C\uC11C \uBD80\uB52A\uD600\uC694. \uAE30\uC900\uC744 \uB9DE\uCD94\uBA74 \uD798\uC774 \uC138\uC838\uC694.",
        "\uAC19\uC774 \uC77C\uD558\uBA74 \uAE34\uC7A5\uC774 \uB298 \uC788\uB294 \uB300\uC2E0 \uACB0\uACFC\uBB3C\uC740 \uB2E8\uB2E8\uD574\uC694. \uD3B8\uD558\uAC8C\uB9CC \uAC00\uB824 \uD558\uBA74 \uC624\uD788\uB824 \uD750\uC9C0\uBD80\uC9C0\uB3FC\uC694."
      ],
      usual: {
        point: [
          "\uAC19\uC740 \uC790\uB8CC\uB97C \uBD10\uB3C4 \uACB0\uB860\uC774 \uB2E4\uB974\uAC8C \uB098\uC640\uC694. \uADF8\uB798\uC11C \uC774\uC57C\uAE30\uAC00 \uAE38\uC5B4\uC9C0\uACE0, \uADF8 \uC548\uC5D0\uC11C \uB2F5\uC774 \uB098\uC640\uC694.",
          "\uC18D\uB3C4\uAC00 \uB2EC\uB77C\uC11C \uD55C \uC0AC\uB78C\uC740 \uAE30\uB2E4\uB9AC\uACE0 \uD55C \uC0AC\uB78C\uC740 \uC7AC\uCD09\uD574\uC694. \uC774 \uD328\uD134\uC774 \uACC4\uC18D \uBC18\uBCF5\uB3FC\uC694."
        ],
        ban: [
          '"\uADF8\uAC74 \uC544\uB2C8\uC8E0"\uB85C \uC2DC\uC791\uD558\uBA74 \uADF8 \uB4A4\uC5D0 \uBB50\uB77C\uACE0 \uD574\uB3C4 \uC548 \uB4E4\uB824\uC694. \uBA3C\uC800 \uB9DE\uB294 \uBD80\uBD84\uC744 \uC9DA\uC73C\uC138\uC694.',
          "\uB9D0\uC774 \uBE68\uB77C\uC9C0\uBA74 \uC0C1\uB300\uB294 \uB0B4\uC6A9\uBCF4\uB2E4 \uD0DC\uB3C4\uB97C \uAE30\uC5B5\uD574\uC694. \uD55C \uBC15\uC790 \uB2A6\uAC8C \uB9D0\uD558\uC138\uC694."
        ],
        cheat: [
          '"\uC5B4\uB514\uAE4C\uC9C0 \uB9DE\uACE0 \uC5B4\uB514\uBD80\uD130 \uB2E4\uB978\uC9C0" \uB098\uB220\uC11C \uB9D0\uD558\uBA74 \uBC14\uB85C \uC815\uB9AC\uB3FC\uC694.',
          "\uACB0\uB860\uC744 \uC815\uD558\uC9C0 \uC54A\uACE0 \uB05D\uB0B4\uB3C4 \uB3FC\uC694. \uB2E4\uC74C\uC5D0 \uB2E4\uC2DC \uBCFC \uB54C \uD6E8\uC52C \uBE68\uB77C\uC838\uC694."
        ],
        doTogether: ["\uC11C\uB85C \uBC18\uB300 \uC785\uC7A5\uC5D0\uC11C \uD55C \uBC88\uC529 \uC124\uBA85\uD574\uBCF4\uAE30", "\uACB0\uB860 \uC5C6\uB294 \uD68C\uC758 \uB300\uC2E0 \uC790\uB8CC\uB9CC \uAC19\uC774 \uD6D1\uAE30"]
      },
      fight: {
        point: [
          "\uAC10\uC815\uC774 \uC544\uB2C8\uB77C \uC790\uC874\uC2EC\uC5D0\uC11C \uC2DC\uC791\uB3FC\uC694. \uC9C0\uB294 \uB290\uB08C\uC774 \uB4E4\uBA74 \uBB3C\uB7EC\uC11C\uC9C0 \uC54A\uC544\uC694.",
          "\uD55C \uC0AC\uB78C\uC774 \uC815\uB9AC\uD558\uB824 \uD560 \uB54C \uD55C \uC0AC\uB78C\uC774 \uB2E4\uC2DC \uC5F4\uC5B4\uC11C \uB05D\uC774 \uC548 \uB098\uC694."
        ],
        ban: [
          '"\uADF8\uB807\uAC8C \uD558\uBA74 \uCC45\uC784\uC740 \uB204\uAC00 \uC838\uC694"\uB294 \uB300\uD654\uB97C \uC7AC\uD310\uC73C\uB85C \uBC14\uAFD4\uC694. \uACB0\uB860\uBCF4\uB2E4 \uBC29\uBC95\uC744 \uBB3C\uC73C\uC138\uC694.',
          '"\uC6D0\uB798 \uADF8\uB807\uC796\uC544\uC694"\uB294 \uC0C1\uB300\uB97C \uADDC\uC815\uD558\uB294 \uB9D0\uC774 \uB3FC\uC694. \uADF8 \uD55C\uB9C8\uB514\uAC00 \uC624\uB798 \uB0A8\uC544\uC694.'
        ],
        cheat: [
          '"\uB0B4\uAC00 \uB193\uCE5C \uAC83 \uD558\uB098\uB9CC \uB9D0\uD574\uC918\uC694"\uB77C\uACE0 \uBB3C\uC73C\uBA74 \uD310\uC774 \uD655 \uD480\uB824\uC694.',
          "\uB9D0\uC774 \uAE38\uC5B4\uC9C0\uBA74 10\uBD84 \uC26C\uC5C8\uB2E4\uAC00 \uB2E4\uC2DC \uC549\uC73C\uC138\uC694. \uC774 \uC0AC\uC774\uB294 \uC2DC\uAC04\uC744 \uB04A\uC73C\uBA74 \uC815\uB9AC\uAC00 \uB3FC\uC694."
        ],
        doTogether: ["\uC2F8\uC6B4 \uC77C\uC740 \uADF8\uB0A0 \uD55C \uBC88\uB9CC \uB9D0\uD558\uACE0 \uB2E4\uC74C \uB0A0\uC740 \uC548 \uAEBC\uB0B4\uAE30"],
        fightTogether: ["\uB204\uAC00 \uC774\uACBC\uB294\uC9C0 \uC815\uD558\uB824\uB294 \uAC83\uC774\uC694. \uC774 \uC0AC\uC774\uB294 \uADF8\uAC78 \uC815\uD558\uB294 \uC21C\uAC04 \uB354 \uAE38\uC5B4\uC838\uC694."]
      },
      closer: {
        point: [
          "\uD3B8\uD574\uC9C0\uB824\uBA74 \uD55C \uBC88\uC740 \uC11C\uB85C \uB2E4\uB978 \uC810\uC744 \uC778\uC815\uD558\uB294 \uC790\uB9AC\uAC00 \uD544\uC694\uD574\uC694.",
          "\uC774 \uC0AC\uC774\uB294 \uC6C3\uC73C\uBA74\uC11C \uB118\uC5B4\uAC00\uB294 \uAC8C \uC81C\uC77C \uBE68\uB77C\uC694. \uC9C4\uC9C0\uD55C \uB300\uD654\uB9CC \uC313\uC73C\uBA74 \uAD73\uC5B4\uC694."
        ],
        ban: ["\uB2E4\uB978 \uC0AC\uB78C\uC744 \uC0AC\uC774\uC5D0 \uB450\uACE0 \uBE44\uAD50\uD558\uBA74 \uD55C\uCC38 \uBA40\uC5B4\uC838\uC694. \uB458 \uC0AC\uC774\uC5D0\uC11C\uB9CC \uB9D0\uD558\uC138\uC694."],
        cheat: [
          '"\uADF8 \uBC29\uC2DD\uC740 \uC0DD\uAC01 \uBABB \uD588\uC5B4\uC694"\uB77C\uACE0 \uD55C \uBC88 \uC778\uC815\uD558\uBA74 \uADF8 \uB4A4\uB85C \uBB38\uC774 \uC5F4\uB824\uC694.',
          "\uAC19\uC774 \uC9E7\uAC8C \uBB58 \uD574\uBCF4\uC138\uC694. \uB9D0\uB85C\uB9CC \uB9DE\uCD94\uB824 \uD558\uBA74 \uACC4\uC18D \uC5B4\uAE0B\uB098\uC694."
        ],
        doTogether: ["\uC9E7\uAC8C \uAC19\uC774 \uBB58 \uB9CC\uB4E4\uC5B4\uBCF4\uAE30", "\uC810\uC2EC \uBA54\uB274\uB97C \uC11C\uB85C \uACE8\uB77C\uC8FC\uAE30"],
        fightTogether: ["\uC9C0\uB09C \uC77C\uC744 \uC608\uB85C \uB4DC\uB294 \uAC83\uC774\uC694. \uC624\uB298 \uC77C\uB9CC \uC774\uC57C\uAE30\uD558\uC138\uC694."]
      },
      lens: {
        myLens: [
          "\uB098\uB294 \uC774 \uC0AC\uB78C\uC774 \uBC00\uC5B4\uBD99\uC774\uB294 \uC0AC\uB78C\uC774\uB77C\uACE0 \uBD24\uC5B4\uC694. \uADF8\uAC8C \uAE30\uC900\uC774 \uB2EC\uB77C\uC11C\uB77C\uB294 \uAC78 \uB098\uC911\uC5D0 \uC54C\uC558\uC5B4\uC694.",
          "\uB098\uB294 \uC774 \uC0AC\uB78C\uC774 \uC548 \uBB3C\uB7EC\uC120\uB2E4\uACE0 \uC0DD\uAC01\uD588\uC5B4\uC694. \uC0AC\uC2E4\uC740 \uB098\uB3C4 \uC548 \uBB3C\uB7EC\uC11C\uACE0 \uC788\uC5C8\uC5B4\uC694."
        ],
        theirLens: [
          "\uC774 \uC0AC\uB78C\uC740 \uB098\uB97C \uACB0\uB860\uC744 \uBA3C\uC800 \uB0B4\uB294 \uC0AC\uB78C\uC73C\uB85C \uBD10\uC694. \uADF8\uB798\uC11C \uB530\uB77C\uC624\uB290\uB77C \uC9C0\uCE60 \uB54C\uAC00 \uC788\uC5B4\uC694.",
          "\uC774 \uC0AC\uB78C\uC740 \uB098\uC640 \uB9D0\uC774 \uC548 \uD1B5\uD55C\uB2E4\uACE0 \uB290\uAEF4\uC694. \uD1B5\uD558\uB294 \uBD80\uBD84\uC744 \uD55C \uBC88 \uC9DA\uC5B4\uC8FC\uBA74 \uB2EC\uB77C\uC838\uC694."
        ],
        translated: [
          '"\uB0B4\uAC00 \uC138\uAC8C \uB9D0\uD55C \uAC83 \uAC19\uC544\uC694. \uB2E4\uC2DC \uB9D0\uD574\uBCFC\uAC8C\uC694."',
          '"\uC5B4\uB514\uC11C \uC5B4\uAE0B\uB09C \uAC74\uC9C0 \uD55C \uAC00\uC9C0\uB9CC \uC9DA\uC5B4\uC8FC\uC138\uC694."'
        ],
        experiment: [
          "\uC774\uBC88 \uC8FC\uC5D0 \uD55C \uBC88, \uBC18\uB300 \uC758\uACAC\uC744 \uBA3C\uC800 \uBB3C\uC5B4\uBCF4\uC138\uC694. \uC774 \uC0AC\uC774\uB294 \uADF8 \uD55C \uBC88\uC5D0 \uD480\uB824\uC694.",
          "\uB2E4\uC74C \uD68C\uC758\uC5D0\uC11C \uC0C1\uB300 \uB9D0\uC744 \uD55C \uBC88 \uC694\uC57D\uD574\uC11C \uB418\uBB3C\uC5B4\uBCF4\uC138\uC694. \uC624\uD574\uAC00 \uAC70\uAE30\uC11C \uC904\uC5B4\uC694."
        ]
      }
    },
    pull: {
      nickname: "\uB2F9\uAE30\uB294 \uD798\uC774 \uC13C \uD30C\uD2B8\uB108",
      tag: "\uC18D\uB3C4\uAC00 \uB2EC\uB77C \uBD99\uB294",
      fit: [
        "\uD55C \uC0AC\uB78C\uC774 \uB2F9\uAE30\uBA74 \uD55C \uC0AC\uB78C\uC774 \uB530\uB77C\uC624\uB294 \uACB0\uC774\uB77C, \uC18D\uB3C4\uAC00 \uBD99\uB294 \uC790\uB9AC\uC5D0\uC11C \uC798 \uB9DE\uC544\uC694.",
        "\uAC10\uC774 \uC544\uB2C8\uB77C \uCD94\uC9C4\uB825\uC73C\uB85C \uB9DE\uB294 \uC0AC\uC774\uC608\uC694. \uC2DC\uC791\uD560 \uB54C \uAC19\uC774 \uC788\uC73C\uBA74 \uBE68\uB77C\uC694."
      ],
      fact: [
        "\uD55C \uC0AC\uB78C\uC774 \uC55E\uC11C\uAC00\uACE0 \uD55C \uC0AC\uB78C\uC774 \uB530\uB77C\uC624\uB294 \uAD6C\uB3C4\uAC00 \uBC18\uBCF5\uB3FC\uC694. \uADF8\uB798\uC11C \uBC88\uAC08\uC544 \uC55E\uC11C\uBA74 \uD6E8\uC52C \uC624\uB798 \uAC00\uC694.",
        "\uC774 \uC0AC\uC774\uB294 \uB04C\uB9AC\uB294 \uD798\uC774 \uC138\uC11C \uC2DC\uC791\uC740 \uBE60\uB978\uB370, \uD15C\uD3EC\uAC00 \uB2EC\uB77C \uC911\uAC04\uC5D0 \uD55C \uBC88\uC529 \uBA48\uCDB0\uC694.",
        "\uAC19\uC774 \uC788\uC73C\uBA74 \uC790\uADF9\uC774 \uCEE4\uC694. \uB300\uC2E0 \uD55C \uC0AC\uB78C\uB9CC \uACC4\uC18D \uB9DE\uCD94\uBA74 \uADF8 \uC0AC\uB78C\uC774 \uBA3C\uC800 \uC9C0\uCCD0\uC694."
      ],
      usual: {
        point: [
          "\uD55C \uC0AC\uB78C\uC774 \uB9D0\uC744 \uAC78\uBA74 \uD55C \uC0AC\uB78C\uC774 \uBC1B\uC544\uC8FC\uB294 \uAD6C\uB3C4\uAC00 \uACC4\uC18D \uBC18\uBCF5\uB3FC\uC694.",
          "\uAC19\uC774 \uD558\uBA74 \uC190\uBC1C\uC774 \uBD99\uC5B4\uC694. \uD55C \uC0AC\uB78C\uC774 \uC2DC\uC791\uD558\uBA74 \uD55C \uC0AC\uB78C\uC774 \uB9C8\uBB34\uB9AC\uD558\uB294 \uC2DD\uC73C\uB85C \uB098\uB258\uC5B4\uC694."
        ],
        ban: [
          "\uD55C \uC0AC\uB78C\uB9CC \uACC4\uC18D \uB9DE\uCD94\uBA74 \uADF8 \uC0AC\uB78C \uC548\uC5D0\uC11C \uC870\uC6A9\uD788 \uACC4\uC0B0\uC774 \uC2DC\uC791\uB3FC\uC694. \uC911\uAC04\uC5D0 \uD55C \uBC88 \uBB3C\uC5B4\uBCF4\uC138\uC694.",
          '"\uB124\uAC00 \uD558\uB358 \uB300\uB85C \uD574"\uB294 \uBC30\uB824\uAC00 \uC544\uB2C8\uB77C \uD68C\uD53C\uB85C \uB4E4\uB824\uC694.'
        ],
        cheat: [
          '"\uC774\uBC88\uC5D4 \uB124\uAC00 \uBA3C\uC800 \uC815\uD574\uBD10\uC694"\uB77C\uACE0 \uB118\uAE30\uBA74 \uD310\uC774 \uD3B8\uD574\uC838\uC694.',
          "\uC18D\uB3C4\uB97C \uB9DE\uCD94\uB824 \uD558\uC9C0 \uB9D0\uACE0, \uC5B8\uC81C \uB2E4\uC2DC \uC774\uC57C\uAE30\uD560\uC9C0\uB9CC \uC815\uD574\uB450\uC138\uC694."
        ],
        doTogether: ["\uD55C \uC0AC\uB78C\uC774 \uACC4\uD68D\uD558\uACE0 \uD55C \uC0AC\uB78C\uC774 \uB9C8\uBB34\uB9AC\uD558\uB294 \uC77C", "\uC9E7\uAC8C \uAC19\uC774 \uC6C0\uC9C1\uC5EC\uBCF4\uAE30"]
      },
      fight: {
        point: [
          "\uD55C \uC0AC\uB78C\uC774 \uB2E4\uAC00\uAC00\uBA74 \uD55C \uC0AC\uB78C\uC774 \uBB3C\uB7EC\uB098\uC694. \uD0C0\uC774\uBC0D\uC774 \uACC4\uC18D \uC5C7\uAC08\uB824\uC694.",
          "\uAC10\uC815\uC774 \uC55E\uC11C\uC11C \uB9D0\uC774 \uBE68\uB77C\uC9C0\uACE0, \uADF8 \uC18D\uB3C4\uB97C \uC11C\uB85C \uBABB \uB530\uB77C\uAC00\uC694."
        ],
        ban: [
          '"\uC9C0\uAE08 \uB9D0\uD560 \uAE30\uBD84 \uC544\uB2C8\uC5D0\uC694"\uB85C \uB05D\uB0B4\uBA74 \uB2E4\uC74C\uC5D0 \uB354 \uCEE4\uC838\uC694. \uC2DC\uAC04\uC744 \uC815\uD574\uC11C \uB2E4\uC2DC \uB9D0\uD558\uC138\uC694.',
          "\uD55C \uC0AC\uB78C\uB9CC \uC0AC\uACFC\uD558\uBA74 \uB2E4\uC74C\uC5D0\uB3C4 \uAC19\uC740 \uC77C\uC774 \uBC18\uBCF5\uB3FC\uC694."
        ],
        cheat: [
          '"\uB0B4\uAC00 \uBA3C\uC800 \uC815\uB9AC\uD574\uC11C \uB2E4\uC2DC \uB9D0\uD560\uAC8C\uC694"\uB77C\uACE0 \uC2DC\uAC04\uC744 \uC815\uD558\uBA74 \uBC14\uB85C \uD480\uB824\uC694.',
          "\uC5F0\uB77D\uC744 \uB04A\uC9C0 \uB9D0\uACE0 \uC9E7\uAC8C\uB77C\uB3C4 \uC548\uBD80\uB97C \uB0A8\uAE30\uC138\uC694. \uC774 \uC0AC\uC774\uB294 \uCE68\uBB35\uC774 \uC81C\uC77C \uC138\uAC8C \uB54C\uB824\uC694."
        ],
        doTogether: ["\uC2F8\uC6B4 \uB4A4\uC5D0\uB294 \uC9E7\uAC8C \uB9CC\uB098\uC11C \uC5BC\uAD74 \uBCF4\uACE0 \uB9D0\uD558\uAE30"],
        fightTogether: ["\uC5F0\uB77D\uC744 \uBBF8\uB8E8\uB294 \uAC83\uC774\uC694. \uBBF8\uB8F0\uC218\uB85D \uC0C1\uB300 \uD574\uC11D\uC774 \uB098\uBE60\uC838\uC694."]
      },
      closer: {
        point: [
          "\uAC00\uAE4C\uC6CC\uC9C0\uB824\uBA74 \uD55C \uC0AC\uB78C\uC774 \uBA3C\uC800 \uB9C8\uC74C\uC744 \uAEBC\uB0B4\uB294 \uC21C\uAC04\uC774 \uD544\uC694\uD574\uC694.",
          "\uC774 \uC0AC\uC774\uB294 \uAC19\uC774 \uC788\uB294 \uC2DC\uAC04\uBCF4\uB2E4 \uAC19\uC774 \uC815\uD55C \uC57D\uC18D\uC774 \uB354 \uAC00\uAE5D\uAC8C \uB9CC\uB4E4\uC5B4\uC694."
        ],
        ban: ["\uBC00\uB2F9\uC73C\uB85C \uD655\uC778\uD558\uB824 \uD558\uBA74 \uC0C1\uB300\uAC00 \uBA3C\uC800 \uC9C0\uCCD0\uC694. \uAD81\uAE08\uD558\uBA74 \uADF8\uB0E5 \uBB3C\uC73C\uC138\uC694."],
        cheat: [
          '"\uB2E4\uC74C\uC5D0 \uB610 \uAC19\uC774 \uD574\uC694"\uB77C\uACE0 \uBA3C\uC800 \uB9D0\uD574\uBCF4\uC138\uC694. \uC774 \uC0AC\uC774\uB294 \uADF8 \uD55C\uB9C8\uB514\uB85C \uC774\uC5B4\uC838\uC694.',
          "\uC0C1\uB300\uAC00 \uC88B\uC544\uD558\uB294 \uAC78 \uD558\uB098 \uAE30\uC5B5\uD574\uB480\uB2E4\uAC00 \uAEBC\uB0B4\uBCF4\uC138\uC694. \uBC18\uC751\uC774 \uD655\uC2E4\uD574\uC694."
        ],
        doTogether: ["\uAC19\uC774 \uB2E4\uC74C\uC5D0 \uD560 \uC77C \uD558\uB098 \uC815\uD574\uB450\uAE30", "\uC9E7\uAC8C \uB9CC\uB098\uC11C \uC0B0\uCC45\uD558\uAE30"],
        fightTogether: ["\uB2E4\uC74C \uC57D\uC18D\uC744 \uD750\uB9AC\uB294 \uAC83\uC774\uC694. \uB0A0\uC9DC\uB97C \uC815\uD558\uBA74 \uAD00\uACC4\uAC00 \uC720\uC9C0\uB3FC\uC694."]
      },
      lens: {
        myLens: [
          "\uB098\uB294 \uC774 \uC0AC\uB78C\uC774 \uBA3C\uC800 \uB2E4\uAC00\uC640 \uC8FC\uAE38 \uAE30\uB2E4\uB838\uC5B4\uC694. \uADF8 \uC2DC\uAC04\uC774 \uC0C1\uB300\uC5D0\uAC90 \uB2E4\uB974\uAC8C \uBCF4\uC600\uC5B4\uC694.",
          "\uB098\uB294 \uC774 \uC0AC\uB78C\uC774 \uB9DE\uCDB0\uC8FC\uB294 \uAC8C \uD3B8\uD574\uC11C \uADF8\uB300\uB85C \uBC1B\uC558\uC5B4\uC694. \uADF8\uAC8C \uB2F9\uC5F0\uD574\uC9C0\uBA74 \uC704\uD5D8\uD574\uC694."
        ],
        theirLens: [
          "\uC774 \uC0AC\uB78C\uC740 \uB098\uB97C \uB04C\uACE0 \uAC00\uB294 \uC0AC\uB78C\uC73C\uB85C \uBD10\uC694. \uB530\uB77C\uC624\uB290\uB77C \uC790\uAE30 \uC18D\uB3C4\uB97C \uC783\uC5C8\uC5B4\uC694.",
          "\uC774 \uC0AC\uB78C\uC740 \uB098\uC640\uC758 \uAC70\uB9AC\uB97C \uC7AC\uACE0 \uC788\uC5B4\uC694. \uD55C \uBC88 \uB354 \uBA3C\uC800 \uB9D0\uC744 \uAC78\uBA74 \uD655\uC2E4\uD788 \uAC00\uAE4C\uC6CC\uC838\uC694."
        ],
        translated: [
          '"\uB098 \uC694\uC998 \uB124 \uC18D\uB3C4 \uBABB \uB530\uB77C\uAC14\uC5B4. \uC870\uAE08\uB9CC \uAE30\uB2E4\uB824\uC918."',
          '"\uB2E4\uC74C\uC5D4 \uB0B4\uAC00 \uBA3C\uC800 \uB9D0\uD560\uAC8C. \uAE30\uB2E4\uB9AC\uC9C0 \uB9D0\uACE0."'
        ],
        experiment: [
          "\uC774\uBC88 \uC8FC\uC5D0 \uD55C \uBC88, \uC0C1\uB300\uAC00 \uBA3C\uC800 \uC815\uD558\uAC8C \uB118\uACA8\uBCF4\uC138\uC694. \uC774 \uC0AC\uC774\uB294 \uADF8\uAC8C \uC81C\uC77C \uC798 \uBA39\uD600\uC694.",
          "\uB2E4\uC74C\uC5D0 \uB9CC\uB0A0 \uB0A0\uC744 \uBA3C\uC800 \uC815\uD574\uBCF4\uC138\uC694. \uB04C\uB9AC\uB294 \uD798\uC740 \uC57D\uC18D\uC5D0\uC11C \uC624\uB798\uAC00\uC694."
        ]
      }
    }
  };
  var WORK_ROLE = {
    \uC815\uC778: {
      line: "\uBC1B\uCCD0\uC8FC\uB294 \uCABD\uC774 \uC0C1\uB300\uB77C\uC11C, \uACB0\uC815\uC740 \uB0B4\uAC00 \uD558\uACE0 \uB9C8\uBB34\uB9AC\uB294 \uC0C1\uB300\uAC00 \uD558\uB294 \uD310\uC774\uC5D0\uC694.",
      tip: "\uB0B4\uAC00 \uACE0\uB974\uB294 \uC77C\uC744 \uBBF8\uB8E8\uBA74 \uC0C1\uB300\uAC00 \uB300\uC2E0 \uC815\uD558\uB824\uB2E4 \uC9C0\uCCD0\uC694. \uACB0\uC815\uC740 \uB0B4\uAC00 \uBA3C\uC800 \uB05D\uB0B4 \uC8FC\uC138\uC694."
    },
    \uD3B8\uC778: {
      line: "\uBC29\uD5A5\uC744 \uC9DA\uC5B4\uC8FC\uB294 \uCABD\uC774 \uC0C1\uB300\uB77C\uC11C, \uD310\uC740 \uC0C1\uB300 \uB9D0\uC5D0\uC11C \uC2DC\uC791\uB418\uACE0 \uACB0\uC815\uC740 \uB0B4\uAC00 \uB0B4\uB824\uC694.",
      tip: "\uC870\uC5B8\uC744 \uC9C0\uC801\uC73C\uB85C \uBC1B\uC544\uB4E4\uC774\uBA74 \uC0C1\uB300\uAC00 \uC870\uC6A9\uD788 \uBE60\uC838\uC694. \uBB3C\uC5B4\uBCF8 \uAC83\uB9CC \uB4E4\uC73C\uBA74 \uB3FC\uC694."
    },
    \uC2DD\uC2E0: {
      line: "\uB0B4\uAC00 \uBA3C\uC800 \uC6C0\uC9C1\uC5EC\uC11C \uC0C1\uB300\uB97C \uB04C\uACE0 \uAC00\uB294 \uD310\uC774\uC5D0\uC694. \uC0C1\uB300\uB294 \uB530\uB77C\uC624\uBA74\uC11C \uD310\uC744 \uB113\uD600\uC694.",
      tip: "\uB0B4 \uC18D\uB3C4\uAC00 \uC804\uBD80\uB294 \uC544\uB2C8\uC5D0\uC694. \uD55C \uBC88\uC529 \uBA48\uCDB0\uC11C \uC0C1\uB300\uAC00 \uBB58 \uD558\uACE0 \uC2F6\uC740\uC9C0 \uBB3C\uC5B4\uBCF4\uC138\uC694."
    },
    \uC0C1\uAD00: {
      line: "\uB0B4\uAC00 \uB9D0\uB85C \uBC29\uD5A5\uC744 \uC7A1\uACE0 \uC0C1\uB300\uAC00 \uADF8\uAC78 \uD0A4\uC6B0\uB294 \uD310\uC774\uC5D0\uC694. \uB300\uD654\uAC00 \uBE60\uB974\uACE0 \uACB0\uB860\uB3C4 \uBE68\uB77C\uC694.",
      tip: "\uB9D0\uC774 \uC55E\uC11C\uBA74 \uC0C1\uB300\uB294 \uB530\uB77C\uC624\uB2E4 \uC9C0\uCCD0\uC694. \uC138\uAC8C \uB9D0\uD55C \uB0A0\uC5D4 \uD55C \uBC88 \uB354 \uC815\uC911\uD558\uAC8C \uB9D0\uD574 \uC8FC\uC138\uC694."
    },
    \uC815\uC7AC: {
      line: "\uB0B4\uAC00 \uD310\uC744 \uBC8C\uB9AC\uACE0 \uC0C1\uB300\uAC00 \uC2E4\uC18D\uC744 \uCC59\uAE30\uB294 \uD310\uC774\uC5D0\uC694. \uACB0\uC815\uC740 \uB0B4\uAC00 \uBE68\uB9AC, \uB9C8\uBB34\uB9AC\uB294 \uC0C1\uB300\uAC00 \uB2E8\uB2E8\uD558\uAC8C \uD574\uC694.",
      tip: "\uC0C1\uB300\uAC00 \uD655\uC778\uD558\uB294 \uAC78 \uBABB \uBBFF\uB294 \uAC78\uB85C \uBC1B\uC544\uB4E4\uC774\uBA74 \uC624\uB798 \uBD80\uB52A\uD600\uC694. \uD655\uC778\uC740 \uC131\uACA9\uC774\uC5D0\uC694."
    },
    \uD3B8\uC7AC: {
      line: "\uB0B4\uAC00 \uD06C\uAC8C \uBC8C\uC774\uACE0 \uC0C1\uB300\uAC00 \uB4A4\uB97C \uBC1B\uCE58\uB294 \uD310\uC774\uC5D0\uC694. \uBC8C\uC774\uB294 \uB0B4\uAC00, \uC815\uB9AC\uD558\uB294 \uD798\uC740 \uC0C1\uB300\uAC00 \uC950\uACE0 \uC788\uC5B4\uC694.",
      tip: "\uBC8C\uC778 \uC77C\uC744 \uC0C1\uB300\uAC00 \uB2E4 \uB5A0\uC548\uC73C\uBA74 \uBD88\uB9CC\uC774 \uC313\uC5EC\uC694. \uAC19\uC774 \uD560 \uC77C\uC740 \uCC98\uC74C\uBD80\uD130 \uB098\uB220 \uB450\uC138\uC694."
    },
    \uC815\uAD00: {
      line: "\uAE30\uC900\uC744 \uC138\uC6B0\uB294 \uCABD\uC774 \uC0C1\uB300\uB77C\uC11C, \uACB0\uC815\uC740 \uC0C1\uB300\uAC00 \uD558\uACE0 \uB9DE\uCD94\uB294 \uAC74 \uB0B4\uAC00 \uD558\uB294 \uD310\uC774\uC5D0\uC694.",
      tip: "\uC0C1\uB300 \uAE30\uC900\uC5D0 \uB2E4 \uB9DE\uCD94\uB2E4 \uBCF4\uBA74 \uB0B4 \uBAAB\uC774 \uC0AC\uB77C\uC838\uC694. \uC548 \uB9DE\uB294 \uAC74 \uC548 \uB9DE\uB294\uB2E4\uACE0 \uB9D0\uD574 \uC8FC\uC138\uC694."
    },
    \uD3B8\uAD00: {
      line: "\uC0C1\uB300\uAC00 \uBC00\uACE0 \uB4E4\uC5B4\uC624\uACE0 \uB0B4\uAC00 \uC790\uB9AC\uB97C \uC7A1\uC544\uC8FC\uB294 \uD310\uC774\uC5D0\uC694. \uC18D\uB3C4\uB294 \uC0C1\uB300\uAC00, \uADE0\uD615\uC740 \uB0B4\uAC00 \uC950\uACE0 \uC788\uC5B4\uC694.",
      tip: "\uC0C1\uB300\uAC00 \uC138\uAC8C \uB098\uC62C \uB54C \uAC19\uC774 \uC138\uC9C0\uBA74 \uD310\uC774 \uAE68\uC838\uC694. \uD55C \uBC15\uC790 \uB2A6\uAC8C \uB2F5\uD558\uB294 \uAC8C \uC81C\uC77C \uC138\uC694."
    },
    \uBE44\uACAC: {
      line: "\uBE44\uC2B7\uD55C \uD798\uB07C\uB9AC\uB77C \uC8FC\uB3C4\uAD8C\uC774 \uB0A0\uB9C8\uB2E4 \uBC14\uB00C\uC5B4\uC694. \uC624\uB298\uC740 \uB0B4\uAC00, \uB0B4\uC77C\uC740 \uC0C1\uB300\uAC00 \uBA3C\uC800 \uB098\uC11C\uB294 \uD310\uC774\uC5D0\uC694.",
      tip: "\uB204\uAC00 \uBA3C\uC800\uB0D0\uB85C \uAE30 \uC2F8\uC6C0\uC744 \uD558\uBA74 \uB458 \uB2E4 \uC9C0\uCCD0\uC694. \uC21C\uC11C\uB97C \uD55C \uBC88 \uC815\uD574\uB450\uBA74 \uD3B8\uD574\uC838\uC694."
    },
    \uAC81\uC7AC: {
      line: "\uBE44\uC2B7\uD55C \uD798\uC774 \uC815\uBA74\uC73C\uB85C \uBD80\uB52A\uD788\uB294 \uD310\uC774\uC5D0\uC694. \uC790\uADF9\uC740 \uD070\uB370, \uD55C \uBC88 \uC5B4\uAE0B\uB098\uBA74 \uB458 \uB2E4 \uC548 \uBB3C\uB7EC\uB098\uC694.",
      tip: "\uC774\uAE30\uB294 \uB300\uD654\uB97C \uD558\uB824\uB294 \uC21C\uAC04 \uC0AC\uC774\uAC00 \uC0C1\uD574\uC694. \uACB0\uB860 \uB0B4\uAE30 \uC804\uC5D0 \uD55C \uBC88 \uB04A\uB294 \uAC8C \uC88B\uC544\uC694."
    }
  };
  var WORK_MEET = {
    "\uC0DD:mineToTheirs": {
      title: "\uB0B4\uAC00 \uC0C1\uB300\uB97C \uBC00\uC5B4\uC8FC\uB294 \uC0AC\uC774",
      line: "\uB0B4 \uCABD\uC774 \uC0C1\uB300\uB97C \uBC00\uC5B4\uC8FC\uB294 \uC790\uB9AC\uC608\uC694. \uB0B4\uAC00 \uBA3C\uC800 \uCC59\uAE30\uACE0 \uBA3C\uC800 \uB9D0\uC744 \uAC70\uB294 \uCABD\uC774\uACE0, \uC0C1\uB300\uB294 \uADF8\uAC78 \uBC1B\uC544\uC11C \uCEE4\uC694.",
      tip: "\uCC59\uAE30\uB294 \uCABD\uC774 \uB298 \uB098\uB77C\uC11C, \uBD88\uD3B8\uD55C \uAC78 \uB9D0 \uC548 \uD558\uBA74 \uB098\uB9CC \uC9C0\uCE5C \uCC44\uB85C \uB0A8\uC544\uC694. \uD544\uC694\uD55C \uAC74 \uB9D0\uB85C \uAEBC\uB0B4\uC138\uC694."
    },
    "\uC0DD:theirsToMine": {
      title: "\uC0C1\uB300\uAC00 \uB098\uB97C \uC0B4\uB824\uC8FC\uB294 \uC0AC\uC774",
      line: "\uC0C1\uB300 \uCABD\uC774 \uB098\uB97C \uC0B4\uB824\uC8FC\uB294 \uC790\uB9AC\uC608\uC694. \uC0C1\uB300\uC640 \uC77C\uD558\uBA74 \uB9C9\uD78C \uAC8C \uD480\uB9AC\uACE0 \uACB0\uC815\uB3C4 \uD3C9\uC18C\uBCF4\uB2E4 \uBE68\uB77C\uC694.",
      tip: '\uD3B8\uD55C \uAC8C \uB2F9\uC5F0\uD574\uC9C0\uBA74 \uACE0\uB9C8\uC6B4 \uC904\uC744 \uB193\uCCD0\uC694. \uD55C \uBC88\uC529 "\uB355\uBD84\uC5D0 \uD3B8\uD588\uC5B4\uC694"\uB77C\uACE0 \uB9D0\uD574 \uC8FC\uBA74 \uC624\uB798\uAC00\uC694.'
    },
    "\uADF9:mineToTheirs": {
      title: "\uB0B4\uAC00 \uAE30\uC900\uC744 \uC138\uC6B0\uB294 \uC0AC\uC774",
      line: "\uB0B4 \uCABD\uC774 \uAE30\uC900\uC744 \uC138\uC6B0\uACE0 \uC0C1\uB300\uAC00 \uB9DE\uCD94\uB294 \uC790\uB9AC\uC608\uC694. \uACB0\uC815\uC740 \uBE60\uB978\uB370 \uC0C1\uB300\uAC00 \uC228\uC774 \uCC28\uC694.",
      tip: "\uB0B4\uAC00 \uC633\uC544\uB3C4 \uC138\uAC8C \uB9D0\uD558\uBA74 \uC0C1\uB300\uB294 \uC9C0\uB294 \uB300\uD654\uB85C \uAE30\uC5B5\uD574\uC694. \uACB0\uB860 \uC804\uC5D0 \uD55C \uBC88 \uBB3C\uC5B4\uBCF4\uC138\uC694."
    },
    "\uADF9:theirsToMine": {
      title: "\uC0C1\uB300\uAC00 \uAE30\uC900\uC744 \uC138\uC6B0\uB294 \uC0AC\uC774",
      line: "\uC0C1\uB300\uAC00 \uAE30\uC900\uC744 \uC138\uC6B0\uACE0 \uB0B4\uAC00 \uB9DE\uCD94\uB294 \uC790\uB9AC\uC608\uC694. \uD3B8\uD55C\uB370 \uAC00\uB054 \uB0B4 \uC790\uB9AC\uAC00 \uC0AC\uB77C\uC838\uC694.",
      tip: "\uB9DE\uCD94\uB2E4 \uBCF4\uBA74 \uB0B4 \uBAAB\uC774 \uC904\uC5B4\uC694. \uC548 \uB9DE\uB294 \uAC74 \uC548 \uB9DE\uB294\uB2E4\uACE0 \uB9D0\uD574 \uB450\uB294 \uAC8C \uC774 \uC0AC\uC774\uB97C \uC0B4\uB824\uC694."
    },
    same: {
      title: "\uAC19\uC740 \uAE30\uC6B4\uB07C\uB9AC \uB9CC\uB09C \uC0AC\uC774",
      line: "\uB458 \uB2E4 \uAC19\uC740 \uAE30\uC6B4\uC774\uB77C \uC628\uB3C4\uAC00 \uBE44\uC2B7\uD574\uC694. \uCC98\uC74C\uC5D4 \uD3B8\uD55C\uB370, \uB458 \uB2E4 \uAC19\uC740 \uB370\uC11C \uB9C9\uD788\uBA74 \uADF8\uB0A0\uC740 \uAC19\uC774 \uB9C9\uD600\uC694.",
      tip: "\uAC19\uC740 \uC57D\uC810\uC774 \uAC19\uC740 \uB0A0 \uD130\uC838\uC694. \uD55C \uC0AC\uB78C\uC774 \uC77C\uBD80\uB7EC \uB2E4\uB978 \uBC29\uC2DD\uC744 \uCC3E\uC544\uAC00\uBA74 \uD6E8\uC52C \uD3B8\uD574\uC838\uC694."
    }
  };
  var WORK_PRAISE = {
    \uBE44\uAC81: {
      point: "\uC790\uAE30 \uBC29\uC2DD\uC774 \uD655\uC2E4\uD55C \uC0AC\uB78C\uC774\uB77C, \uAC19\uC774 \uD574\uC900\uB2E4\uB294 \uB9D0\uC5D0 \uD798\uC774 \uB098\uC694.",
      say: "{b} \uB2D8\uC774\uB791 \uAC19\uC774 \uD558\uBA74 \uC77C\uC774 \uBE68\uB77C\uC694. \uB355\uBD84\uC774\uC5D0\uC694."
    },
    \uC2DD\uC0C1: {
      point: "\uD45C\uD604\uC774 \uB9CE\uC740 \uC0AC\uB78C\uC774\uB77C, \uBC18\uC751\uC744 \uBC1B\uC73C\uBA74 \uBC14\uB85C \uAE30\uC6B4\uC774 \uC62C\uB77C\uC640\uC694.",
      say: "{b} \uB2D8\uC774 \uC124\uBA85\uD574\uC8FC\uBA74 \uC774\uD574\uAC00 \uBE68\uB77C\uC694. \uAC10\uC0AC\uD574\uC694."
    },
    \uC7AC\uC131: {
      point: "\uC2E4\uC18D\uC744 \uCC59\uAE30\uB294 \uC0AC\uB78C\uC774\uB77C, \uC4F8\uBAA8\uB97C \uC54C\uC544\uBD10 \uC8FC\uB294 \uB9D0\uC5D0 \uD798\uC774 \uB098\uC694.",
      say: "{b} \uB2D8\uC774 \uC815\uB9AC\uD574\uC8FC\uBA74 \uC77C\uC774 \uAE54\uB054\uD574\uC838\uC694. \uD070 \uB3C4\uC6C0\uC774\uC5D0\uC694."
    },
    \uAD00\uC131: {
      point: "\uAE30\uC900\uC774 \uD655\uC2E4\uD55C \uC0AC\uB78C\uC774\uB77C, \uC2E0\uB8B0\uB97C \uB9D0\uB85C \uBC1B\uC73C\uBA74 \uC624\uB798 \uAE30\uC5B5\uD574\uC694.",
      say: "{b} \uB2D8\uC740 \uB9D0\uD55C \uB300\uB85C \uD574\uC8FC\uC154\uC11C \uBBFF\uC5B4\uC694."
    },
    \uC778\uC131: {
      point: "\uC0DD\uAC01\uC774 \uAE4A\uC740 \uC0AC\uB78C\uC774\uB77C, \uC54C\uC544\uBD10 \uC8FC\uB294 \uB9D0\uC774 \uC870\uC6A9\uD788 \uC624\uB798 \uB0A8\uC544\uC694.",
      say: "{b} \uB2D8\uC774 \uC9DA\uC5B4\uC900 \uB355\uC5D0 \uB193\uCE5C \uAC78 \uC7A1\uC558\uC5B4\uC694."
    }
  };
  var FRIEND_FIX = [
    [/이미 오래된 커플 같은데/, "\uC774\uBBF8 \uC624\uB798\uB41C \uB2E8\uC9DD \uAC19\uC740\uB370"],
    [/\\"그냥 보고 싶었어요\\"/g, '"\uADF8\uB0E5 \uB9CC\uB098\uACE0 \uC2F6\uC5C8\uC5B4\uC694"'],
    [/\\"아까 그 말 때문에 잠이 안 왔어요\\"/g, '"\uC544\uAE4C \uADF8 \uB9D0 \uB54C\uBB38\uC5D0 \uACC4\uC18D \uC0DD\uAC01\uB0AC\uC5B4\uC694"'],
    [/편한 게 설렘을 대신하지는 않아요/, "\uD3B8\uD55C \uAC8C \uC7AC\uBBF8\uB97C \uB300\uC2E0\uD558\uC9C0\uB294 \uC54A\uC544\uC694"],
    [/설렘 온도차/, "\uC628\uB3C4\uCC28 \uC788\uB294 \uC0AC\uC774"],
    [/둘은 확 끌리는데/, "\uB458\uC740 \uD655 \uBD99\uB294\uB370"],
    [/둘은 확실히 끌리는데/, "\uB458\uC740 \uD655\uC2E4\uD788 \uC138\uAC8C \uBD80\uB52A\uD788\uB294\uB370"],
    [/끌리는 건 확실한데/, "\uB9DE\uB294 \uAC74 \uD655\uC2E4\uD55C\uB370"],
    [/끌리는데 부딪히는/, "\uBD80\uB52A\uD788\uBA74\uC11C \uBD99\uB294"]
  ];
  function friendTone(text) {
    let out = String(text || "");
    FRIEND_FIX.forEach(([re2, to]) => {
      out = out.replace(re2, to);
    });
    return out;
  }

  // src/ui/feed.js
  var pad22 = (n2) => String(n2).padStart(2, "0");
  function dropStrayQuote(s2, q3) {
    let open = false;
    let last = -1;
    for (let i2 = 0; i2 < s2.length; i2 += 1) {
      if (s2[i2] !== q3) continue;
      open = !open;
      last = i2;
    }
    if (!open) return s2;
    return s2.slice(0, last) + s2.slice(last + 1);
  }
  function safe(text) {
    let s2 = String(text == null ? "" : text);
    s2 = s2.replace(/\b(undefined|null|NaN)\b/g, "");
    s2 = s2.replace(/\{\w+\}/g, "");
    s2 = s2.replace(/["']\s*["']/g, "");
    s2 = dropStrayQuote(s2, '"');
    s2 = dropStrayQuote(s2, "'");
    return s2.replace(/\s{2,}/g, " ").trim();
  }
  function sentences(text) {
    const s2 = String(text || "").replace(/\s+/g, " ").trim();
    if (!s2) return [];
    const out = [];
    let buf = "";
    let quote = false;
    for (const ch of s2) {
      buf += ch;
      if (ch === '"' || ch === "\u201C" || ch === "\u201D") quote = ch === "\u201C" ? true : ch === "\u201D" ? false : !quote;
      if (!quote && (ch === "." || ch === "!" || ch === "?")) {
        if (buf.trim()) out.push(buf.trim());
        buf = "";
      }
    }
    if (buf.trim()) out.push(buf.trim());
    return out;
  }
  function clip(text, max = 46) {
    const list2 = sentences(safe(text));
    if (!list2.length) return "";
    const s2 = list2[0];
    if (s2.length <= max) return s2;
    let cut = s2.slice(0, max);
    const sp = cut.lastIndexOf(" ");
    if (sp > max * 0.6) cut = cut.slice(0, sp);
    const open = Math.max(cut.lastIndexOf('"'), cut.lastIndexOf("\u201C"));
    if (open > 0 && !/["”]/.test(cut.slice(open + 1))) cut = cut.slice(0, open);
    return `${cut.replace(/[,.·\s]+$/, "")}\u2026`;
  }
  var normText = (s2) => String(s2 || "").replace(/[\s.,!?~·"'“”‘’]/g, "");
  function h32(str) {
    let h2 = 2166136261;
    for (let i2 = 0; i2 < str.length; i2 += 1) {
      h2 ^= str.charCodeAt(i2);
      h2 = Math.imul(h2, 16777619);
    }
    return Math.abs(h2);
  }
  function makeLedger() {
    const seen = /* @__PURE__ */ new Set();
    return {
      seen,
      has: (t2) => seen.has(normText(t2)),
      add: (t2) => {
        if (t2) seen.add(normText(t2));
      },
      /** 풀에서 아직 안 쓴 문장을 고른다. 다 썼으면 그중 가장 안 쓴 걸 돌려준다 */
      pick(pool, seed = "") {
        const arr = (pool || []).filter((x2) => x2);
        if (!arr.length) return "";
        const start = h32(String(seed)) % arr.length;
        for (let k2 = 0; k2 < arr.length; k2 += 1) {
          const cand = arr[(start + k2) % arr.length];
          if (!seen.has(normText(cand))) {
            seen.add(normText(cand));
            return cand;
          }
        }
        return arr[start];
      },
      pickMany(pool, n2, seed = "") {
        const out = [];
        for (let i2 = 0; i2 < n2; i2 += 1) {
          const v3 = this.pick(pool, `${seed}|${i2}`);
          if (v3 && !out.includes(v3)) out.push(v3);
        }
        return out;
      }
    };
  }

  // src/core/parseInput.js
  var pad23 = (n2) => String(n2).padStart(2, "0");
  function birthText(birth = "") {
    const digits = String(birth).replace(/\D/g, "");
    if (digits.length !== 8) return "";
    return `${digits.slice(0, 4)}.${digits.slice(4, 6)}.${digits.slice(6, 8)}`;
  }
  function formatBirthTyping(raw = "") {
    const digits = String(raw).replace(/\D/g, "").slice(0, 8);
    if (digits.length <= 4) return digits;
    if (digits.length <= 6) return `${digits.slice(0, 4)}.${digits.slice(4)}`;
    return `${digits.slice(0, 4)}.${digits.slice(4, 6)}.${digits.slice(6)}`;
  }
  function parseBirth(raw = "") {
    const digits = String(raw).replace(/\D/g, "");
    if (digits.length !== 8) return "";
    const y2 = Number(digits.slice(0, 4));
    const m2 = Number(digits.slice(4, 6));
    const d2 = Number(digits.slice(6, 8));
    if (!(y2 >= 1900 && y2 <= 2099)) return "";
    if (!(m2 >= 1 && m2 <= 12)) return "";
    if (!(d2 >= 1 && d2 <= 31)) return "";
    const dt = new Date(y2, m2 - 1, d2);
    if (dt.getFullYear() !== y2 || dt.getMonth() !== m2 - 1 || dt.getDate() !== d2) return "";
    return `${y2}-${pad23(m2)}-${pad23(d2)}`;
  }
  function timeText(time = "") {
    return /^\d{2}:\d{2}$/.test(String(time)) ? String(time) : "";
  }
  function timeParts(time = "") {
    const t2 = timeText(time);
    if (!t2) return { ampm: "AM", text: "" };
    const h2 = Number(t2.slice(0, 2));
    const m2 = t2.slice(3, 5);
    if (h2 === 0) return { ampm: "AM", text: `12:${m2}` };
    if (h2 < 12) return { ampm: "AM", text: `${pad23(h2)}:${m2}` };
    if (h2 === 12) return { ampm: "PM", text: `12:${m2}` };
    return { ampm: "PM", text: `${pad23(h2 - 12)}:${m2}` };
  }
  function parseTime(raw = "", ampm = "AM") {
    const text = String(raw).trim();
    if (!text) return "";
    const digits = text.replace(/\D/g, "");
    if (!digits) return "";
    let hh;
    let mm;
    if (text.includes(":")) {
      const [h2, m2 = "0"] = text.split(":");
      hh = Number(h2.replace(/\D/g, ""));
      mm = Number(String(m2).replace(/\D/g, "") || 0);
    } else if (digits.length <= 2) {
      hh = Number(digits);
      mm = 0;
    } else {
      hh = Number(digits.slice(0, digits.length - 2));
      mm = Number(digits.slice(-2));
    }
    if (!Number.isFinite(hh) || !Number.isFinite(mm)) return "";
    if (mm < 0 || mm > 59) return "";
    if (hh < 0 || hh > 24) return "";
    if (hh <= 12) {
      if (hh === 12) hh = ampm === "PM" ? 12 : 0;
      else if (ampm === "PM") hh += 12;
    }
    if (hh === 24 && mm > 0) return "";
    if (hh === 24) hh = 0;
    return `${pad23(hh)}:${pad23(mm)}`;
  }

  // src/ui/views.js
  var hanjaOfStem = (stem) => (STEM_IMAGE[stem] || {}).hanja || "";
  var hanjaOfBranch = (branch) => (BRANCH_IMAGE[branch] || {}).hanja || "";
  var elLabel2 = (e2) => ELEMENT_LABEL[e2] || e2 || "";
  var es = (t2) => esc(safe(t2));
  var decMark = (code) => ({ O: "\u25CB", X: "\xD7", "\u25B3": "\u25B3" })[code] || code || "";
  function genderSeg(prefix, value = "") {
    return `<div class="seg" role="group" aria-label="\uC131\uBCC4" data-seg="${prefix}">
    <button type="button" data-act="gender" data-target="${prefix}" data-value="F" class="${value === "F" ? "on" : ""}" aria-pressed="${value === "F" ? "true" : "false"}">\uC5EC\uC131</button>
    <button type="button" data-act="gender" data-target="${prefix}" data-value="M" class="${value === "M" ? "on" : ""}" aria-pressed="${value === "M" ? "true" : "false"}">\uB0A8\uC131</button>
  </div>
  <input type="hidden" id="${prefix}-gender" value="${value}"/>`;
  }
  function relationSeg(prefix, value = "") {
    return `<div class="seg" role="group" aria-label="\uAD00\uACC4" data-rel-seg="${prefix}">
    ${RELATIONS.map((r2) => `<button type="button" data-act="relation" data-target="${prefix}" data-value="${r2}" class="${value === r2 ? "on" : ""}" aria-pressed="${value === r2 ? "true" : "false"}">${r2}</button>`).join("")}
  </div>
  <input type="hidden" id="${prefix}-relation" value="${value}"/>`;
  }
  function timeField(prefix, value = "") {
    const t2 = timeParts(value);
    return `<div class="label">\uCD9C\uC0DD\uC2DC\uAC04 <span class="opt">\uBAA8\uB974\uBA74 \uB118\uC5B4\uAC00\uB3C4 \uB428</span></div>
    <div class="time-row">
      <div class="seg seg-sm ampm" role="group" aria-label="\uC624\uC804 \uC624\uD6C4" data-seg="${prefix}-ampm">
        <button type="button" data-act="ampm" data-target="${prefix}" data-value="AM" class="${t2.ampm === "AM" ? "on" : ""}" aria-pressed="${t2.ampm === "AM" ? "true" : "false"}">\uC624\uC804</button>
        <button type="button" data-act="ampm" data-target="${prefix}" data-value="PM" class="${t2.ampm === "PM" ? "on" : ""}" aria-pressed="${t2.ampm === "PM" ? "true" : "false"}">\uC624\uD6C4</button>
      </div>
      <div class="inputwrap">
        <input class="input typing" type="text" inputmode="numeric" autocomplete="off" id="${prefix}-time" value="${esc(t2.text)}" placeholder="\uC608: 0930" maxlength="5" aria-label="\uCD9C\uC0DD\uC2DC\uAC04 (\uC608: 0930 \uB610\uB294 9:30)"/>
        <span class="input-hint">\uC5EC\uAE30\uC5D0 \uC785\uB825</span>
      </div>
      <button type="button" class="btn ghost sm tgl" data-act="time-none" data-target="${prefix}">\uC2DC\uAC04 \uBAA8\uB984</button>
    </div>
    <input type="hidden" id="${prefix}-ampm" value="${t2.ampm}"/>
    <p class="input-guide">0930\uC774\uB098 9:30\uCC98\uB7FC \uB123\uC73C\uBA74 \uB3FC\uC694.</p>`;
  }
  function birthField(prefix, p3 = {}) {
    const cal = p3.cal === "lunar" ? "lunar" : "solar";
    const leap = p3.leap ? "1" : "0";
    const note = cal === "lunar" ? lunarNote({ birth: p3.birth, cal, leap: Boolean(p3.leap) }) : "";
    return `<div class="field" data-birth-field="${prefix}">
      <div class="label"><span data-cal-label>${cal === "lunar" ? "\uC74C\uB825 \uC0DD\uB144\uC6D4\uC77C" : "\uC0DD\uB144\uC6D4\uC77C"}</span>
        <span class="opt">\uC774\uAC70 \uD558\uB098\uB85C \uC0AC\uC8FC\uAC00 \uB098\uC634</span></div>
      <div class="seg seg-sm" role="group" aria-label="\uC591\uB825 \uC74C\uB825" data-seg="${prefix}-cal">
        <button type="button" data-act="cal" data-target="${prefix}" data-value="solar" class="${cal === "solar" ? "on" : ""}" aria-pressed="${cal === "solar" ? "true" : "false"}">\uC591\uB825</button>
        <button type="button" data-act="cal" data-target="${prefix}" data-value="lunar" class="${cal === "lunar" ? "on" : ""}" aria-pressed="${cal === "lunar" ? "true" : "false"}">\uC74C\uB825</button>
      </div>
      <div class="inputwrap mt8">
        <input class="input typing" type="text" inputmode="numeric" autocomplete="off" id="${prefix}-birth" value="${esc(birthText(p3.birth))}" placeholder="\uC608: 1992.05.14" maxlength="10" aria-label="\uC0DD\uB144\uC6D4\uC77C (\uC608: 1992.05.14)"/>
        <span class="input-hint">\uC5EC\uAE30\uC5D0 \uC785\uB825</span>
      </div>
      <div class="seg seg-sm mt8" role="group" aria-label="\uD3C9\uB2EC \uC724\uB2EC" data-leap-seg="${prefix}" ${cal === "lunar" ? "" : "hidden"}>
        <button type="button" data-act="leap" data-target="${prefix}" data-value="0" class="${leap === "0" ? "on" : ""}" aria-pressed="${leap === "0" ? "true" : "false"}">\uD3C9\uB2EC</button>
        <button type="button" data-act="leap" data-target="${prefix}" data-value="1" class="${leap === "1" ? "on" : ""}" aria-pressed="${leap === "1" ? "true" : "false"}">\uC724\uB2EC</button>
      </div>
      <input type="hidden" id="${prefix}-cal" value="${cal}"/>
      <input type="hidden" id="${prefix}-leap" value="${leap}"/>
      <p class="input-guide">\uC22B\uC790 8\uC790\uB9AC\uB85C \uB123\uC73C\uBA74 1992.05.14\uB85C \uC815\uB9AC\uB3FC\uC694.</p>
      <p class="birth-note ${note ? "" : "hidden"}" id="${prefix}-cal-note" data-cal-note>${esc(note)}</p>
    </div>`;
  }
  var STEP_LABELS = ["\uAE30\uBCF8 \uC815\uBCF4", "\uC0DD\uB144\uC6D4\uC77C", "\uC2DC\uAC04"];
  function stepForm({ id, prefix, person, submitLabel, step = 1, withRelation = false, needName = true, extra = "", attrs = "" }) {
    const s2 = Math.min(3, Math.max(1, Number(step) || 1));
    return `<form id="${id}" autocomplete="off" data-step="${s2}" ${attrs}>
    <div class="fsteps" data-fsteps>
      ${STEP_LABELS.map((lab2, i2) => `<span class="fstep-pill ${s2 === i2 + 1 ? "on" : ""} ${s2 > i2 + 1 ? "done" : ""}" data-step-pill="${i2 + 1}">
        <b>${pad22(i2 + 1)}</b>${lab2}</span>`).join("")}
    </div>
    <div class="fstep" data-fstep="1">
      <div class="field">
        <label class="label" for="${prefix}-name">\uC774\uB984 / \uBCC4\uBA85 <span class="opt">${needName ? "\uD544\uC218" : "\uC120\uD0DD"} \xB7 16\uC790\uAE4C\uC9C0</span></label>
        <div class="inputwrap">
          <input class="input" id="${prefix}-name" placeholder="${withRelation ? "\uC608: \uAE40\uB300\uB9AC" : "\uB098"}" value="${esc(person.name || (withRelation ? "" : "\uB098"))}" maxlength="16" aria-label="\uC774\uB984 \uB610\uB294 \uBCC4\uBA85 (16\uC790\uAE4C\uC9C0)"/>
          <span class="input-hint">\uC5EC\uAE30\uC5D0 \uC785\uB825</span>
        </div>
      </div>
      ${withRelation ? `<div class="field"><div class="label">\uAD00\uACC4 <span class="opt">\uD544\uC218 \xB7 \uB9D0\uD22C\uAC00 \uC5EC\uAE30\uC11C \uAC08\uB824\uC694</span></div>${relationSeg(prefix, person.relation || "")}</div>` : ""}
      <div class="field"><div class="label">\uC131\uBCC4 <span class="opt">\uD544\uC218 \xB7 \uB300\uC6B4\xB7\uC778\uC5F0 \uD574\uC11D\uC5D0 \uC4F0\uC5EC\uC694</span></div>${genderSeg(prefix, person.gender || "")}</div>
      ${extra}
    </div>
    <div class="fstep" data-fstep="2" ${s2 === 2 ? "" : "hidden"}>
      ${birthField(prefix, person)}
    </div>
    <div class="fstep" data-fstep="3" ${s2 === 3 ? "" : "hidden"}>
      <div class="field">${timeField(prefix, person.time || "")}</div>
      <p class="fstep-note">\uC2DC\uAC04\uC744 \uB123\uC73C\uBA74 \uB124 \uBC88\uC9F8 \uAE30\uB465\uAE4C\uC9C0 \uCC44\uC6CC\uC838\uC694. \uBAB0\uB77C\uB3C4 \uC9C0\uAE08 \uACB0\uACFC\uB294 \uB098\uC640\uC694.</p>
    </div>
    <div class="fstep-nav">
      <button type="button" class="btn ghost" data-act="step-back" ${s2 === 1 ? "disabled" : ""}>\uC774\uC804</button>
      <button type="button" class="btn primary" data-act="step-next" ${s2 === 3 ? "hidden" : ""}>\uB2E4\uC74C</button>
      <button type="submit" class="btn primary" ${s2 === 3 ? "" : "hidden"}>${es(submitLabel)}</button>
    </div>
  </form>`;
  }
  function tenGodPanelHtml(sd, key) {
    const p3 = sd && sd.panels ? sd.panels[key] : null;
    if (!p3) return "";
    const head = `<div class="tghead"><span class="tgpill">${es(p3.label)}</span><span class="tgstage">${es(p3.stageText)}</span></div>
    <p class="tglead">${es(p3.lead)}</p>`;
    if (p3.empty) {
      return `<div class="tengod" data-tengod-panel data-pillar="${p3.key}">
      ${head}
      <div class="tgempty">
        <p>\uCD9C\uC0DD\uC2DC\uAC04\uC744 \uB123\uC73C\uBA74 \uB9D0\uB144\xB7\uC18D\uB9C8\uC74C \uC790\uB9AC\uAE4C\uC9C0 \uCC44\uC6CC\uC838\uC694.</p>
        <button type="button" class="btn ghost sm" data-act="edit-me-time">\uCD9C\uC0DD\uC2DC\uAC04 \uC785\uB825\uD558\uAE30</button>
      </div>
    </div>`;
    }
    const rows2 = p3.rows.map((r2) => `<div class="tgrow">
      <div class="tgtag">${es(r2.tag)}</div>
      <div class="tgtop"><span class="tgname">${es(r2.name)}</span><span class="tgplain">${es(r2.plain)}</span></div>
      <p class="tgdesc">${es(r2.desc)}</p>
      <p class="tgread">${es(r2.read)}</p>
    </div>`).join("");
    return `<div class="tengod" data-tengod-panel data-pillar="${p3.key}">${head}<div class="tgrows">${rows2}</div></div>`;
  }
  function rxItemHtml(app2, it2) {
    if (it2.checks) {
      return `<div class="rx">
      <p class="rx-t">${es(it2.title)}</p>
      ${it2.checks.map((c2) => {
        var _a;
        const on = Boolean((_a = app2.checks) == null ? void 0 : _a[c2.id]);
        return `<button class="chk ${on ? "on" : ""}" data-act="check-item" data-check="${c2.id}" aria-pressed="${on ? "true" : "false"}">
        <span class="box" aria-hidden="true"></span><span class="tx">${es(c2.text)}</span></button>`;
      }).join("")}
    </div>`;
    }
    const bodyText = it2.key === "golden" ? "" : it2.body;
    const lines = it2.rows ? it2.rows.map((r2) => `<p class="rx-b"><span class="k">${es(r2.k)}</span>${es(clip(r2.v, 54))}</p>`).join("") : bodyText ? `<p class="rx-b">${es(clip(bodyText, 96))}</p>` : "";
    const links = (it2.links || []).map((l2) => `<p class="rx-b"><span class="k">${es(l2.name)} ${l2.score}\uC810</span>${es(clip(l2.line, 44))}</p>`).join("");
    const chips = (it2.chips || []).map((c2) => `<span class="achip">${es(c2.k)} ${es(c2.v)}</span>`).join("");
    return `<div class="rx"><p class="rx-t">${es(it2.title)}</p>${lines}${links}${chips ? `<div class="rx-chips">${chips}</div>` : ""}${it2.chip ? `<div class="rx-chips"><span class="achip">${es(it2.chip)}</span></div>` : ""}</div>`;
  }
  function prescriptionSheetHtml(app2) {
    const h2 = app2.todayHub;
    if (!h2) return "";
    return `<h2>\uC624\uB298\uC758 \uCC98\uBC29</h2>
    <p class="sub">\uC624\uB298 \uD558\uB8E8\uC5D0\uB9CC \uC4F0\uB294 \uAC83\uB4E4\uC774\uC5D0\uC694. \uD574\uCE58\uC6B4 \uAC74 \uB20C\uB7EC\uC11C \uCCB4\uD06C\uD574\uB450\uC138\uC694.</p>
    ${(h2.chapters || []).map((ch) => `<div class="rxg">
      <p class="rxg-k">${es(ch.title)}</p>
      ${(ch.items || []).map((it2) => rxItemHtml(app2, it2)).join("")}
    </div>`).join("")}`;
  }
  function dayCardHtml(app2, sel) {
    if (!sel) return "";
    const red = sel.level === "bad" || sel.level === "caution";
    const check = red ? pick(DAY_CHECK[sel.level === "bad" ? "bad" : "caution"], `${sel.date}|check`) : "";
    return `<div class="cd-top"><span class="cd-date">${sel.month}\uC6D4 ${sel.day}\uC77C</span><span class="cd-iljin">${es(sel.iljinLabel)}</span></div>
    <div class="cd-score">${sel.score}<i>\uC810</i><span class="cd-word">${es(sel.levelWord)}</span></div>
    <p class="cd-line">${es(clip(sel.line, 80))}</p>
    <div class="chips">
      <span class="chip ac">${decMark(sel.decision.code)} ${es(sel.decision.label)}</span>
      <span class="chip">${es(clip(sel.relLine, 28))}</span>
    </div>
    ${red ? `<div class="p-calm day-calm">
      <p class="pc-note">${es(CALM.calendar)}</p>
      <p class="pc-check"><span class="pcc-k">\uC774\uB0A0 \uCC59\uAE38 \uAC83</span>${es(check)}</p>
    </div>` : ""}`;
  }
  function yearSheetHtml(app2) {
    var _a, _b;
    const chips = app2.yearChips || [];
    const y2 = (_b = (_a = app2.ui.month) == null ? void 0 : _a.y) != null ? _b : app2.todayDate.getFullYear();
    if (!chips.length) return '<p class="sub">\uC544\uC9C1 \uB2EC\uB825\uC744 \uC900\uBE44\uD558\uACE0 \uC788\uC5B4\uC694.</p>';
    return `<h2>${y2}\uB144 12\uB2EC</h2>
    <p class="sub">\uB2EC\uB9C8\uB2E4 \uC6B4\uC138\uB9CC \uC9DA\uC5C8\uC5B4\uC694. \uB2EC\uC744 \uB204\uB974\uBA74 \uADF8 \uB2EC \uB2EC\uB825\uC73C\uB85C \uAC00\uC694.</p>
    <div class="ychips">
      ${chips.map((c2) => `<button class="ychip ${c2.level}" data-act="jump-month" data-month="${c2.month}"><b>${c2.month}\uC6D4</b><span>${es(c2.word)}</span><span>${es(c2.pillar)} \xB7 ${es(c2.stemGod)}</span></button>`).join("")}
    </div>
    <button class="btn ghost mt16" data-act="close-sheet">\uB2EB\uAE30</button>`;
  }
  var FIT_GLYPH = {
    bond: { g: "\u7D50", en: "TIED CLOSE" },
    spark: { g: "\u706B", en: "SPARK" },
    magnet: { g: "\u5F15", en: "PULL" },
    mirror: { g: "\u93E1", en: "MIRROR" },
    rival: { g: "\u7AF6", en: "RIVALS" },
    comfy: { g: "\u5B89", en: "EASY" },
    pushpull: { g: "\u63A8", en: "PUSH & PULL" },
    clash: { g: "\u885D", en: "CLASH" },
    tension: { g: "\u5F35", en: "TENSION" }
  };
  var CLASH_GLYPH = {
    bond: { g: "\u7DE9", en: "TOO CLOSE" },
    spark: { g: "\u71E5", en: "BURNS FAST" },
    magnet: { g: "\u504F", en: "ONE SIDED" },
    mirror: { g: "\u540C", en: "TOO SAME" },
    rival: { g: "\u8F03", en: "COMPARE" },
    comfy: { g: "\u920D", en: "GETS DULL" },
    pushpull: { g: "\u7D2F", en: "TIRING" },
    clash: { g: "\u7570", en: "DIFFERENT" },
    tension: { g: "\u7DCA", en: "TIGHT" }
  };
  function voiceOf(pair2, relation, L2) {
    const arch = pair2.arch;
    const seed = pair2.pairKey;
    if (relation === "\uB3D9\uB8CC") {
      const g2 = WORK_VOICE[WORK_GROUP[pair2.archKey] || "fit"];
      return {
        nickname: g2.nickname,
        tag: g2.tag,
        fact: L2.pick(g2.fact, `${seed}|wfact`),
        fit: L2.pick(g2.fit || [], `${seed}|wfit`),
        lens: {
          myLens: L2.pick(g2.lens.myLens, `${seed}|wmy`),
          theirLens: L2.pick(g2.lens.theirLens, `${seed}|wtheir`),
          translated: L2.pick(g2.lens.translated, `${seed}|wtr`),
          experiment: L2.pick(g2.lens.experiment, `${seed}|wexp`)
        },
        sit: (key) => g2[key] || g2.usual
      };
    }
    const fix = relation === "\uCE5C\uAD6C" ? friendTone : (t2) => t2;
    const label = relation === "\uCE5C\uAD6C" ? FRIEND_LABEL[pair2.archKey] : null;
    return {
      nickname: label ? label.nickname : arch.nickname,
      tag: label ? label.tag : arch.tag,
      fact: fix(L2.pick(arch.factBomb, `${seed}|fact`)),
      fit: fix(L2.pick(arch.fit || [], `${seed}|fit`)),
      lens: {
        myLens: fix(L2.pick(arch.lens.myLens, `${seed}|my`)),
        theirLens: fix(L2.pick(arch.lens.theirLens, `${seed}|their`)),
        translated: fix(L2.pick(arch.lens.translated, `${seed}|tr`)),
        experiment: fix(L2.pick(arch.lens.experiment, `${seed}|exp`))
      },
      sit: (key) => arch[key] || arch.usual
    };
  }
  function pairView(app2) {
    const pair2 = app2.pair;
    const { a: a2, b: b2 } = pair2;
    const rel = relationOf(b2);
    const meta = metaOf(rel);
    const L2 = makeLedger();
    const voice = voiceOf(pair2, rel, L2);
    const sit = app2.ui.situation || "usual";
    const sitPool = voice.sit(sit) || voice.sit("usual");
    const fightPool = voice.sit("fight");
    const closerPool = voice.sit("closer");
    const fightPoint = L2.pick(fightPool.point, `${pair2.pairKey}|fight|p`);
    const point = L2.pick(sitPool.point, `${pair2.pairKey}|${sit}|p`);
    const fitPoint = voice.fit || "";
    const bans = L2.pickMany(sitPool.ban, 2, `${pair2.pairKey}|${sit}|ban`);
    const cheatsRaw = L2.pickMany(sitPool.cheat, 2, `${pair2.pairKey}|${sit}|cheat`);
    const together = L2.pick(sitPool.doTogether, `${pair2.pairKey}|${sit}|do`);
    const fightBans = L2.pickMany(fightPool.ban, 2, `${pair2.pairKey}|fight|ban`);
    const fightCheats = L2.pickMany(fightPool.cheat, 2, `${pair2.pairKey}|fight|cheat`);
    const fightAfter = L2.pick(fightPool.doTogether || fightPool.fightTogether, `${pair2.pairKey}|fight|after`);
    const closerPoint = L2.pick(closerPool.point, `${pair2.pairKey}|closer|p`);
    const closerCheats = L2.pickMany(closerPool.cheat, 2, `${pair2.pairKey}|closer|cheat`);
    const role = powerDynamic(a2, b2);
    const roleLine = rel === "\uB3D9\uB8CC" ? { ...role, ...WORK_ROLE[role.god] || WORK_ROLE.\uBE44\uACAC } : role;
    const origin = originOf(a2, b2);
    const meet = rel === "\uB3D9\uB8CC" ? WORK_MEET[origin.elementKey] || WORK_MEET.same : origin.meet;
    const goldenInfo = pairGolden(pair2, app2.today);
    const golden = goldenInfo.label;
    const avoidHour = goldenInfo.avoid || "";
    const mode = app2.ui.pairMode === "life" ? "life" : "work";
    const day = todayPairView(pair2, app2.today, golden);
    const contra = day.verdict === "caution" ? ["\uBA3C\uC800 \uB2E4\uAC00", "\uBA3C\uC800 \uC5F0\uB77D", "\uBA3C\uC800 \uB9D0"] : ["\uC904\uC774\uBA74", "\uAE30\uB2E4\uB824", "\uBE44\uC6CC"];
    const clean = cheatsRaw.filter((t2) => !contra.some((w2) => String(t2).includes(w2)));
    const contraCheats = cheatsRaw.filter((t2) => contra.some((w2) => String(t2).includes(w2)));
    const cheats = [...clean, ...contraCheats].slice(0, 2);
    const rem = remedyOf(pair2, day.verdict);
    const action2 = clean[1] || together || rem.action || cheats[1] || "";
    const fit = FIT_GLYPH[pair2.archKey] || { g: "\u901F", en: "SAME SPEED" };
    const clash = CLASH_GLYPH[pair2.archKey] || { g: "\u7570", en: "DIFFERENT" };
    const praise = rel === "\uB3D9\uB8CC" ? WORK_PRAISE[b2.godDominant] || WORK_PRAISE.\uBE44\uAC81 : rem.praise;
    const praiseLine = String(praise.say || "").replace(/\{b\}/g, b2.name);
    const loveLine = rel === "\uC5F0\uC778" ? LOVE_LINE[pair2.archKey] || "" : "";
    return {
      pair: pair2,
      a: a2,
      b: b2,
      rel,
      meta,
      sit,
      voice,
      fightPoint,
      point,
      fitPoint,
      bans,
      cheats,
      action2,
      together,
      fightBans,
      fightCheats,
      fightAfter,
      closerPoint,
      closerCheats,
      roleLine,
      origin,
      meet,
      golden,
      avoidHour,
      mode,
      day,
      rem,
      fit,
      clash,
      praiseLine,
      loveLine
    };
  }
  var BRANCH_ANIMAL = {
    \uC790: "\uC950",
    \uCD95: "\uC18C",
    \uC778: "\uD638\uB791\uC774",
    \uBB18: "\uD1A0\uB07C",
    \uC9C4: "\uC6A9",
    \uC0AC: "\uBC40",
    \uC624: "\uB9D0",
    \uBBF8: "\uC591",
    \uC2E0: "\uC6D0\uC22D\uC774",
    \uC720: "\uB2ED",
    \uC220: "\uAC1C",
    \uD574: "\uB3FC\uC9C0"
  };
  var EL_NAME = { \uBAA9: "\uB098\uBB34", \uD654: "\uBD88", \uD1A0: "\uD759", \uAE08: "\uC1E0", \uC218: "\uBB3C" };
  function iljuOf(p3) {
    const dayP = p3.pillars && p3.pillars.day || [];
    const stem = p3.dayStem || dayP[0] || "";
    const branch = p3.dayBranch || dayP[1] || "";
    return {
      name: p3.name,
      ko: `${stem}${branch}`,
      hanja: `${hanjaOfStem(stem)}${hanjaOfBranch(branch)}`,
      animal: BRANCH_ANIMAL[branch] || "",
      element: `${EL_NAME[p3.dayElement] || elLabel2(p3.dayElement)}${p3.dayBranchElement && p3.dayBranchElement !== p3.dayElement ? ` \xB7 ${EL_NAME[p3.dayBranchElement] || elLabel2(p3.dayBranchElement)}` : ""}`
    };
  }
  function selfLongData(app2) {
    var _a, _b, _c, _d, _e2, _f, _g, _h, _i, _j;
    const sd = app2.sajuDetail;
    const r2 = app2.self;
    const h2 = app2.todayHub;
    const f2 = app2.todayFortune;
    if (!sd || !r2 || !h2) return null;
    const me2 = app2.state.me || {};
    const day = sd.pillars.find((p3) => p3.isDay) || {};
    const byKey = Object.fromEntries(sd.pillars.map((p3) => [p3.key, p3]));
    const cells = ["hour", "day", "month", "year"].map((k2) => {
      const p3 = byKey[k2];
      if (!p3) return { key: k2, label: "\uC2DC\uC8FC", empty: true };
      return {
        key: k2,
        label: p3.label,
        hanja: `${p3.stemHanja}${p3.branchHanja}`,
        ganji: `${p3.stem}${p3.branch}`,
        god: p3.stemGod,
        isDay: p3.isDay
      };
    });
    const checks = (((_b = (((_a = h2.chapters.find((c2) => c2.key === "night")) == null ? void 0 : _a.items) || []).find((i2) => i2.key === "checks")) == null ? void 0 : _b.checks) || []).map((c2) => c2.text);
    const cal = app2.calendar;
    const cells30 = ((cal == null ? void 0 : cal.rows) || []).flat().filter((c2) => c2.date);
    const goodDays = cells30.filter((c2) => c2.level === "good").map((c2) => c2.day);
    const careDays = cells30.filter((c2) => c2.level === "bad" || c2.level === "caution").map((c2) => c2.day);
    const el2 = ((_c = app2.today) == null ? void 0 : _c.stemElement) || sd.dayElement;
    const yongHow = (sd.yongsin.how || []).filter(Boolean);
    const itemOf = (ch, k2) => {
      var _a2;
      return (((_a2 = (h2.chapters || []).find((c2) => c2.key === ch)) == null ? void 0 : _a2.items) || []).find((i2) => i2.key === k2) || {};
    };
    const nightItem = (k2) => itemOf("night", k2);
    const peopleItem = (k2) => itemOf("people", k2);
    const workItems = ["worktime", "money", "focus", "distract"].map((k2) => {
      const it2 = itemOf("work", k2);
      return { title: it2.title || "", body: it2.body || "" };
    }).filter((x2) => x2.body);
    const bite = nightItem("bite");
    const wb = app2.dailyWellbeing;
    const wellbeing = sd.hasHour && wb ? {
      label: wb.label || "",
      body: wb.body || "",
      condLabel: ((_e2 = (_d = wb.today) == null ? void 0 : _d.condition) == null ? void 0 : _e2.label) || "",
      condLine: ((_g = (_f = wb.today) == null ? void 0 : _f.condition) == null ? void 0 : _g.line) || "",
      meals: (wb.meals || []).map((m2) => ({ when: m2.when || "", menu: m2.menu || m2.base || "" })),
      eat: (wb.eat || []).map((x2) => typeof x2 === "string" ? { name: x2, why: "" } : { name: x2.name || "", why: x2.why || "" }).filter((x2) => x2.name),
      sleep: wb.sleep || "",
      workout: wb.workout || (wb.activity || [])[0] || "",
      avoid: (wb.avoid || []).filter(Boolean)
    } : null;
    return {
      name: me2.name || "\uB098",
      dateLabel: todayLabel(app2.todayDate),
      nickname: r2.character.nickname,
      tag: r2.character.tag,
      modeLabel: sd.hasHour ? "\uCD9C\uC0DD\uC2DC\uAC04\uAE4C\uC9C0 \uBCF8 \uC0AC\uC8FC" : "\uC0DD\uB144\uC6D4\uC77C\uB85C \uBCF8 \uC0AC\uC8FC",
      chips: [sd.geukguk.name, sd.strength.label, `${sd.dayElementLabel} \uC77C\uAC04`].filter(Boolean),
      meLine: [
        me2.name || "\uB098",
        birthText(me2.birth) || "",
        me2.time || "\uC2DC\uAC04 \uBAA8\uB984",
        me2.gender === "M" ? "\uB0A8\uC131" : "\uC5EC\uC131",
        me2.cal === "lunar" ? "\uC74C\uB825" : "\uC591\uB825"
      ].filter(Boolean).join(" \xB7 "),
      today: {
        element: el2,
        elementLabel: elLabel2(el2),
        iljinLabel: h2.iljinLabel,
        score: h2.score,
        tierWord: h2.tierWord,
        line: h2.summary.line,
        headline: h2.summary.headline || "",
        amulet: h2.amulet,
        decision: h2.summary.decision,
        mistake: h2.summary.mistake,
        move: h2.summary.move,
        golden: h2.golden,
        lucky: {
          color: ((_h = f2 == null ? void 0 : f2.lucky) == null ? void 0 : _h.color) || "",
          direction: ((_i = f2 == null ? void 0 : f2.lucky) == null ? void 0 : _i.direction) || "",
          place: ((_j = f2 == null ? void 0 : f2.lucky) == null ? void 0 : _j.place) || ""
        },
        luckyDetail: {
          color: "\uAC00\uBC29\xB7\uC9C0\uAC11\xB7\uC785\uB294 \uC637 \uD55C \uC870\uAC01\uC774\uBA74 \uCDA9\uBD84\uD574\uC694.",
          direction: "\uC549\uB294 \uC790\uB9AC\uB098 \uAC77\uB294 \uCF54\uC2A4\uB97C \uADF8\uCABD\uC73C\uB85C \uC7A1\uC544\uBCF4\uC138\uC694.",
          place: "\uCEE4\uD53C \uD55C \uC794\uC744 \uB4E4\uACE0 \uC549\uC744 \uACF3\uC744 \uC774 \uC790\uB9AC\uB85C \uC815\uD574\uB450\uBA74 \uC88B\uC544\uC694.",
          time: itemOf("day", "golden").body || ""
        },
        bite: { body: bite.body || "", chips: bite.chips || [] },
        work: workItems,
        people: {
          talk: peopleItem("talk").body || "",
          handle: peopleItem("handle").body || "",
          words: peopleItem("words").body || ""
        },
        night: {
          empty: nightItem("empty").body || "",
          chance: nightItem("chance").body || "",
          night: nightItem("night").body || ""
        },
        wellbeing,
        wellbeingNote: "\uCD9C\uC0DD\uC2DC\uAC04\uC744 \uB123\uC73C\uBA74 \uC624\uB298 \uCEE8\uB514\uC158 \uD328\uD134\uAE4C\uC9C0 \uB9DE\uCDB0 \uB4DC\uB824\uC694.",
        points: ((f2 == null ? void 0 : f2.points) || []).map((p3) => ({ k: p3.k, v: p3.v })),
        checks: checks.filter(Boolean)
      },
      ilju: {
        hanja: `${day.stemHanja || ""}${day.branchHanja || ""}`,
        ko: `${day.stem || ""}${day.branch || ""}\uC77C\uC8FC`,
        dayPoint: sd.dayPoint,
        nickname: r2.character.nickname,
        tag: r2.character.tag,
        fact: r2.character.fact,
        innate: r2.innate,
        stem: day.stem || "",
        stemHanja: day.stemHanja || "",
        stemElement: elLabel2(day.stemElement),
        stemImage: day.stemImage || "",
        tags: [`${sd.strong.label} \uAE30\uC6B4`, `${sd.weak.label} \uBD80\uC871`, sd.geukguk.name].filter(Boolean),
        geukgukPlain: sd.geukguk.plain,
        geukgukDesc: sd.geukguk.desc,
        geukgukBasis: sd.geukguk.basis,
        cells,
        hasHour: sd.hasHour
      },
      element: {
        bars: sd.bars,
        overflowing: sd.overflowing || [],
        emptyEls: sd.emptyEls || [],
        strengthScore: sd.strength.score,
        strengthLabel: sd.strength.label,
        strengthDesc: sd.strength.desc,
        strong: sd.strong,
        strongLife: sd.strong.life || {},
        weak: sd.weak,
        weakLife: sd.weak.life || {},
        fit: String(sd.geukguk.fit || "").split(" \xB7 ").filter(Boolean),
        geukgukName: sd.geukguk.name,
        godTopLabel: sd.godTopLabel,
        yongsin: { label: sd.yongsin.label, why: sd.yongsin.why, how: yongHow }
      },
      areas: (sd.areas || []).map((a2) => ({ key: a2.key, title: a2.title, head: a2.head, body: a2.body, tip: a2.tip })),
      flow: {
        daeun: sd.daeun.current,
        daeunList: (sd.daeun.list || []).slice(0, 8),
        daeunStart: sd.daeun.startAge,
        year: sd.year,
        month: sd.month,
        cal: {
          label: (cal == null ? void 0 : cal.label) || "",
          goodDays,
          careDays,
          careCount: careDays.length
        }
      },
      caption: "\uC7AC\uBBF8\uB85C \uBCF4\uB294 \uCF58\uD150\uCE20\uC608\uC694 \xB7 \uB0B4 \uC815\uBCF4\uB294 \uC774 \uAE30\uAE30\uC5D0\uB9CC \uC800\uC7A5\uB3FC\uC694"
    };
  }
  function chemiLongData(app2) {
    var _a, _b, _c, _d, _e2, _f, _g, _h, _i, _j, _k;
    if (!app2.pair) return null;
    const v3 = pairView(app2);
    const { pair: pair2, a: a2, b: b2, meta, day, rem, voice } = v3;
    const between = (day || {}).between || {};
    const talk = (day || {}).talk || {};
    const state = (day || {}).state || {};
    return {
      dateLabel: todayLabel(app2.todayDate),
      kicker: meta.kicker,
      situationLabel: ((_a = (meta.situations || SITUATIONS).find((s2) => s2.key === v3.sit)) == null ? void 0 : _a.label) || "",
      a: iljuOf(a2),
      b: iljuOf(b2),
      nickname: voice.nickname,
      tag: voice.tag,
      score: pair2.score,
      bandLabel: pair2.band.label,
      bandLine: pair2.band.line,
      todayScore: pair2.todayScore,
      todayBandLabel: ((_b = pair2.todayBand) == null ? void 0 : _b.label) || "",
      howLabel: ((_c = pair2.how) == null ? void 0 : _c.label) || "",
      howBadge: ((_d = pair2.how) == null ? void 0 : _d.badge) || "",
      relLabel: relationOf(b2),
      stemLine: pair2.stemLine || pair2.stemRelation || "",
      stemRelation: pair2.stemRelation || "",
      branchRelation: pair2.branchRelation || "",
      dayStem: { a: a2.dayStem || "", b: b2.dayStem || "" },
      dayBranch: { a: a2.dayBranch || "", b: b2.dayBranch || "" },
      roleLine: v3.roleLine || {},
      today: {
        head: between.head || "",
        line: state.line || "",
        tip: state.tip || "",
        bonds: between.bonds || "",
        advice: between.advice || "",
        avoid: between.avoid || "",
        topic: talk.topic || "",
        place: talk.place || "",
        golden: v3.golden || "",
        verdict: (day == null ? void 0 : day.verdict) || "",
        action1: (v3.cheats || [])[0] || "",
        action2: v3.action2 || v3.together || "",
        remAction: rem.action || "",
        remPlace: rem.place || ""
      },
      meet: { title: ((_e2 = v3.meet) == null ? void 0 : _e2.title) || "", line: ((_f = v3.meet) == null ? void 0 : _f.line) || "", tip: ((_g = v3.meet) == null ? void 0 : _g.tip) || "" },
      fill: (((_h = v3.origin) == null ? void 0 : _h.fill) || []).filter(Boolean),
      fit: {
        point: v3.point || "",
        fitPoint: v3.fitPoint || "",
        together: v3.together || "",
        closer: v3.closerPoint || "",
        cheats: (v3.cheats || []).filter(Boolean),
        bans: (v3.bans || []).filter(Boolean)
      },
      clash: {
        point: v3.fightPoint || "",
        bans: (v3.fightBans || []).filter(Boolean),
        cheats: (v3.fightCheats || []).filter(Boolean),
        after: v3.fightAfter || "",
        myLens: ((_i = voice.lens) == null ? void 0 : _i.myLens) || "",
        theirLens: ((_j = voice.lens) == null ? void 0 : _j.theirLens) || "",
        translated: ((_k = voice.lens) == null ? void 0 : _k.translated) || ""
      },
      rx: [
        { k: "01", t: "\uC9C0\uB8B0", s: "\uC624\uB298 \uD53C\uD574\uC57C \uD560 \uC790\uB9AC", v: between.avoid || "" },
        { k: "02", t: "\uCCAB \uB9C8\uB514", s: "\uC624\uB298 \uBC14\uB85C \uB358\uC9C8 \uD55C\uB9C8\uB514", v: rem.opener || "" },
        { k: "03", t: "\uD55C \uBC29", s: "\uAE30\uBD84 \uD480\uB9AC\uB294 \uB9D0", v: v3.praiseLine || "" },
        { k: "04", t: "\uC790\uB9AC", s: "\uC5B4\uC6B8\uB9AC\uB294 \uACF3 \xB7 \uD53C\uD560 \uC57D\uC18D", v: rem.place || "" }
      ].filter((x2) => x2.v),
      els: { a: a2.elementCount || {}, b: b2.elementCount || {}, aEl: a2.dayElement, bEl: b2.dayElement },
      caption: "\uC7AC\uBBF8\uB85C \uBCF4\uB294 \uCF58\uD150\uCE20\uC608\uC694 \xB7 \uC0AC\uB78C\uC744 \uB2E8\uC815\uD558\uC9C0 \uC54A\uC544\uC694"
    };
  }
  function stepFormHtml(o2) {
    return stepForm(o2);
  }
  function shareVoiceFor(pair2) {
    const rel = relationOf(pair2.b);
    const meta = metaOf(rel);
    const L2 = makeLedger();
    const v3 = voiceOf(pair2, rel, L2);
    const sit = v3.sit("usual") || {};
    const rawBan = L2.pick(sit.ban, `${pair2.pairKey}|share|ban`) || "";
    const ban = rel === "\uCE5C\uAD6C" ? friendTone(rawBan) : rawBan;
    return {
      relation: rel,
      kicker: meta.kicker,
      coverLabel: meta.coverLabel,
      nickname: v3.nickname,
      tag: v3.tag,
      fact: v3.fact,
      ban
    };
  }

  // src/ui/flow.js
  var es2 = (t2) => esc(safe(t2));
  var decMark2 = (code) => ({ O: "\u25CB", X: "\xD7", "\u25B3": "\u25B3" })[code] || code || "";
  var REL_WORD = { in: "\uBC1B\uB294 \uB0A0", out: "\uB0B4\uBCF4\uB0B4\uB294 \uB0A0", same: "\uAC19\uC740 \uB0A0", press: "\uB20C\uB9AC\uB294 \uB0A0", push: "\uBBF8\uB294 \uB0A0" };
  var CP = (t2) => t2 ? `<p class="bn-cp">${es2(t2)}</p>` : "";
  var FBTN = (label, act, extra = "") => `<button type="button" class="bn-fbtn" data-act="${act}" ${extra}>${es2(label)}</button>`;
  var CACT = (btns) => {
    const list2 = (btns || []).filter(Boolean);
    return list2.length ? `<div class="bn-cact">${list2.join("")}</div>` : "";
  };
  function splitSent(t2) {
    const s2 = String(t2 || "").trim();
    const m2 = s2.match(/^[^.!?。]*[.!?。]/);
    if (!m2) return [s2, ""];
    return [m2[0].trim(), s2.slice(m2[0].length).trim()];
  }
  function fcard(o2 = {}) {
    const { tone = "c-white", span = "", cls = "", style = "", label = "", big = "", bigCls = "", body = "", foot = "", tag = "div", attrs = "" } = o2;
    const klass = ["bn-c", tone, span, cls].filter(Boolean).join(" ");
    return `<${tag} class="${klass}"${style ? ` style="${style}"` : ""}${attrs ? ` ${attrs}` : ""}>` + (label ? `<span class="bn-ck">${es2(label)}</span>` : "") + (big ? `<span class="bn-cv${bigCls ? ` ${bigCls}` : ""}">${big}</span>` : "") + (body ? `<div class="bn-cb">${body}</div>` : "") + (foot ? `<span class="bn-cf">${es2(foot)}</span>` : "") + `</${tag}>`;
  }
  function calDayCards(app2, sel) {
    var _a, _b, _c;
    if (!sel) {
      return fcard({
        tone: "c-white",
        span: "wide",
        label: "\uACE0\uB978 \uB0A0",
        big: "12\uB2EC \uB2EC\uB825 \uBCF4\uAE30",
        body: CP("\uADF8\uB0A0 \uD558\uB8E8\uB97C \uC5EC\uAE30\uC11C \uD480\uC5B4 \uB4DC\uB824\uC694.")
      });
    }
    const red = sel.level === "bad" || sel.level === "caution";
    const check = red ? pick(DAY_CHECK[sel.level === "bad" ? "bad" : "caution"], `${sel.date}|check`) : "";
    const doLine = pick(DAY_DO[sel.level] || DAY_DO.normal, `${sel.date}|do`);
    const avoidLine = (DAY_AVOID[sel.level] || DAY_AVOID.normal).join(" \xB7 ");
    return [
      fcard({
        tone: red ? "c-care" : "c-lime",
        span: "wide",
        label: `${sel.month}\uC6D4 ${sel.day}\uC77C \xB7 ${sel.levelWord}`,
        big: `<b class="bn-cnum">${sel.score}</b><i class="bn-cnum-i">\uC810</i>`,
        body: CP(sel.line) + CP(sel.relLine),
        foot: `${sel.iljinLabel} \xB7 ${sel.elementLabel} \uAE30\uC6B4`
      }),
      fcard({
        tone: "c-white",
        label: "\uC77C\uC9C4",
        big: `<span class="bn-cv sm">${es2(sel.iljinLabel)}</span>`,
        body: CP(`${sel.elementLabel} \uAE30\uC6B4\uC774 \uB4E4\uC5B4\uC624\uB294 \uB0A0`)
      }),
      fcard({
        tone: "c-ink",
        label: "\uACB0\uC815",
        big: `<span class="bn-cv sm">${decMark2((_a = sel.decision) == null ? void 0 : _a.code)} ${es2((_b = sel.decision) == null ? void 0 : _b.label)}</span>`,
        body: CP((_c = sel.decision) == null ? void 0 : _c.why)
      }),
      fcard({
        tone: "c-lime",
        label: "\uD574\uC57C \uD560 \uAC83",
        big: `<span class="bn-cv sm">${es2(splitSent(doLine)[0])}</span>`,
        body: CP(splitSent(doLine)[1]),
        attrs: 'data-fc="do"'
      }),
      fcard({
        tone: "c-care",
        label: "\uD53C\uD560 \uAC83",
        big: `<span class="bn-cv sm">${es2(avoidLine)}</span>`,
        body: CP("\uC774 \uD558\uB098\uB9CC \uCC38\uC544\uB3C4 \uADF8\uB0A0 \uD558\uB8E8\uAC00 \uD3B8\uD574\uC838\uC694."),
        attrs: 'data-fc="avoid"'
      }),
      fcard({
        tone: "c-white",
        label: "\uCC59\uAE38 \uAC83",
        big: `<span class="bn-cv sm">${es2(check || "\uB2F5\uC7A5\uC740 \uD55C \uBC15\uC790 \uB2A6\uAC8C \uBCF4\uB0B4\uAE30")}</span>`,
        body: CP(check ? "\uC774\uB0A0 \uC2E4\uC81C\uB85C \uCC59\uAE38 \uD589\uB3D9 \uD558\uB098\uC608\uC694." : "\uC870\uC2EC\uD560 \uB0A0\uC740 \uC774 \uD558\uB098\uB9CC \uCC59\uAE30\uBA74 \uB3FC\uC694."),
        attrs: 'data-fc="check"'
      }),
      fcard({
        tone: "c-lav",
        label: "\uADF8\uB0A0\uC758 \uACB0",
        big: `<span class="bn-cv sm">${es2(REL_WORD[sel.relKey] || "\uADF8\uB0A0")} \xB7 ${es2(sel.branchRel)}</span>`,
        body: CP(sel.relLine),
        attrs: 'data-fc="rel"'
      }),
      red ? fcard({ tone: "c-white", span: "wide", label: "\uD55C \uAC00\uC9C0\uB9CC", big: "\uCEE8\uB514\uC158\uACFC \uB9D0\uC2E4\uC218\uB9CC \uCC59\uAE30\uBA74 \uB3FC\uC694", body: CP(CALM.calendar) }) : "",
      fcard({
        tone: "c-white",
        span: "wide",
        label: "\uB354 \uBCF4\uAE30",
        big: "\uC62C\uD574 \uC5F4\uB450 \uB2EC\uC744 \uD55C \uBC88\uC5D0",
        body: CACT([FBTN("12\uB2EC \uBCF4\uAE30", "year-sheet"), FBTN("\uC0AC\uC8FC \uADFC\uAC70", "open-why", 'data-why="today-1"')])
      })
    ].join("");
  }

  // src/ui/bento.js
  var es3 = (t2) => esc(safe(t2));
  var decMark3 = (code) => ({ O: "\u25CB", X: "\xD7", "\u25B3": "\u25B3" })[code] || code || "";
  function dayCardInner(sel) {
    if (!sel) return '<span class="bn-k">\uACE0\uB978 \uB0A0</span><span class="bn-big"><span class="bn-q">\uB0A0\uC9DC\uB97C \uB20C\uB7EC \uBCF4\uC138\uC694</span></span>';
    const red = sel.level === "bad" || sel.level === "caution";
    return `<span class="bn-k">${sel.month}\uC6D4 ${sel.day}\uC77C \xB7 \uD558\uB8E8 \uC810\uC218</span>
    <span class="bn-mid">${es3(sel.relLine)}</span>
    <span class="bn-big"><b data-count="${sel.score}">${sel.score}</b><i>\uC810</i><em class="bn-word">${es3(sel.levelWord)}</em></span>
    <span class="bn-s">${es3(sel.line)}</span>
    <span class="bn-tags"><span class="bn-tag">${es3(sel.iljinLabel)}</span><span class="bn-tag">${decMark3(sel.decision.code)} ${es3(sel.decision.label)}</span>${red ? '<span class="bn-tag care">\uC870\uC2EC\uD560 \uB0A0</span>' : '<span class="bn-tag good">\uC88B\uC740 \uB0A0</span>'}</span>`;
  }

  // src/ui/share.js
  var W2 = 1080;
  var H2 = 1350;
  var PAD = 76;
  var SERIF = "'Noto Serif KR', 'Noto Serif CJK KR', 'Nanum Myeongjo', serif";
  var SANS = "'Pretendard Variable', Pretendard, -apple-system, 'Apple SD Gothic Neo', sans-serif";
  var MONO = "'Archivo', 'Helvetica Neue', Arial, sans-serif";
  var C2 = {
    bg: "#ffffff",
    ink: "#141310",
    ink2: "#3b3831",
    ink3: "#6e6a61",
    ink4: "#9a958b",
    hair: "rgba(20,19,16,0.15)",
    hair2: "#ddd6c9",
    accent: "#c93a2e",
    surface: "#faf9f6"
  };
  function rule(ctx, y2, color = C2.ink, width = 2, x1 = PAD, x2 = W2 - PAD) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y2);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
  function wrapText(ctx, text, maxWidth, maxLines = 99) {
    const words = String(text || "").split(/(\s+)/).filter((s2) => s2 !== "");
    const lines = [];
    let line = "";
    const pushLong = (token) => {
      let rest = token;
      while (ctx.measureText(rest).width > maxWidth && rest.length > 1) {
        let cut = rest.length;
        while (cut > 1 && ctx.measureText(rest.slice(0, cut)).width > maxWidth) cut -= 1;
        lines.push(rest.slice(0, cut));
        rest = rest.slice(cut);
      }
      return rest;
    };
    for (const w2 of words) {
      const test = line + w2;
      if (line && ctx.measureText(test).width > maxWidth) {
        lines.push(line.trimEnd());
        line = /^\s+$/.test(w2) ? "" : pushLong(w2.trimStart());
      } else {
        line = test;
      }
    }
    if (line.trim()) lines.push(line.trimEnd());
    if (lines.length <= maxLines) return lines;
    const out = lines.slice(0, maxLines);
    out[maxLines - 1] = out[maxLines - 1].replace(/.$/, "\u2026");
    return out;
  }
  function drawLines(ctx, lines, x2, y2, lh) {
    lines.forEach((l2, i2) => ctx.fillText(l2, x2, y2 + lh * i2));
  }
  function base(ctx) {
    ctx.canvas.width = W2;
    ctx.canvas.height = H2;
    ctx.fillStyle = C2.bg;
    ctx.fillRect(0, 0, W2, H2);
  }
  function masthead(ctx, dateLabel = "", issue = "VOL.12") {
    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "left";
    ctx.fillStyle = C2.accent;
    ctx.fillRect(PAD, 78, 12, 12);
    ctx.fillStyle = C2.ink;
    ctx.font = `700 34px ${MONO}`;
    ctx.fillText("SAJU-CHEMI", PAD + 26, 92);
    ctx.textAlign = "right";
    ctx.fillStyle = C2.ink3;
    ctx.font = `500 22px ${MONO}`;
    ctx.fillText(`${issue}${dateLabel ? ` \xB7 ${dateLabel}` : ""}`, W2 - PAD, 90);
    ctx.textAlign = "left";
    rule(ctx, 122, C2.ink, 2);
  }
  function footer(ctx, left = "", right = "SAJU-CHEMI", bottom = H2 - 86) {
    rule(ctx, bottom - 46, C2.hair, 2);
    ctx.fillStyle = C2.ink3;
    ctx.font = `500 22px ${SANS}`;
    ctx.textAlign = "left";
    const txt = wrapText(ctx, left, W2 - PAD * 2 - 220, 2);
    drawLines(ctx, txt, PAD, bottom, 30);
    ctx.textAlign = "right";
    ctx.fillStyle = C2.ink4;
    ctx.font = `600 22px ${MONO}`;
    ctx.fillText(right, W2 - PAD, bottom);
    ctx.textAlign = "left";
  }
  function drawTodayCard(canvas, data) {
    const ctx = canvas.getContext("2d");
    base(ctx);
    masthead(ctx, data.dateLabel, "SAJU-CHEMI TODAY");
    ctx.fillStyle = C2.ink3;
    ctx.font = `500 24px ${MONO}`;
    ctx.fillText(`${data.name} \xB7 \uC624\uB298\uC758 \uBD80\uC801`, PAD, 196);
    ctx.fillStyle = C2.ink;
    ctx.font = `700 38px ${SANS}`;
    ctx.fillText(data.iljinLabel || "", PAD, 250);
    if (data.decision) {
      ctx.fillStyle = C2.accent;
      ctx.font = `500 24px ${MONO}`;
      ctx.fillText(`\uC624\uB298 \uACB0\uC815 \xB7 ${data.decision.code} \xB7 ${data.decision.label}`, PAD, 292);
    }
    ctx.fillStyle = C2.ink;
    ctx.font = `700 64px ${SERIF}`;
    const lineLines = wrapText(ctx, data.amulet || "", W2 - PAD * 2, 2);
    drawLines(ctx, lineLines, PAD, 410, 80);
    let y2 = 410 + (lineLines.length - 1) * 80;
    y2 += 60;
    rule(ctx, y2, C2.ink, 2);
    y2 += 54;
    ctx.fillStyle = C2.ink3;
    ctx.font = `500 20px ${MONO}`;
    ctx.fillText("\uC624\uB298 \uD55C \uC904", PAD, y2);
    y2 += 44;
    ctx.fillStyle = C2.ink2;
    ctx.font = `400 32px ${SANS}`;
    const headLines = wrapText(ctx, data.headline || "", W2 - PAD * 2, 3);
    drawLines(ctx, headLines, PAD, y2, 44);
    y2 += (headLines.length - 1) * 44 + 56;
    ctx.fillStyle = C2.accent;
    ctx.font = `700 118px ${MONO}`;
    ctx.fillText(String(data.score || 0), PAD - 4, y2 + 100);
    const sw = ctx.measureText(String(data.score || 0)).width;
    ctx.fillStyle = C2.ink3;
    ctx.font = `500 20px ${MONO}`;
    ctx.fillText("\uC624\uB298 \uC9C0\uC218", PAD + 2, y2 + 136);
    ctx.fillStyle = C2.ink;
    ctx.font = `700 38px ${SANS}`;
    ctx.fillText(data.tierWord || "", PAD + sw + 40, y2 + 66);
    ctx.fillStyle = C2.ink3;
    ctx.font = `400 26px ${SANS}`;
    ctx.fillText("\uB0B4 \uC0AC\uC8FC\uC640 \uC624\uB298 \uB0A0\uC9DC\uB85C \uACC4\uC0B0\uD55C \uAC12", PAD + sw + 40, y2 + 108);
    const boxY = Math.min(y2 + 190, H2 - 320);
    rule(ctx, boxY, C2.hair, 2);
    const half = (W2 - PAD * 2) / 2;
    ctx.strokeStyle = C2.hair;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(PAD + half, boxY + 16);
    ctx.lineTo(PAD + half, Math.min(boxY + 150, H2 - 140));
    ctx.stroke();
    [
      { label: "\uD53C\uD560 \uC2E4\uC218", value: data.mistake, x: PAD, ac: true },
      { label: "\uBA39\uD788\uB294 \uD55C \uC218", value: data.move, x: PAD + half + 24, ac: false }
    ].forEach((b2) => {
      ctx.textAlign = "left";
      ctx.fillStyle = b2.ac ? C2.accent : C2.ink3;
      ctx.font = `500 20px ${MONO}`;
      ctx.fillText(b2.label, b2.x, boxY + 50);
      ctx.fillStyle = C2.ink;
      ctx.font = `400 30px ${SANS}`;
      const lines = wrapText(ctx, b2.value || "", half - 40, 3);
      drawLines(ctx, lines, b2.x, boxY + 100, 40);
    });
    footer(ctx, "\uC624\uB298 \uD558\uB8E8 \uBD80\uC801 \xB7 \uB9E4\uC77C \uC0C8\uB85C \uBC14\uB01C", "SAJU-CHEMI TODAY");
  }
  function downloadCanvas(canvas, filename) {
    return new Promise((resolve) => {
      const url = canvas.toDataURL("image/png");
      const a2 = document.createElement("a");
      a2.href = url;
      a2.download = filename || "chemi-card.png";
      document.body.appendChild(a2);
      a2.click();
      setTimeout(() => {
        document.body.removeChild(a2);
      }, 100);
      resolve(url);
    });
  }

  // src/ui/shareLong.js
  var W3 = 1080;
  var PAD2 = 56;
  var GAP = 22;
  var CARD_R = 26;
  var CARD_PAD_X = 32;
  var CARD_PAD_Y = 28;
  var BORDER = 3;
  var F2 = {
    sans: "'Pretendard Variable', Pretendard, -apple-system, 'Apple SD Gothic Neo', 'Malgun Gothic', BlinkMacSystemFont, sans-serif",
    hand: "'Gaegu', 'Noto Sans KR', -apple-system, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif"
  };
  var C3 = {
    paper: "#f3efe4",
    card: "#fffefa",
    ink: "#292524",
    muted: "#57534e",
    faint: "#8a8378",
    wood: "#65a30d",
    woodBg: "#dcfce7",
    fire: "#ef4444",
    fireInk: "#b91c1c",
    fireBg: "#fee2e2",
    earth: "#d97706",
    earthBg: "#fef3c7",
    metalBg: "#f5f5f4",
    water: "#38bdf8",
    waterInk: "#1d4ed8",
    waterBg: "#dbeafe",
    pen: "#2563eb",
    stamp: "#dc2626",
    tape: "rgba(254, 249, 195, .9)",
    track: "#e6dfd0",
    fluoro: "#bbf7d0"
  };
  var EL_LINE = { \uBAA9: "#65a30d", \uD654: "#ef4444", \uD1A0: "#d97706", \uAE08: "#a8a29e", \uC218: "#38bdf8" };
  var EL_INK = { \uBAA9: "#4d7c0f", \uD654: "#b91c1c", \uD1A0: "#b45309", \uAE08: "#78716c", \uC218: "#1d4ed8" };
  var EL_BG = { \uBAA9: C3.woodBg, \uD654: C3.fireBg, \uD1A0: C3.earthBg, \uAE08: C3.metalBg, \uC218: C3.waterBg };
  var ELS = ["\uBAA9", "\uD654", "\uD1A0", "\uAE08", "\uC218"];
  var EL_NAME2 = { \uBAA9: "\uB098\uBB34", \uD654: "\uBD88", \uD1A0: "\uD759", \uAE08: "\uC1E0", \uC218: "\uBB3C" };
  var EL_HANJA2 = { \uBAA9: "\u6728", \uD654: "\u706B", \uD1A0: "\u571F", \uAE08: "\u91D1", \uC218: "\u6C34" };
  var DEC_MARK = { O: "\u25CB", X: "\xD7", "\u25B3": "\u25B3" };
  var widthCache = /* @__PURE__ */ new Map();
  function charW(ctx, ch) {
    const key = `${ctx.font}|${ch}`;
    let w2 = widthCache.get(key);
    if (w2 === void 0) {
      w2 = ctx.measureText(ch).width;
      widthCache.set(key, w2);
    }
    return w2;
  }
  function strW(ctx, str) {
    let total = 0;
    for (const ch of String(str)) total += charW(ctx, ch);
    return total;
  }
  function wrapText2(ctx, text, maxWidth) {
    const out = [];
    String(text == null ? "" : text).split("\n").forEach((para) => {
      const chars = Array.from(para);
      if (!chars.length) return;
      let line = "";
      let width = 0;
      let lastSpace = -1;
      for (const ch of chars) {
        const cw = charW(ctx, ch);
        if (width + cw > maxWidth && line) {
          if (lastSpace > 0 && line.length - lastSpace < 16) {
            out.push(line.slice(0, lastSpace).trimEnd());
            line = line.slice(lastSpace + 1) + ch;
            width = strW(ctx, line);
          } else {
            out.push(line.trimEnd());
            line = ch === " " ? "" : ch;
            width = strW(ctx, line);
          }
          lastSpace = -1;
        } else {
          line += ch;
          width += cw;
          if (ch === " ") lastSpace = line.length - 1;
        }
      }
      if (line.trim()) out.push(line.trimEnd());
    });
    return out.length ? out : [""];
  }
  function safeLines(ctx, lines, maxWidth) {
    const out = [];
    lines.forEach((line) => {
      let cur = line;
      while (ctx.measureText(cur).width > maxWidth && cur.length > 1) {
        let cut = cur.length - 1;
        while (cut > 1 && ctx.measureText(cur.slice(0, cut)).width > maxWidth) cut -= 1;
        out.push(cur.slice(0, cut));
        cur = cur.slice(cut).trimStart();
      }
      out.push(cur);
    });
    return out;
  }
  function setFont(ctx, size, weight, family) {
    ctx.font = `${weight} ${size}px ${family || F2.sans}`;
  }
  function rr(ctx, x2, y2, w2, h2, r2) {
    const rad = Math.max(0, Math.min(r2, w2 / 2, h2 / 2));
    ctx.beginPath();
    ctx.moveTo(x2 + rad, y2);
    ctx.arcTo(x2 + w2, y2, x2 + w2, y2 + h2, rad);
    ctx.arcTo(x2 + w2, y2 + h2, x2, y2 + h2, rad);
    ctx.arcTo(x2, y2 + h2, x2, y2, rad);
    ctx.arcTo(x2, y2, x2 + w2, y2, rad);
    ctx.closePath();
  }
  function hairline(ctx, x1, y2, x2, color = "rgba(41,37,36,.16)", width = 2) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y2);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }
  function penText(ctx, text, x2, y2, size = 32, align = "left", rotate = 0) {
    setFont(ctx, size, 400, F2.hand);
    ctx.save();
    ctx.fillStyle = C3.pen;
    ctx.textAlign = align;
    ctx.textBaseline = "alphabetic";
    if (rotate) {
      ctx.translate(x2, y2);
      ctx.rotate(rotate * Math.PI / 180);
      ctx.fillText(String(text), 0, 0);
    } else {
      ctx.fillText(String(text), x2, y2);
    }
    ctx.restore();
  }
  function drawTape(ctx, x2, y2, rotate = -6) {
    ctx.save();
    ctx.translate(x2, y2);
    ctx.rotate(rotate * Math.PI / 180);
    ctx.fillStyle = C3.tape;
    ctx.fillRect(-80, -21, 160, 42);
    ctx.strokeStyle = "rgba(41,37,36,.22)";
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 6]);
    ctx.beginPath();
    ctx.moveTo(-80, -21);
    ctx.lineTo(-80, 21);
    ctx.moveTo(80, -21);
    ctx.lineTo(80, 21);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }
  function drawStamp(ctx, text, x2, y2, size = 38, rotate = -10) {
    setFont(ctx, size, 800, F2.sans);
    const w2 = ctx.measureText(String(text)).width + size * 1.1;
    const h2 = size * 1.7;
    ctx.save();
    ctx.translate(x2, y2);
    ctx.rotate(rotate * Math.PI / 180);
    ctx.globalAlpha = 0.92;
    ctx.strokeStyle = C3.stamp;
    ctx.fillStyle = C3.stamp;
    ctx.lineWidth = 4;
    rr(ctx, -w2 / 2, -h2 / 2, w2, h2, 12);
    ctx.stroke();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(text), 0, 2);
    ctx.restore();
  }
  function drawSticker(ctx, text, x2, y2, rotate = 7) {
    setFont(ctx, 30, 800, F2.sans);
    const w2 = ctx.measureText(String(text)).width + 44;
    const h2 = 54;
    ctx.save();
    ctx.translate(x2, y2);
    ctx.rotate(rotate * Math.PI / 180);
    ctx.fillStyle = "#fef9c3";
    ctx.strokeStyle = C3.ink;
    ctx.lineWidth = 3;
    rr(ctx, -w2 / 2, -h2 / 2, w2, h2, 27);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = C3.ink;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(text), 0, 2);
    ctx.restore();
  }
  var Flow = class {
    constructor(ctx, { x: x2, y: y2, w: w2, measure }) {
      this.ctx = ctx;
      this.x = x2;
      this.y0 = y2;
      this.w = w2;
      this.measure = measure;
      this.y = 0;
    }
    _drawLines(lines, { x: x2 = this.x, color = C3.ink, lh, align = "left", width = this.w }) {
      const ctx = this.ctx;
      ctx.fillStyle = color;
      ctx.textAlign = align;
      ctx.textBaseline = "alphabetic";
      const left = align === "right" ? x2 + width : x2;
      lines.forEach((line, i2) => {
        ctx.fillText(line, left, this.y0 + this.y + Math.round(lh * 0.78) + i2 * lh);
      });
    }
    text(str, o2 = {}) {
      const raw = String(str == null ? "" : str);
      const mt = o2.mt || 0;
      if (mt) this.y += mt;
      if (!raw.trim()) return this;
      const size = o2.size || 32;
      const lh = o2.lh || Math.round(size * 1.5);
      const width = o2.w || this.w;
      setFont(this.ctx, size, o2.weight || 400, o2.family);
      const lines = safeLines(this.ctx, wrapText2(this.ctx, raw, width), width);
      if (!this.measure) {
        this._drawLines(lines, { color: o2.color || C3.ink, lh, align: o2.align || "left", width, x: o2.x == null ? this.x : o2.x });
      }
      this.y += lines.length * lh + (o2.mb || 0);
      return this;
    }
    /** 작은 라벨 — 지면 .pt-lab */
    lab(str, color = C3.wood) {
      return this.text(str, { size: 24, weight: 800, lh: 34, color, mb: 4 });
    }
    /** 큰 제목 — 지면 .pt-big */
    big(str, o2 = {}) {
      return this.text(str, { size: o2.size || 40, weight: 900, lh: Math.round((o2.size || 40) * 1.36), color: o2.color || C3.ink, mt: o2.mt, mb: o2.mb });
    }
    /** 설명 — 지면 .pt-sub */
    sub(str, o2 = {}) {
      return this.text(str, { size: o2.size || 30, weight: 400, lh: Math.round((o2.size || 30) * 1.5), color: o2.color || C3.muted, mt: o2.mt, mb: o2.mb });
    }
    /** 손글씨 한 줄 */
    hand(str, o2 = {}) {
      if (!String(str || "").trim()) return this;
      const size = o2.size || 32;
      const lh = Math.round(size * 1.5);
      if (o2.mt) this.y += o2.mt;
      if (!String(str || "").trim()) return this;
      setFont(this.ctx, size, 400, F2.hand);
      const lines = safeLines(this.ctx, wrapText2(this.ctx, str, this.w), this.w);
      if (!this.measure) {
        const ctx = this.ctx;
        ctx.fillStyle = o2.color || C3.pen;
        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";
        lines.forEach((line, i2) => ctx.fillText(line, this.x, this.y0 + this.y + Math.round(lh * 0.76) + i2 * lh));
      }
      this.y += lines.length * lh + (o2.mb || 0);
      return this;
    }
    /** 점수 — 큰 숫자 + 단위 */
    score(num, o2 = {}) {
      const size = o2.size || 108;
      const color = o2.color || C3.ink;
      const mt = o2.mt || 0;
      this.y += mt;
      setFont(this.ctx, size, 900, F2.sans);
      const numText = String(num == null ? "-" : num);
      const numW = this.ctx.measureText(numText).width;
      setFont(this.ctx, Math.round(size * 0.32), 800, F2.sans);
      const unitW = this.ctx.measureText(o2.unit || "\uC810").width;
      const h2 = Math.round(size * 1.08);
      if (!this.measure) {
        const ctx = this.ctx;
        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";
        ctx.fillStyle = color;
        setFont(ctx, size, 900, F2.sans);
        ctx.fillText(numText, this.x, this.y0 + this.y + Math.round(size * 0.82));
        ctx.fillStyle = C3.muted;
        setFont(ctx, Math.round(size * 0.32), 800, F2.sans);
        ctx.fillText(o2.unit || "\uC810", this.x + numW + 4, this.y0 + this.y + Math.round(size * 0.82));
      }
      this.y += h2;
      if (o2.label) this.text(o2.label, { size: 24, weight: 800, lh: 34, color: C3.muted, mb: o2.mb || 0 });
      void unitW;
      return this;
    }
    /** 칩 — 지면 .pt-chip (테두리 알약). 문자열 또는 { t, on }
     *  한 줄에 다 안 들어가는 긴 문장은 알약 안에서 줄바꿈한다 (카드 밖으로 넘치지 않게) */
    chips(items, o2 = {}) {
      const list2 = (items || []).map((it2) => it2 && typeof it2 === "object" ? { t: String(it2.t == null ? "" : it2.t), on: Boolean(it2.on) } : { t: String(it2 == null ? "" : it2), on: false }).filter((it2) => it2.t);
      if (!list2.length) return this;
      const size = o2.size || 25;
      const padX = 17;
      const chipH = Math.round(size * 2);
      const gapX = 12;
      const gapY = 12;
      const lh = Math.round(size * 1.5);
      setFont(this.ctx, size, 800, F2.sans);
      const rows2 = [];
      let row = [];
      let rowW = 0;
      const flush = () => {
        if (row.length) rows2.push({ pills: row });
        row = [];
        rowW = 0;
      };
      list2.forEach((c2) => {
        const cw = strW(this.ctx, c2.t) + padX * 2;
        if (cw > this.w) {
          flush();
          setFont(this.ctx, size, 800, F2.sans);
          const lines = safeLines(this.ctx, wrapText2(this.ctx, c2.t, this.w - padX * 2), this.w - padX * 2);
          rows2.push({ block: { lines } });
          return;
        }
        if (row.length && rowW + cw > this.w) {
          rows2.push({ pills: row });
          row = [];
          rowW = 0;
        }
        row.push({ ...c2, w: cw });
        rowW += cw + gapX;
      });
      flush();
      if (o2.mt) this.y += o2.mt;
      let total = 0;
      rows2.forEach((r2) => {
        total += r2.block ? r2.block.lines.length * lh + 24 : chipH;
        total += gapY;
      });
      if (total) total -= gapY;
      if (!this.measure) {
        const ctx = this.ctx;
        let cursor = 0;
        rows2.forEach((r2) => {
          const y2 = this.y0 + this.y + cursor;
          if (r2.block) {
            const h2 = r2.block.lines.length * lh + 24;
            ctx.fillStyle = C3.card;
            ctx.strokeStyle = C3.ink;
            ctx.lineWidth = 2.5;
            rr(ctx, this.x, y2, this.w, h2, 20);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = C3.ink;
            ctx.textAlign = "left";
            ctx.textBaseline = "alphabetic";
            setFont(ctx, size, 800, F2.sans);
            r2.block.lines.forEach((line, i2) => ctx.fillText(line, this.x + padX, y2 + 12 + Math.round(lh * 0.78) + i2 * lh));
            cursor += h2 + gapY;
            return;
          }
          let x2 = this.x;
          r2.pills.forEach((c2) => {
            ctx.fillStyle = c2.on ? C3.ink : C3.card;
            ctx.strokeStyle = C3.ink;
            ctx.lineWidth = 2.5;
            rr(ctx, x2, y2, c2.w, chipH, chipH / 2);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = c2.on ? "#fff" : C3.ink;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.font = `${800} ${size}px ${F2.sans}`;
            ctx.fillText(c2.t, x2 + c2.w / 2, y2 + chipH / 2 + 1);
            x2 += c2.w + gapX;
          });
          cursor += chipH + gapY;
        });
      }
      this.y += total + (o2.mb || 0);
      return this;
    }
    /** 키 · 값 줄 */
    rows(list2, o2 = {}) {
      const items = (list2 || []).filter((r2) => r2 && r2.v);
      if (!items.length) return this;
      const keyW = o2.keyW || 168;
      const valueW = this.w - keyW;
      items.forEach((r2, i2) => {
        if (o2.divider !== false) {
          if (i2) {
            if (!this.measure) hairline(this.ctx, this.x, this.y0 + this.y, this.x + this.w, "rgba(41,37,36,.14)", 2);
            this.y += 20;
          }
        }
        setFont(this.ctx, 30, 400, F2.sans);
        const lines = safeLines(this.ctx, wrapText2(this.ctx, r2.v, valueW), valueW);
        const lineH = 44;
        const h2 = Math.max(46, lines.length * lineH);
        if (!this.measure) {
          this.ctx.fillStyle = C3.faint;
          setFont(this.ctx, 24, 800, F2.sans);
          this.ctx.textAlign = "left";
          this.ctx.textBaseline = "alphabetic";
          this.ctx.fillText(String(r2.k), this.x, this.y0 + this.y + 32);
          this.ctx.fillStyle = C3.ink;
          setFont(this.ctx, 30, 400, F2.sans);
          lines.forEach((line, j2) => this.ctx.fillText(line, this.x + keyW, this.y0 + this.y + 32 + j2 * lineH));
        }
        this.y += h2 + 16;
      });
      return this;
    }
    /** 글머리 목록 — '— ' 또는 번호 */
    list(items, o2 = {}) {
      const list2 = (items || []).filter(Boolean);
      if (!list2.length) return this;
      const mark = o2.mark || "\u2014";
      list2.forEach((t2) => {
        const markW = o2.markW || 46;
        const textW = this.w - markW;
        setFont(this.ctx, o2.size || 30, 400, F2.sans);
        const lines = safeLines(this.ctx, wrapText2(this.ctx, t2, textW), textW);
        const lh = o2.lh || Math.round((o2.size || 30) * 1.5);
        if (!this.measure) {
          this.ctx.fillStyle = C3.wood;
          setFont(this.ctx, o2.size || 30, 800, F2.sans);
          this.ctx.textAlign = "left";
          this.ctx.textBaseline = "alphabetic";
          this.ctx.fillText(mark, this.x, this.y0 + this.y + Math.round(lh * 0.78));
          this.ctx.fillStyle = C3.ink;
          setFont(this.ctx, o2.size || 30, 400, F2.sans);
          lines.forEach((line, i2) => this.ctx.fillText(line, this.x + markW, this.y0 + this.y + Math.round(lh * 0.78) + i2 * lh));
        }
        this.y += lines.length * lh + (o2.gap == null ? 12 : o2.gap);
      });
      return this;
    }
    /** 오행 막대 */
    bars(list2, o2 = {}) {
      const items = (list2 || []).filter(Boolean);
      if (!items.length) return this;
      const max = Math.max(1, ...items.map((b2) => b2.n || 0));
      const labelW = 70;
      const countW = 46;
      const noteW = items.some((b2) => b2.note) ? 250 : 0;
      const trackX = this.x + labelW;
      const trackW = this.w - labelW - countW - noteW - 28;
      const rowH = 62;
      items.forEach((b2, i2) => {
        const y2 = this.y0 + this.y + i2 * rowH;
        const color = b2.n ? EL_LINE[b2.e] || C3.wood : "#d6d3d1";
        if (!this.measure) {
          const ctx = this.ctx;
          ctx.textAlign = "left";
          ctx.textBaseline = "middle";
          ctx.fillStyle = C3.ink;
          setFont(ctx, 28, 800, F2.sans);
          ctx.fillText(b2.label, this.x, y2 + rowH / 2 + 1);
          ctx.fillStyle = C3.track;
          rr(ctx, trackX, y2 + rowH / 2 - 13, trackW, 26, 13);
          ctx.fill();
          if (b2.n) {
            const fw = Math.max(26, Math.round(b2.n / max * trackW));
            ctx.fillStyle = color;
            rr(ctx, trackX, y2 + rowH / 2 - 13, fw, 26, 13);
            ctx.fill();
            ctx.strokeStyle = "rgba(41,37,36,.35)";
            ctx.lineWidth = 1.5;
            rr(ctx, trackX, y2 + rowH / 2 - 13, fw, 26, 13);
            ctx.stroke();
          }
          ctx.fillStyle = b2.n ? C3.ink : C3.faint;
          setFont(ctx, 28, 800, F2.sans);
          ctx.fillText(String(b2.n), trackX + trackW + 12, y2 + rowH / 2 + 1);
          if (b2.note) penText(ctx, b2.note, trackX + trackW + countW + 8, y2 + rowH / 2 + 10, 28);
        }
      });
      this.y += items.length * rowH;
      return this;
    }
    /** 사주 여덟 글자 — 시 · 일 · 월 · 년 네 칸 */
    pillars(cells, o2 = {}) {
      const list2 = (cells || []).filter(Boolean);
      if (!list2.length) return this;
      const gap = 14;
      const boxW = (this.w - gap * (list2.length - 1)) / list2.length;
      const boxH = o2.height || 196;
      if (o2.mt) this.y += o2.mt;
      if (!this.measure) {
        const ctx = this.ctx;
        list2.forEach((c2, i2) => {
          const x2 = this.x + i2 * (boxW + gap);
          const y2 = this.y0 + this.y;
          ctx.fillStyle = c2.isDay ? C3.woodBg : C3.card;
          ctx.strokeStyle = C3.ink;
          ctx.lineWidth = 2.5;
          rr(ctx, x2, y2, boxW, boxH, 18);
          ctx.fill();
          ctx.stroke();
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = C3.faint;
          setFont(ctx, 23, 800, F2.sans);
          ctx.fillText(c2.empty ? "\uC2DC\uC8FC" : c2.label, x2 + boxW / 2, y2 + 34);
          ctx.fillStyle = c2.empty ? C3.faint : C3.ink;
          setFont(ctx, c2.empty ? 46 : 58, 900, F2.sans);
          ctx.fillText(c2.empty ? "?" : c2.hanja, x2 + boxW / 2, y2 + boxH / 2 + 4);
          ctx.fillStyle = C3.muted;
          setFont(ctx, 23, 700, F2.sans);
          ctx.fillText(c2.empty ? "\uC2DC\uAC04 \uBAA8\uB984" : c2.ganji, x2 + boxW / 2, y2 + boxH - 58);
          ctx.fillStyle = C3.wood;
          setFont(ctx, 22, 800, F2.sans);
          ctx.fillText(c2.empty ? "" : c2.god || "", x2 + boxW / 2, y2 + boxH - 24);
        });
      }
      this.y += boxH + (o2.mb || 0);
      return this;
    }
    /** 두 사람 오행 비교 — 나는 왼쪽에서, 상대는 오른쪽에서 차오른다 */
    duoBars(aCount, bCount, o2 = {}) {
      const max = Math.max(1, ...ELS.map((e2) => Math.max((aCount == null ? void 0 : aCount[e2]) || 0, (bCount == null ? void 0 : bCount[e2]) || 0)));
      const rowH = 108;
      if (o2.mt) this.y += o2.mt;
      const labelW = 128;
      const numW = 54;
      const trackW = this.w - labelW - numW * 2 - 20;
      ELS.forEach((e2, i2) => {
        const y2 = this.y0 + this.y + i2 * rowH;
        const na = (aCount == null ? void 0 : aCount[e2]) || 0;
        const nb = (bCount == null ? void 0 : bCount[e2]) || 0;
        if (!this.measure) {
          const ctx = this.ctx;
          ctx.textAlign = "left";
          ctx.textBaseline = "middle";
          ctx.fillStyle = C3.ink;
          setFont(ctx, 28, 800, F2.sans);
          ctx.fillText(`${EL_NAME2[e2] || e2}`, this.x, y2 + 34);
          ctx.fillStyle = C3.faint;
          setFont(ctx, 22, 800, F2.sans);
          ctx.fillText(`${EL_HANJA2[e2] || ""}`, this.x + 92, y2 + 34);
          const baseX = this.x + labelW;
          const barH = 24;
          const trackY = y2 + 22;
          ctx.fillStyle = C3.track;
          rr(ctx, baseX, trackY, trackW, barH, barH / 2);
          ctx.fill();
          if (na) {
            ctx.fillStyle = EL_LINE[e2] || C3.wood;
            rr(ctx, baseX, trackY, Math.max(24, na / max * trackW), barH, barH / 2);
            ctx.fill();
          }
          ctx.fillStyle = C3.track;
          rr(ctx, baseX, trackY + 36, trackW, barH, barH / 2);
          ctx.fill();
          if (nb) {
            ctx.fillStyle = EL_LINE[e2] || C3.wood;
            ctx.globalAlpha = 0.42;
            rr(ctx, baseX, trackY + 36, Math.max(24, nb / max * trackW), barH, barH / 2);
            ctx.fill();
            ctx.globalAlpha = 1;
          }
          ctx.fillStyle = C3.muted;
          setFont(ctx, 24, 800, F2.sans);
          ctx.fillText(String(na), baseX + trackW + 10, trackY + barH / 2);
          ctx.fillText(String(nb), baseX + trackW + 10, trackY + 36 + barH / 2);
        }
      });
      this.y += ELS.length * rowH + (o2.mb || 0);
      return this;
    }
  };
  function makeCard(ctx, spec, body) {
    const x2 = spec.x == null ? PAD2 : spec.x;
    const w2 = spec.w == null ? W3 - PAD2 * 2 : spec.w;
    const innerW = w2 - CARD_PAD_X * 2;
    const m2 = new Flow(ctx, { x: x2 + CARD_PAD_X, y: 0, w: innerW, measure: true });
    body(m2);
    const padBottom = CARD_PAD_Y + (spec.stamp ? 86 : 0);
    const h2 = CARD_PAD_Y + m2.y + padBottom;
    const bg = spec.bg || C3.card;
    return {
      h: h2 + (spec.tilt ? 8 : 0),
      draw(y2) {
        const ctx2 = ctx;
        ctx2.save();
        if (spec.tilt) {
          const cx = x2 + w2 / 2;
          const cy = y2 + h2 / 2;
          ctx2.translate(cx, cy);
          ctx2.rotate(spec.tilt * Math.PI / 180);
          ctx2.translate(-cx, -cy);
        }
        ctx2.fillStyle = "rgba(41,37,36,.10)";
        rr(ctx2, x2 + 5, y2 + 7, w2, h2, CARD_R);
        ctx2.fill();
        ctx2.fillStyle = bg;
        rr(ctx2, x2, y2, w2, h2, CARD_R);
        ctx2.fill();
        ctx2.strokeStyle = C3.ink;
        ctx2.lineWidth = BORDER;
        rr(ctx2, x2 + BORDER / 2, y2 + BORDER / 2, w2 - BORDER, h2 - BORDER, CARD_R - BORDER / 2);
        ctx2.stroke();
        const f2 = new Flow(ctx2, { x: x2 + CARD_PAD_X, y: y2 + CARD_PAD_Y, w: innerW, measure: false });
        body(f2);
        if (spec.tape) drawTape(ctx2, x2 + 96, y2 + 2, -7);
        if (spec.stamp) drawStamp(ctx2, spec.stamp, x2 + w2 - 158, y2 + h2 - 62, 34, -9);
        if (spec.sticker) drawSticker(ctx2, spec.sticker, x2 + w2 - 150, y2 + 10, 7);
        ctx2.restore();
      }
    };
  }
  function makeHeader(ctx, data, kind) {
    const x2 = PAD2;
    const w2 = W3 - PAD2 * 2;
    const m2 = new Flow(ctx, { x: x2, y: 0, w: w2, measure: true });
    const build = (f2) => {
      f2.text("SAJU-CHEMI", { size: 28, weight: 900, lh: 38, color: C3.ink });
      f2.text(data.dateLabel, { size: 26, weight: 700, lh: 36, color: C3.faint, align: "right", mt: -38 });
      f2.text(kind === "me" ? "\uB0B4 \uC0AC\uC8FC \uC804\uCCB4" : "\uCF00\uBBF8 \uC804\uCCB4", { size: 30, weight: 800, lh: 42, color: C3.wood, mt: 6 });
      f2.big(data.nickname, { size: 74, mt: 10, mb: 4 });
      if (kind === "chemi") {
        f2.text(`\uB098 \xD7 ${data.b.name}`, { size: 44, weight: 900, lh: 58, color: C3.ink, mt: 4 });
      }
      f2.sub(kind === "me" ? data.tag : `${data.kicker} \xB7 ${data.tag}`, { size: 32, mt: 6 });
      f2.chips(kind === "me" ? [...data.chips, data.modeLabel] : [data.relLabel, `\uC624\uB298 ${data.todayScore}\uC810`, `\uAE30\uBCF8 \uAD81\uD569 ${data.score}\uC810`], { size: 25, mt: 16 });
      f2.hand(kind === "me" ? "\uC0DD\uC77C \uD558\uB098\uB85C \uBCF8 \uB0B4 \uC0AC\uC8FC, \uB2E4\uC12F \uC7A5 \uADF8\uB300\uB85C" : "\uB450 \uC0AC\uB78C \uC0AC\uC774, \uB2E4\uC12F \uC7A5 \uADF8\uB300\uB85C", { size: 32, mt: 18 });
    };
    build(m2);
    const h2 = m2.y;
    return {
      h: h2 + 26,
      draw(y2) {
        const f2 = new Flow(ctx, { x: x2, y: y2, w: w2, measure: false });
        build(f2);
        hairline(ctx, PAD2, y2 + h2 + 12, W3 - PAD2, C3.ink, 3);
      }
    };
  }
  function makeSection(ctx, no, title, sub) {
    const h2 = 118;
    return {
      h: h2,
      draw(y2) {
        const yy = y2 + 44;
        hairline(ctx, PAD2, yy - 16, W3 - PAD2, C3.ink, 3);
        setFont(ctx, 26, 800, F2.sans);
        ctx.fillStyle = C3.wood;
        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";
        ctx.fillText(no, PAD2, yy + 32);
        setFont(ctx, 42, 900, F2.sans);
        ctx.fillStyle = C3.ink;
        ctx.fillText(title, PAD2 + 74, yy + 34);
        if (sub) {
          setFont(ctx, 26, 700, F2.sans);
          ctx.fillStyle = C3.faint;
          ctx.textAlign = "right";
          ctx.fillText(sub, W3 - PAD2, yy + 32);
          ctx.textAlign = "left";
        }
      }
    };
  }
  function makeFooter(ctx, caption, watermark) {
    const h2 = 176;
    return {
      h: h2,
      draw(y2) {
        hairline(ctx, PAD2, y2 + 34, W3 - PAD2, "rgba(41,37,36,.25)", 2);
        setFont(ctx, 34, 800, F2.sans);
        ctx.fillStyle = C3.ink;
        ctx.textAlign = "center";
        ctx.textBaseline = "alphabetic";
        ctx.fillText(watermark, W3 / 2, y2 + 96);
        setFont(ctx, 24, 400, F2.sans);
        ctx.fillStyle = C3.faint;
        ctx.fillText(caption, W3 / 2, y2 + 136);
        ctx.textAlign = "left";
      }
    };
  }
  function paperGrain(ctx, w2, h2) {
    const tile = document.createElement("canvas");
    tile.width = 160;
    tile.height = 160;
    const tc = tile.getContext("2d");
    const img = tc.createImageData(160, 160);
    for (let i2 = 0; i2 < img.data.length; i2 += 4) {
      const v3 = 90 + Math.round(Math.random() * 120);
      img.data[i2] = v3;
      img.data[i2 + 1] = v3;
      img.data[i2 + 2] = v3;
      img.data[i2 + 3] = Math.round(Math.random() * 26);
    }
    tc.putImageData(img, 0, 0);
    const pattern = ctx.createPattern(tile, "repeat");
    ctx.save();
    ctx.globalCompositeOperation = "multiply";
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = pattern;
    ctx.fillRect(0, 0, w2, h2);
    ctx.restore();
  }
  function renderBlocks(canvas, blocks) {
    const totalH = blocks.reduce((a2, b2) => a2 + b2.h, 0) + 24;
    canvas.width = W3;
    canvas.height = totalH;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = C3.paper;
    ctx.fillRect(0, 0, W3, totalH);
    let y2 = 24;
    blocks.forEach((b2) => {
      b2.draw(y2);
      y2 += b2.h;
    });
    paperGrain(ctx, W3, totalH);
    return totalH;
  }
  function pushBlk(list2, blk, gap = GAP) {
    if (!blk) return;
    if (list2.length) list2[list2.length - 1].h += gap;
    list2.push({ h: blk.h, draw: blk.draw });
  }
  function miniBlock(f2, title, body, color = C3.ink, size = 28) {
    if (!body) return;
    if (title) f2.text(title, { size, weight: 800, lh: Math.round(size * 1.4), color, mb: 2 });
    f2.sub(body, { size, mt: 0, mb: 14 });
  }
  function drawSelfLong(canvas, data) {
    var _a, _b, _c, _d, _e2, _f, _g;
    if (!data) return 0;
    const ctx = canvas.getContext("2d");
    const CW = W3 - PAD2 * 2;
    const blocks = [];
    const t2 = data.today;
    blocks.push(makeHeader(ctx, data, "me"));
    blocks.push(makeSection(ctx, "01", "\uC624\uB298", `${t2.iljinLabel} \xB7 ${data.dateLabel}`));
    pushBlk(blocks, makeCard(ctx, { bg: EL_BG[t2.element] || C3.woodBg, tape: true, tilt: -0.6 }, (f2) => {
      var _a2, _b2;
      f2.lab(`\uC624\uB298\uC758 \uAE30\uC6B4 \xB7 ${t2.elementLabel}\uC758 \uB0A0`, EL_INK[t2.element] || C3.wood);
      f2.score(t2.score, { label: "\uC624\uB298 \uC9C0\uC218", color: C3.ink });
      f2.big(t2.line, { size: 42, mt: 6 });
      f2.chips([t2.tierWord, `${DEC_MARK[(_a2 = t2.decision) == null ? void 0 : _a2.code] || ""} ${((_b2 = t2.decision) == null ? void 0 : _b2.label) || ""}`.trim()]);
      if (t2.headline) miniBlock(f2, "\uADF8\uB798\uC11C \uC624\uB298", t2.headline, EL_INK[t2.element] || C3.wood, 30);
      f2.hand(t2.amulet, { mt: 12 });
    }));
    pushBlk(blocks, makeCard(ctx, { bg: C3.earthBg, tilt: 0.4 }, (f2) => {
      var _a2, _b2, _c2, _d2, _e3;
      f2.lab("\uD589\uC6B4 3\uC885", C3.earth);
      f2.rows([
        { k: "\uC0C9", v: [t2.lucky.color, (_a2 = t2.luckyDetail) == null ? void 0 : _a2.color].filter(Boolean).join(" \u2014 ") },
        { k: "\uBC29\uD5A5", v: [t2.lucky.direction, (_b2 = t2.luckyDetail) == null ? void 0 : _b2.direction].filter(Boolean).join(" \u2014 ") },
        { k: "\uC790\uB9AC", v: [t2.lucky.place, (_c2 = t2.luckyDetail) == null ? void 0 : _c2.place].filter(Boolean).join(" \u2014 ") },
        { k: "\uC2DC\uAC04", v: [t2.golden, (_d2 = t2.luckyDetail) == null ? void 0 : _d2.time].filter(Boolean).join(" \u2014 ") }
      ]);
      if ((_e3 = t2.bite) == null ? void 0 : _e3.body) {
        f2.lab("\uAE30\uBD84 \uD480\uB9AC\uB294 \uD55C \uC785", C3.earth);
        f2.sub(t2.bite.body, { size: 28, mt: 2 });
      }
    }));
    pushBlk(blocks, makeCard(ctx, { bg: C3.card }, (f2) => {
      f2.lab("\uBD84\uC57C\uBCC4 \uC6B4\uC138");
      f2.rows(t2.points.map((p3) => ({ k: p3.k, v: p3.v })));
    }));
    if ((t2.work || []).length) {
      pushBlk(blocks, makeCard(ctx, { bg: C3.card, tilt: 0.3 }, (f2) => {
        f2.lab("\uC77C \xB7 \uB3C8", C3.wood);
        t2.work.forEach((x2) => miniBlock(f2, x2.title, x2.body));
      }));
    }
    if (((_a = t2.people) == null ? void 0 : _a.talk) || ((_b = t2.people) == null ? void 0 : _b.handle) || ((_c = t2.people) == null ? void 0 : _c.words)) {
      pushBlk(blocks, makeCard(ctx, { bg: C3.waterBg, tilt: -0.3 }, (f2) => {
        f2.lab("\uC0AC\uB78C \uB9CC\uB0A0 \uB54C", C3.waterInk);
        miniBlock(f2, "\uC624\uB298 \uC798 \uBA39\uD788\uB294 \uB9D0\uD22C", t2.people.talk);
        miniBlock(f2, "\uB204\uAC00 \uAC74\uB4DC\uB824\uB3C4 \uB118\uAE30\uB294 \uBC95", t2.people.handle);
        miniBlock(f2, "\uC785 \uBC16\uC5D0 \uB0B4\uC9C0 \uB9D0 \uB9D0", t2.people.words, C3.fireInk);
      }));
    }
    pushBlk(blocks, makeCard(ctx, { bg: C3.fireBg, tilt: 0.5, stamp: "\uC8FC\uC758" }, (f2) => {
      f2.lab("\uC624\uB298 \uC870\uC2EC\uD560 \uAC83", C3.fireInk);
      f2.text(t2.mistake, { size: 34, weight: 800, lh: 50 });
      f2.sub(t2.move, { size: 30, mt: 10 });
    }));
    pushBlk(blocks, makeCard(ctx, { bg: C3.card, tilt: 0.3 }, (f2) => {
      f2.lab("\uC624\uB298 \uCEE8\uB514\uC158", C3.wood);
      const wb = t2.wellbeing;
      if (wb) {
        f2.text(`${wb.label} \uCCB4\uC9C8 \xB7 ${wb.condLabel}`, { size: 30, weight: 800, lh: 42, mb: 2 });
        f2.sub(wb.condLine, { size: 28, mt: 2, mb: 6 });
        if (wb.body) f2.sub(wb.body, { size: 28, mb: 12 });
        if ((wb.meals || []).length) {
          f2.text("\uC624\uB298 \uB07C\uB2C8", { size: 28, weight: 800, lh: 38, color: C3.wood, mb: 2 });
          f2.rows(wb.meals.map((m2) => ({ k: m2.when, v: m2.menu })), { divider: false });
        }
        if ((wb.eat || []).length) {
          f2.text("\uC624\uB298 \uC785\uC5D0", { size: 28, weight: 800, lh: 38, color: C3.wood, mt: 4, mb: 4 });
          f2.list(wb.eat.map((x2) => `${x2.name}${x2.why ? ` \u2014 ${x2.why}` : ""}`), { mark: "\xB7", markW: 28, size: 28, gap: 8 });
        }
        miniBlock(f2, "\uC7A0", wb.sleep);
        miniBlock(f2, "\uC6C0\uC9C1\uC784", wb.workout);
        if ((wb.avoid || []).length) {
          f2.text("\uB35C\uC5B4\uB0BC \uAC83", { size: 28, weight: 800, lh: 38, color: C3.fireInk, mb: 4 });
          f2.list(wb.avoid, { mark: "\xB7", markW: 28, size: 28, gap: 8 });
        }
      } else {
        f2.sub(t2.wellbeingNote, { size: 28 });
      }
    }));
    pushBlk(blocks, makeCard(ctx, { bg: C3.woodBg, tilt: -0.4 }, (f2) => {
      f2.lab("\uCC59\uAE38 \uAC83", C3.wood);
      f2.list(t2.checks, { mark: "\u25A1", markW: 44, size: 30, gap: 10 });
    }));
    if (((_d = t2.night) == null ? void 0 : _d.empty) || ((_e2 = t2.night) == null ? void 0 : _e2.chance) || ((_f = t2.night) == null ? void 0 : _f.night)) {
      pushBlk(blocks, makeCard(ctx, { bg: C3.card, tilt: 0.4 }, (f2) => {
        f2.lab("\uC790\uAE30 \uC804\uC5D0 \uC815\uB9AC", C3.waterInk);
        miniBlock(f2, "\uBE44\uC6B8 \uAC83 \uD558\uB098", t2.night.empty);
        miniBlock(f2, "\uC740\uADFC\uD788 \uB4E4\uC5B4\uC624\uB294 \uAE30\uD68C", t2.night.chance);
        miniBlock(f2, "\uC7A0\uB4E4\uAE30 \uC804\uC5D0 \uD138\uACE0 \uAC08 \uC0DD\uAC01", t2.night.night);
      }));
    }
    blocks.push(makeSection(ctx, "02", "\uB0B4 \uC77C\uC8FC", data.ilju.hasHour ? "\uCD9C\uC0DD\uC2DC\uAC04 \uBC18\uC601" : "\uC2DC\uAC04 \uBAA8\uB984"));
    pushBlk(blocks, makeCard(ctx, { bg: C3.woodBg, tape: true, tilt: -0.7 }, (f2) => {
      f2.lab("\uC77C\uC8FC");
      f2.text(data.ilju.hanja, { size: 104, weight: 900, lh: 124, color: C3.ink });
      f2.big(data.ilju.ko, { size: 42, mt: 2 });
      f2.sub(data.ilju.dayPoint, { size: 30, mt: 4 });
      f2.chips(data.ilju.tags);
      f2.hand(data.ilju.geukgukPlain, { mt: 16 });
    }));
    pushBlk(blocks, makeCard(ctx, { bg: C3.card }, (f2) => {
      f2.lab("\uC77C\uAC04 \xB7 \uBCC4\uBA85");
      f2.big(`${data.ilju.stem} ${data.ilju.stemHanja}`, { size: 40 });
      f2.sub(`${data.ilju.stemElement} \xB7 ${data.ilju.stemImage}`, { size: 30, mt: 2 });
      f2.big(data.ilju.nickname, { size: 40, mt: 18 });
      f2.sub(data.ilju.tag, { size: 30, mt: 2 });
      f2.sub(data.ilju.fact, { size: 30, mt: 10 });
      f2.lab("\uD0C0\uACE0\uB09C \uACB0", C3.earth);
      f2.text(data.ilju.innate, { size: 32, lh: 48, mb: 4 });
    }));
    pushBlk(blocks, makeCard(ctx, { bg: C3.card }, (f2) => {
      f2.lab(`\uC0AC\uC8FC \uC5EC\uB35F \uAE00\uC790${data.ilju.hasHour ? "" : " \xB7 \uC2DC\uC8FC \uBE44\uC5B4 \uC788\uC74C"}`);
      f2.pillars(data.ilju.cells, { mt: 6 });
      f2.sub(data.ilju.geukgukBasis || data.ilju.geukgukDesc, { size: 26, mt: 14 });
    }));
    const el2 = data.element;
    blocks.push(makeSection(ctx, "03", "\uC624\uD589\uACFC \uC131\uD5A5", el2.strengthScore != null ? `\uADE0\uD615 ${el2.strengthScore}\uC810` : el2.strengthLabel));
    pushBlk(blocks, makeCard(ctx, { bg: C3.card }, (f2) => {
      f2.lab("\uC624\uD589 \uBD84\uD3EC");
      f2.bars(el2.bars.map((b2) => ({
        ...b2,
        note: (el2.emptyEls || []).includes(b2.e) && b2.n <= 1 ? "\uBE44\uC5B4 \uC788\uC5B4\uC694" : (el2.overflowing || []).includes(b2.e) ? "\uB118\uCE58\uB294 \uAE30\uC6B4!" : ""
      })), { mt: 6 });
      f2.hand(`${el2.strengthLabel} \xB7 ${el2.godTopLabel}`, { mt: 10 });
    }));
    pushBlk(blocks, makeCard(ctx, { bg: C3.woodBg, tilt: -0.4 }, (f2) => {
      var _a2, _b2;
      f2.lab("\uC131\uACA9 \xB7 \uAC15\uC810");
      f2.big(el2.strong.text, { size: 38 });
      f2.sub((_a2 = el2.strongLife) == null ? void 0 : _a2.personality, { size: 30, mt: 10 });
      f2.hand((_b2 = el2.strongLife) == null ? void 0 : _b2.relation, { mt: 12 });
    }));
    pushBlk(blocks, makeCard(ctx, { bg: C3.fireBg, tilt: 0.4 }, (f2) => {
      var _a2;
      f2.lab("\uC57D\uC810 \xB7 \uC870\uC2EC", C3.fireInk);
      f2.big(`${el2.weak.label}\uC774 \uBE44\uBA74 \u2014 ${el2.weak.text}`, { size: 38 });
      f2.sub((_a2 = el2.weakLife) == null ? void 0 : _a2.work, { size: 30, mt: 10 });
      f2.lab("\uCC44\uC6B0\uB294 \uBC95", C3.fireInk);
      f2.list(el2.weak.fills, { mark: "\xB7", markW: 28, size: 28, gap: 8 });
    }));
    pushBlk(blocks, makeCard(ctx, { bg: C3.earthBg }, (f2) => {
      f2.lab("\uC798 \uB9DE\uB294 \uC77C", C3.earth);
      f2.list(el2.fit, { mark: "\xB7", markW: 28, size: 30 });
      f2.sub(el2.strengthDesc, { size: 28, mt: 10 });
    }));
    pushBlk(blocks, makeCard(ctx, { bg: C3.waterBg }, (f2) => {
      f2.lab("\uCC44\uC6B8 \uAE30\uC6B4", C3.waterInk);
      f2.big(el2.yongsin.label, { size: 40 });
      f2.sub(el2.yongsin.why, { size: 30, mt: 6 });
      f2.list(el2.yongsin.how, { mark: "\xB7", markW: 28, size: 30, gap: 8 });
    }));
    blocks.push(makeSection(ctx, "04", "\uC77C \xB7 \uC7AC\uBB3C \xB7 \uC5F0\uC560 \xB7 \uB300\uC778", "\uBD84\uC57C\uBCC4\uB85C \uAE4A\uAC8C"));
    const AREA_BG = { work: C3.woodBg, money: C3.earthBg, love: C3.fireBg, people: C3.waterBg };
    const AREA_INK = { work: C3.wood, money: C3.earth, love: C3.fireInk, people: C3.waterInk };
    (data.areas || []).forEach((a2, i2) => {
      pushBlk(blocks, makeCard(ctx, { bg: AREA_BG[a2.key] || C3.card, tilt: i2 % 2 ? 0.4 : -0.4 }, (f2) => {
        f2.lab(a2.title, AREA_INK[a2.key] || C3.wood);
        f2.big(a2.head, { size: 38 });
        f2.sub(a2.body, { size: 30, mt: 8 });
        f2.hand(a2.tip, { mt: 14 });
      }));
    });
    const fl = data.flow;
    blocks.push(makeSection(ctx, "05", "\uB300\uC6B4\uACFC \uC62C\uD574", ((_g = fl.year) == null ? void 0 : _g.label) || ""));
    pushBlk(blocks, makeCard(ctx, { bg: C3.woodBg, tape: true, tilt: -0.5 }, (f2) => {
      const cur = fl.daeun;
      f2.lab(cur ? `\uC9C0\uAE08 \uB300\uC6B4 \xB7 ${cur.startAge}~${cur.endAge}\uC138` : "\uB300\uC6B4");
      if (cur) {
        f2.text(cur.ganzhi || "", { size: 76, weight: 900, lh: 92, color: C3.ink });
        f2.big(`${cur.stemGod} \uB300\uC6B4`, { size: 40, mt: 2 });
        f2.sub(cur.tip || "", { size: 30, mt: 4 });
      } else {
        f2.big("\uC2DC\uAC04\uC744 \uB123\uC73C\uBA74 \uB300\uC6B4\uC774 \uC5F4\uB824\uC694", { size: 38 });
      }
      if (fl.daeunStart != null) f2.hand(`\uB300\uC6B4 \uC2DC\uC791 ${fl.daeunStart}\uC138`, { mt: 12 });
    }));
    pushBlk(blocks, makeCard(ctx, { bg: C3.card }, (f2) => {
      f2.lab("\uB300\uC6B4");
      f2.chips((fl.daeunList || []).map((x2) => ({
        t: `${x2.startAge}~${x2.endAge} ${x2.ganzhi || ""}`.trim(),
        on: Boolean(fl.daeun && x2.startAge === fl.daeun.startAge)
      })));
      f2.sub("\uAC80\uC740 \uCE69\uC774 \uC9C0\uAE08 \uB300\uC6B4\uC774\uC5D0\uC694", { size: 26, mt: 12 });
    }));
    pushBlk(blocks, makeCard(ctx, { bg: C3.earthBg, tilt: 0.4 }, (f2) => {
      var _a2, _b2, _c2, _d2, _e3, _f2, _g2;
      f2.lab(`\uC62C\uD574 \uC6B4\uC138 \xB7 ${((_a2 = fl.year) == null ? void 0 : _a2.label) || ""}`, C3.earth);
      f2.big(((_b2 = fl.year) == null ? void 0 : _b2.head) || "", { size: 40 });
      f2.sub(((_c2 = fl.year) == null ? void 0 : _c2.body) || "", { size: 30, mt: 8 });
      f2.chips([`${((_d2 = fl.year) == null ? void 0 : _d2.stemGod) || ""}\uC6B4`.trim()].filter(Boolean), { mt: 10 });
      if ((_e3 = fl.year) == null ? void 0 : _e3.chance) f2.hand(`\uAE30\uD68C \u2014 ${fl.year.chance}`, { mt: 12 });
      if ((_f2 = fl.year) == null ? void 0 : _f2.caution) f2.sub(`\uC870\uC2EC \u2014 ${fl.year.caution}`, { size: 28, mt: 8 });
      f2.sub((_g2 = fl.year) == null ? void 0 : _g2.branchLine, { size: 28, mt: 8 });
    }));
    pushBlk(blocks, makeCard(ctx, { bg: C3.waterBg, tilt: -0.4 }, (f2) => {
      var _a2, _b2, _c2, _d2, _e3, _f2, _g2;
      f2.lab(`\uC774\uB2EC \uC6B4\uC138 \xB7 ${((_a2 = fl.month) == null ? void 0 : _a2.label) || ""}`, C3.waterInk);
      f2.big(((_b2 = fl.month) == null ? void 0 : _b2.head) || "", { size: 40 });
      f2.sub(((_c2 = fl.month) == null ? void 0 : _c2.body) || "", { size: 30, mt: 8 });
      f2.chips([`${((_d2 = fl.month) == null ? void 0 : _d2.stemGod) || ""}\uC6B4`.trim()].filter(Boolean), { mt: 10 });
      if ((_e3 = fl.month) == null ? void 0 : _e3.chance) f2.hand(`\uAE30\uD68C \u2014 ${fl.month.chance}`, { mt: 12 });
      if ((_f2 = fl.month) == null ? void 0 : _f2.caution) f2.sub(`\uC870\uC2EC \u2014 ${fl.month.caution}`, { size: 28, mt: 8 });
      f2.sub((_g2 = fl.month) == null ? void 0 : _g2.branchLine, { size: 28, mt: 8 });
    }));
    pushBlk(blocks, makeCard(ctx, { bg: C3.card }, (f2) => {
      var _a2, _b2, _c2, _d2, _e3, _f2;
      f2.lab(`\uC774\uB2EC\uC758 \uC88B\uC740 \uB0A0 \xB7 ${((_a2 = fl.cal) == null ? void 0 : _a2.label) || ""}`);
      f2.big(((_c2 = (_b2 = fl.cal) == null ? void 0 : _b2.goodDays) == null ? void 0 : _c2.length) ? fl.cal.goodDays.slice(0, 12).join(" \xB7 ") + "\uC77C" : "\uC774\uBC88 \uB2EC\uC740 \uB208\uC5D0 \uB744\uAC8C \uC88B\uC740 \uB0A0\uC774 \uC801\uC5B4\uC694", { size: 34 });
      f2.sub(`\uC88B\uC740 \uB0A0 ${((_e3 = (_d2 = fl.cal) == null ? void 0 : _d2.goodDays) == null ? void 0 : _e3.length) || 0}\uAC1C \xB7 \uC870\uC2EC\uD560 \uB0A0 ${((_f2 = fl.cal) == null ? void 0 : _f2.careCount) || 0}\uAC1C`, { size: 28, mt: 8 });
    }));
    pushBlk(blocks, makeCard(ctx, { bg: C3.card }, (f2) => {
      f2.lab("\uACC4\uC0B0 \uAE30\uC900");
      f2.sub(data.meLine, { size: 28 });
      f2.sub(`${data.modeLabel} \xB7 \uB9CC\uC138\uB825\uC73C\uB85C \uC138\uC6B4 \uC6D0\uAD6D\uC774\uC5D0\uC694`, { size: 26, mt: 6 });
    }));
    blocks.push(makeFooter(ctx, data.caption, "chemitalk.kr"));
    return renderBlocks(canvas, blocks);
  }
  function drawChemiLong(canvas, data) {
    if (!data) return 0;
    const ctx = canvas.getContext("2d");
    const blocks = [];
    const t2 = data.today;
    blocks.push(makeHeader(ctx, data, "chemi"));
    blocks.push(makeSection(ctx, "01", "\uC624\uB298 \uCF00\uBBF8", data.dateLabel));
    pushBlk(blocks, makeCard(ctx, { bg: C3.waterBg, tape: true, tilt: -0.6, sticker: "\uC624\uB298!" }, (f2) => {
      f2.lab("\uC624\uB298 \uCF00\uBBF8 \uC9C0\uC218", C3.waterInk);
      f2.score(data.todayScore, { color: C3.ink });
      f2.chips([data.todayBandLabel], { mt: 4 });
      f2.big(t2.head, { size: 42, mt: 8 });
    }));
    if (t2.line || t2.tip) {
      pushBlk(blocks, makeCard(ctx, { bg: C3.card, tilt: 0.3 }, (f2) => {
        f2.lab(`\uC624\uB298 ${data.b.name} \uCEE8\uB514\uC158`, C3.wood);
        if (t2.line) f2.text(t2.line, { size: 32, weight: 800, lh: 46 });
        if (t2.tip) f2.sub(t2.tip, { size: 28, mt: 6 });
      }));
    }
    pushBlk(blocks, makeCard(ctx, { bg: C3.card }, (f2) => {
      f2.lab("\uC624\uB298 \uB458 \uC0AC\uC774");
      f2.rows([
        { k: "\uB458 \uC0AC\uC774", v: t2.bonds },
        { k: "\uB300\uD654 \uC8FC\uC81C", v: t2.topic ? `\u201C${t2.topic}\u201D` : "" },
        { k: "\uACE8\uB4E0\uD0C0\uC784", v: t2.golden }
      ]);
    }));
    const actions = [t2.action1, t2.action2].filter(Boolean).filter((x2, i2, arr) => arr.indexOf(x2) === i2);
    if (actions.length) {
      pushBlk(blocks, makeCard(ctx, { bg: C3.woodBg, tilt: -0.3 }, (f2) => {
        f2.lab("\uC624\uB298 \uCD94\uCC9C \uD589\uB3D9", C3.wood);
        actions.forEach((a2, i2) => {
          f2.text(`\uCD94\uCC9C \uD589\uB3D9 ${i2 + 1}`, { size: 24, weight: 800, lh: 34, color: C3.wood, mt: i2 ? 8 : 0, mb: 2 });
          f2.text(a2, { size: 30, lh: 46, mb: 6 });
        });
      }));
    }
    const placeLine = t2.remPlace && t2.place && t2.place !== t2.remPlace ? `${t2.remPlace} / \uB300\uD654\uB294 ${t2.place}` : t2.remPlace || t2.place || "";
    if (t2.remAction || placeLine) {
      pushBlk(blocks, makeCard(ctx, { bg: C3.earthBg, tilt: 0.3 }, (f2) => {
        f2.lab("\uC624\uB298 \uD574\uBCFC \uAC83 \xB7 \uC5B4\uC6B8\uB9AC\uB294 \uC790\uB9AC", C3.earth);
        f2.rows([
          { k: "\uD574\uBCFC \uAC83", v: t2.remAction },
          { k: "\uC5B4\uC6B8\uB9AC\uB294 \uC790\uB9AC", v: placeLine }
        ]);
      }));
    }
    pushBlk(blocks, makeCard(ctx, { bg: C3.card }, (f2) => {
      f2.lab("\uC624\uB298 \uB458\uC758 \uAE30\uC6B4");
      f2.sub(t2.advice, { size: 30 });
      if (t2.avoid) {
        f2.lab("\uC624\uB298 \uC870\uC2EC\uD560 \uAC83", C3.fireInk);
        f2.sub(`\uD53C\uD560 \uAC83 \u2014 ${t2.avoid}`, { size: 28, mt: 2 });
      }
      f2.hand("\uB04A\uC9C0 \uB9D0\uACE0 \uB05D\uAE4C\uC9C0 \uB4E3\uAE30", { mt: 14 });
    }));
    blocks.push(makeSection(ctx, "02", "\uAE30\uBCF8 \uAD81\uD569", data.howLabel));
    pushBlk(blocks, makeCard(ctx, { bg: C3.fluo, tape: true, tilt: -0.5, stamp: data.score >= 80 ? "\uCF00\uBBF8 \uC778\uC99D" : null }, (f2) => {
      f2.lab("\uAE30\uBCF8 \uAD81\uD569");
      f2.score(data.score, { label: data.bandLabel, color: C3.ink });
      f2.big(data.bandLine, { size: 38, mt: 6 });
      f2.chips([`\uC624\uB298 ${data.todayScore}\uC810`, data.howBadge || data.howLabel].filter(Boolean));
    }));
    pushBlk(blocks, makeCard(ctx, { bg: C3.card }, (f2) => {
      var _a;
      f2.lab("\uC810\uC218 \uAD6C\uC131");
      f2.rows([
        { k: "\uC77C\uAC04", v: `${data.dayStem.a} \xB7 ${data.dayStem.b} \u2192 ${data.stemLine}` },
        { k: "\uC77C\uC9C0", v: `${data.dayBranch.a} \xB7 ${data.dayBranch.b} \u2192 ${data.branchRelation}` },
        { k: "\uAD00\uACC4", v: data.relLabel },
        { k: "\uC8FC\uB3C4\uAD8C", v: ((_a = data.roleLine) == null ? void 0 : _a.line) || "" }
      ]);
      f2.hand(`\uB098 ${data.a.ko} \xB7 ${data.b.name} ${data.b.ko}`, { mt: 14 });
    }));
    pushBlk(blocks, makeCard(ctx, { bg: C3.card }, (f2) => {
      f2.lab(`\uC624\uD589 \uBE44\uAD50 \xB7 \uB098 vs ${data.b.name}`);
      f2.sub(`\uC704 \uC9C4\uD55C \uB9C9\uB300\uAC00 ${data.a.name}, \uC544\uB798 \uC5F0\uD55C \uB9C9\uB300\uAC00 ${data.b.name}`, { size: 26, mb: 4 });
      f2.duoBars(data.els.a, data.els.b, { mt: 14 });
      f2.chips(ELS.map((e2) => {
        var _a, _b;
        return `${e2} ${((_a = data.els.a) == null ? void 0 : _a[e2]) || 0} : ${((_b = data.els.b) == null ? void 0 : _b[e2]) || 0}`;
      }), { size: 22, mt: 6 });
    }));
    pushBlk(blocks, makeCard(ctx, { bg: C3.earthBg, tilt: 0.4 }, (f2) => {
      f2.lab("\uC0AC\uC8FC\uB85C \uBCF8 \uB450 \uC0AC\uB78C", C3.earth);
      f2.big(data.meet.title, { size: 40 });
      f2.sub(data.meet.line, { size: 30, mt: 8 });
      if (data.meet.tip) f2.hand(`\uC694\uB839 \u2014 ${data.meet.tip}`, { mt: 14 });
      if (data.fill.length) {
        f2.lab("\uBE44\uC5B4 \uC788\uB294 \uC790\uB9AC", C3.earth);
        f2.list(data.fill, { mark: "\xB7", markW: 28, size: 30 });
      }
    }));
    blocks.push(makeSection(ctx, "03", "\uC798 \uB9DE\uB294 \uC810", data.situationLabel || ""));
    pushBlk(blocks, makeCard(ctx, { bg: C3.woodBg, tape: true, tilt: -0.5 }, (f2) => {
      f2.lab("\uC798 \uB9DE\uB294 \uC810");
      f2.big(data.fit.point || data.fit.fitPoint, { size: 40 });
      if (data.fit.closer) f2.sub(data.fit.closer, { size: 30, mt: 10 });
      if (data.fit.together) f2.hand(`\uAC19\uC774 \uD558\uBA74 \u2014 ${String(data.fit.together).split(" \u2014 ")[0]}`, { mt: 14 });
    }));
    pushBlk(blocks, makeCard(ctx, { bg: C3.card }, (f2) => {
      f2.lab("\uC774\uB807\uAC8C \uB9D0\uD558\uBA74 \uD1B5\uD574\uC694");
      f2.list(data.fit.cheats, { mark: "\u2014", markW: 46, size: 30 });
    }));
    if ((data.fit.bans || []).length) {
      pushBlk(blocks, makeCard(ctx, { bg: C3.card }, (f2) => {
        f2.lab("\uC624\uB298\uC740 \uC544\uAEF4\uB458 \uB9D0", C3.fireInk);
        f2.list(data.fit.bans, { mark: "\u2014", markW: 46, size: 30 });
      }));
    }
    blocks.push(makeSection(ctx, "04", "\uBD80\uB52A\uD788\uB294 \uC810", data.today.verdict === "caution" ? "\uC624\uB298\uC740 \uC870\uC2EC" : ""));
    pushBlk(blocks, makeCard(ctx, { bg: C3.fireBg, tape: true, tilt: 0.5, stamp: "\uC8FC\uC758" }, (f2) => {
      f2.lab("\uBD80\uB52A\uD788\uB294 \uC810", C3.fireInk);
      f2.big(data.clash.point, { size: 40 });
      if (data.clash.after) f2.hand(`\uC815\uB9AC\uD55C \uB2E4\uC74C \u2014 ${data.clash.after}`, { mt: 14 });
    }));
    if ((data.clash.bans || []).length) {
      pushBlk(blocks, makeCard(ctx, { bg: C3.card }, (f2) => {
        f2.lab("\uC774 \uB9D0\uC740 \uAE08\uC9C0", C3.fireInk);
        f2.list(data.clash.bans, { mark: "\u2715", markW: 46, size: 30 });
      }));
    }
    if ((data.clash.cheats || []).length) {
      pushBlk(blocks, makeCard(ctx, { bg: C3.card }, (f2) => {
        f2.lab("\uC870\uC728\uBC95");
        f2.list(data.clash.cheats, { mark: "\u2014", markW: 46, size: 30 });
      }));
    }
    pushBlk(blocks, makeCard(ctx, { bg: C3.card }, (f2) => {
      f2.lab("\uC11C\uB85C\uB97C \uBCF4\uB294 \uC2DC\uC120");
      f2.big("\uB0B4\uAC00 \uBCF4\uB294 \uCABD", { size: 32 });
      f2.sub(data.clash.myLens, { size: 30, mt: 2 });
      f2.big(`${data.b.name} \uB208\uC5D0 \uBE44\uCE5C \uB098`, { size: 32, mt: 16 });
      f2.sub(data.clash.theirLens, { size: 30, mt: 2 });
      f2.hand(`\uC774 \uB9D0\uB85C \uC62E\uAE30\uBA74 \u2014 ${data.clash.translated}`, { mt: 16 });
    }));
    blocks.push(makeSection(ctx, "05", "\uC2E4\uC804 \uCC98\uBC29", "\uC624\uB298 \uC4F8 \uB124 \uAC00\uC9C0"));
    data.rx.forEach((r2, i2) => {
      pushBlk(blocks, makeCard(ctx, { bg: i2 % 2 ? C3.earthBg : C3.woodBg, tilt: i2 % 2 ? 0.4 : -0.4 }, (f2) => {
        f2.text(r2.k, { size: 30, weight: 900, lh: 40, color: C3.wood });
        f2.big(r2.t, { size: 38, mt: 2 });
        f2.lab(r2.s, C3.muted);
        f2.text(r2.v, { size: 32, lh: 48, mt: 6 });
      }));
    });
    pushBlk(blocks, makeCard(ctx, { bg: C3.card }, (f2) => {
      f2.lab("\uB450 \uC0AC\uB78C");
      f2.sub(`\uB098 ${data.a.ko} \xB7 ${data.b.name} ${data.b.ko} (${data.relLabel})`, { size: 28 });
      f2.sub(`\uAE30\uBCF8 \uAD81\uD569 ${data.score}\uC810 \xB7 \uC624\uB298 ${data.todayScore}\uC810 \xB7 ${data.howLabel}`, { size: 26, mt: 6 });
    }));
    blocks.push(makeFooter(ctx, data.caption, "chemitalk.kr"));
    return renderBlocks(canvas, blocks);
  }
  async function warmShareFonts() {
    if (!document.fonts || !document.fonts.load) return;
    const specs = [
      "400 32px Gaegu",
      "700 32px Gaegu",
      "400 30px Pretendard",
      "700 30px Pretendard",
      "800 30px Pretendard",
      "900 40px Pretendard"
    ];
    try {
      await Promise.all(specs.map((s2) => document.fonts.load(s2).catch(() => null)));
    } catch (e2) {
    }
  }

  // src/ui/paper.js
  var es4 = (t2) => esc(safe(t2));
  var elLab = (e2) => ELEMENT_LABEL[e2] || e2 || "";
  var ELS2 = ["\uBAA9", "\uD654", "\uD1A0", "\uAE08", "\uC218"];
  var EL_LINE2 = { \uBAA9: "var(--pt-wood)", \uD654: "var(--pt-fire)", \uD1A0: "var(--pt-earth)", \uAE08: "var(--pt-metal)", \uC218: "var(--pt-water)" };
  var EL_BG2 = { \uBAA9: "var(--pt-wood-bg)", \uD654: "var(--pt-fire-bg)", \uD1A0: "var(--pt-earth-bg)", \uAE08: "var(--pt-metal-bg)", \uC218: "var(--pt-water-bg)" };
  var EL_INK2 = { \uBAA9: "var(--pt-wood)", \uD654: "#b91c1c", \uD1A0: "var(--pt-earth)", \uAE08: "#78716c", \uC218: "#1d4ed8" };
  var EL_SOFT = { \uBAA9: "#a3e635", \uD654: "#fca5a5", \uD1A0: "#fbbf24", \uAE08: "#78716c", \uC218: "#7dd3fc" };
  var WEEK = ["\uC77C", "\uC6D4", "\uD654", "\uC218", "\uBAA9", "\uAE08", "\uD1A0"];
  var arrowSvg = (dir) => `<svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true" style="display:block;margin:0 auto"><path d="M${dir === "l" ? 7.5 : 4.5} 2 L${dir === "l" ? 3.5 : 8.5} 6 L${dir === "l" ? 7.5 : 4.5} 10" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  var pad24 = (n2) => String(n2).padStart(2, "0");
  var decMark4 = (code) => ({ O: "\u25CB", X: "\xD7", "\u25B3": "\u25B3" })[code] || code || "";
  function card(inner, opt = {}) {
    const { cls = "", style = "", tilt = "", id = "", attrs = "", tap = "", tapLabel = "\uC790\uC138\uD788 \uBCF4\uAE30", tapAt = "r" } = opt;
    const tapAttr = tap ? ` data-act="detail" data-key="${tap}" role="button" tabindex="0"` : "";
    return `<div class="pt-card${tilt ? ` pt-tilt-${tilt}` : ""}${cls ? ` ${cls}` : ""}"${style ? ` style="${style}"` : ""}${id ? ` id="${id}"` : ""}${attrs ? ` ${attrs}` : ""}${tapAttr}>${inner}` + (tap ? `<div class="pt-tap${tapAt === "l" ? " l" : ""}">${es4(tapLabel)}</div>` : "") + "</div>";
  }
  var lab = (t2, color = "") => `<div class="pt-lab"${color ? ` style="color:${color}"` : ""}>${es4(t2)}</div>`;
  var hand = (t2, size = 18, cls = "") => `<span class="pt-hand${cls ? ` ${cls}` : ""}" style="font-size:${size}px">${es4(t2)}</span>`;
  var tape = (style) => `<span class="pt-tape" style="${style}" aria-hidden="true"></span>`;
  var stamp = (t2, style) => `<span class="pt-stamp" style="${style}" aria-hidden="true">${es4(t2)}</span>`;
  var sticker = (t2, style) => `<span class="pt-sticker" style="${style}" aria-hidden="true">${es4(t2)}</span>`;
  var chip = (t2, act, attrs = "", on = false) => `<button type="button" class="pt-chip${on ? " on" : ""}" data-act="${act}" ${attrs}>${es4(t2)}</button>`;
  var topRow = (title, side) => `<div class="pt-top"><span class="pt-title">${es4(title)}</span>${side || ""}</div>`;
  var dateSide = (t2) => `<span class="pt-date">${es4(t2)}</span>`;
  var handSide = (t2, size = 19) => `<span class="pt-hand" style="font-size:${size}px">${es4(t2)}</span>`;
  function barWidth(n2, max) {
    if (!n2) return 4;
    return Math.round(8 + n2 / Math.max(1, max) * 62);
  }
  function barLine(label, n2, color, max, note = "") {
    const w2 = n2 ? barWidth(n2, max) : 4;
    const bg = n2 ? color : "#d6d3d1";
    return `<div class="pt-barline"><b>${es4(label)}</b><span class="pt-bar" style="width:${w2}px;background:${bg}"></span><span class="pt-barn">${n2}</span>` + (note ? hand(note, 15) : "") + "</div>";
  }
  function homeMeValues(app2) {
    var _a, _b, _c, _d, _e2, _f, _g, _h;
    const st2 = app2.state.me || {};
    const dr = app2.ui.draft || {};
    return {
      name: (_b = (_a = dr.name) != null ? _a : st2.name) != null ? _b : "",
      birth: normBirth((_d = (_c = dr.birth) != null ? _c : st2.birth) != null ? _d : ""),
      time: (_e2 = dr.time) != null ? _e2 : st2.time || "",
      gender: (_g = (_f = dr.gender) != null ? _f : st2.gender) != null ? _g : "",
      cal: (_h = dr.cal) != null ? _h : st2.cal === "lunar" ? "lunar" : "solar",
      leap: dr.cal ? Boolean(dr.leap) : Boolean(st2.leap)
    };
  }
  function normBirth(v3) {
    const s2 = String(v3 || "");
    if (/^\d{4}-\d{2}-\d{2}$/.test(s2)) return s2;
    const digits = s2.replace(/\D/g, "");
    return digits.length === 8 ? `${digits.slice(0, 4)}-${digits.slice(4, 6)}-${digits.slice(6, 8)}` : s2;
  }
  function homePartnerValues(app2) {
    var _a, _b, _c, _d, _e2, _f, _g, _h, _i, _j, _k;
    const id = (_a = app2.state.lastPair) == null ? void 0 : _a.bId;
    const saved = id && app2.state.people.find((p3) => p3.id === id) || app2.state.people[app2.state.people.length - 1] || {};
    const dr = app2.ui.draftPartner || {};
    return {
      name: (_c = (_b = dr.name) != null ? _b : saved.name) != null ? _c : "",
      birth: normBirth((_e2 = (_d = dr.birth) != null ? _d : saved.birth) != null ? _e2 : ""),
      time: (_f = dr.time) != null ? _f : saved.time || "",
      gender: (_h = (_g = dr.gender) != null ? _g : saved.gender) != null ? _h : "",
      relation: (_j = (_i = dr.relation) != null ? _i : saved.relation) != null ? _j : "\uCE5C\uAD6C",
      cal: (_k = dr.cal) != null ? _k : saved.cal === "lunar" ? "lunar" : "solar",
      leap: dr.cal ? Boolean(dr.leap) : Boolean(saved.leap)
    };
  }
  var birthText2 = (iso) => {
    const s2 = String(iso || "");
    const m2 = s2.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m2 ? `${m2[1]}.${m2[2]}.${m2[3]}` : "";
  };
  function homePersonCard({ prefix, who, kicker, person = {}, withRelation = false, meSync = false, tilt = "l3", bg = "", note = "" }) {
    const cal = person.cal === "lunar" ? "lunar" : "solar";
    const hs = (k2) => meSync ? ` data-hs="me.${k2}"` : ` data-hs="partner.${k2}"`;
    const tapeStyle = who === "you" ? "right:14px;top:-15px;transform:rotate(4deg)" : "left:14px;top:-15px;transform:rotate(-5deg)";
    return card(
      `${tape(tapeStyle)}
    <div class="pt-lab">${es4(kicker)} ${meSync && person.birth ? hand("\uC9C0\uB09C\uBC88 \uC815\uBCF4 \uCC44\uC6CC\uB480\uC5B4\uC694", 15) : ""}</div>
    <div class="pt-frow">
      <label class="pt-f"><span class="pt-fk">\uC774\uB984 <span class="pt-fopt">\uC120\uD0DD \xB7 16\uC790\uAE4C\uC9C0</span></span>
        <input class="pt-in" type="text" id="${prefix}-name" value="${esc(person.name || "")}" placeholder="\uC774\uB984" maxlength="16" autocomplete="off" aria-label="\uC774\uB984 \uB610\uB294 \uBCC4\uBA85 (\uC120\uD0DD, 16\uC790\uAE4C\uC9C0)"${hs("name")}/>
      </label>
      <span class="pt-seg" data-seg="${prefix}-cal">
        <button type="button" class="pt-chip${cal === "solar" ? " on" : ""}" data-act="cal" data-target="${prefix}" data-value="solar" aria-pressed="${cal === "solar" ? "true" : "false"}">\uC591\uB825</button>
        <button type="button" class="pt-chip${cal === "lunar" ? " on" : ""}" data-act="cal" data-target="${prefix}" data-value="lunar" aria-pressed="${cal === "lunar" ? "true" : "false"}">\uC74C\uB825</button>
      </span>
    </div>
    <div class="pt-frow" data-birth-field="${prefix}">
      <label class="pt-f"><span class="pt-fk" data-cal-label>${cal === "lunar" ? "\uC74C\uB825 \uC0DD\uB144\uC6D4\uC77C" : "\uC0DD\uB144\uC6D4\uC77C"}</span>
        <input class="pt-in" type="text" inputmode="numeric" autocomplete="off" id="${prefix}-birth" value="${esc(birthText2(person.birth) || "")}" placeholder="1992.05.14" maxlength="10" aria-label="\uC0DD\uB144\uC6D4\uC77C (\uC608: 1992.05.14)"${hs("birth")}/>
      </label>
      <span class="pt-seg" data-leap-seg="${prefix}" ${cal === "lunar" ? "" : "hidden"}>
        <button type="button" class="pt-chip${person.leap ? "" : " on"}" data-act="leap" data-target="${prefix}" data-value="0" aria-pressed="${person.leap ? "false" : "true"}">\uD3C9\uB2EC</button>
        <button type="button" class="pt-chip${person.leap ? " on" : ""}" data-act="leap" data-target="${prefix}" data-value="1" aria-pressed="${person.leap ? "true" : "false"}">\uC724\uB2EC</button>
      </span>
    </div>
    <div class="pt-frow">
      <label class="pt-f"><span class="pt-fk">\uCD9C\uC0DD\uC2DC\uAC04</span>
        <input class="pt-in" type="text" inputmode="numeric" autocomplete="off" id="${prefix}-time" value="${esc(person.time || "")}" placeholder="\uBAA8\uB974\uBA74 \uBE44\uC6C0" maxlength="5" aria-label="\uCD9C\uC0DD\uC2DC\uAC04 (\uBAA8\uB974\uBA74 \uBE44\uC6CC \uB450\uC138\uC694)"${hs("time")}/>
      </label>
      <span class="pt-seg" data-seg="${prefix}">
        <button type="button" class="pt-chip${person.gender === "F" ? " on" : ""}" data-act="gender" data-target="${prefix}" data-value="F" aria-pressed="${person.gender === "F" ? "true" : "false"}">\uC5EC\uC131</button>
        <button type="button" class="pt-chip${person.gender === "M" ? " on" : ""}" data-act="gender" data-target="${prefix}" data-value="M" aria-pressed="${person.gender === "M" ? "true" : "false"}">\uB0A8\uC131</button>
      </span>
    </div>
    ${withRelation ? `<div class="pt-frow pt-relrow"><span class="pt-fk">\uAD00\uACC4 <span class="pt-fopt">\uD544\uC218</span></span>
      <span class="pt-seg" data-rel-seg="${prefix}">
        ${RELATIONS.map((r2) => `<button type="button" class="pt-chip${person.relation === r2 ? " on" : ""}" data-act="relation" data-target="${prefix}" data-value="${r2}" aria-pressed="${person.relation === r2 ? "true" : "false"}">${r2}</button>`).join("")}
      </span>
      ${person.relation ? "" : hand("\uAD00\uACC4 \uACE8\uB77C \uC8FC\uC138\uC694", 16)}
      <input type="hidden" id="${prefix}-relation" value="${esc(person.relation || "")}"/>
    </div>` : ""}
    <input type="hidden" id="${prefix}-cal" value="${cal}"/>
    <input type="hidden" id="${prefix}-leap" value="${person.leap ? "1" : "0"}"/>
    <input type="hidden" id="${prefix}-gender" value="${esc(person.gender || "")}"/>
    <p class="pt-note hidden" id="${prefix}-cal-note" data-cal-note></p>`,
      { tilt, style: bg ? `background:${bg}` : "" }
    );
  }
  function savedPersonCard({ who, kicker, name, birth, time, gender, cal, relation, id, tilt, bg, note }) {
    const meta = [gender === "M" ? "\uB0A8\uC131" : "\uC5EC\uC131", cal === "lunar" ? "\uC74C\uB825" : "\uC591\uB825"].filter(Boolean).join(" \xB7 ");
    const tapeStyle = who === "you" ? "right:14px;top:-15px;transform:rotate(4deg)" : "left:14px;top:-15px;transform:rotate(-5deg)";
    return card(
      `${tape(tapeStyle)}
    <div class="pt-lab">${es4(kicker)} ${note ? hand(note, 15) : ""}</div>
    <div class="pt-frow pt-namerow" style="align-items:center">
      <span class="pt-pname">${es4(name)}</span>
      <span class="pt-sub pt-pmeta" style="margin:0">${es4(meta)}</span>
      ${who === "me" ? '<button type="button" class="pt-chip" data-act="open-edit-me">\uC218\uC815</button>' : `<button type="button" class="pt-chip" data-act="open-edit-person" data-id="${esc(id || "")}">\uC218\uC815</button>`}
    </div>
    <div class="pt-sub pt-birthline">${es4(birth || "")}${time ? ` \xB7 ${es4(time)}` : " \xB7 \uC2DC\uAC04 \uBAA8\uB984"}</div>
    ${relation ? `<div class="pt-tags" data-rel-save="${esc(id || "")}">
      ${RELATIONS.map((r2) => `<button type="button" class="pt-chip${relation === r2 ? " on" : ""}" data-act="rel-save" data-id="${esc(id || "")}" data-rel="${r2}" aria-pressed="${relation === r2 ? "true" : "false"}">${r2}</button>`).join("")}
    </div>` : ""}`,
      { tilt, style: bg ? `background:${bg}` : "" }
    );
  }
  function homePreviewInner(kind, info) {
    if (kind === "me") {
      if (!info) {
        return `<div class="pt-pv-k">\u2600\uFE0F \uC624\uB298\uC758 \uD55C \uC904 \uBBF8\uB9AC\uBCF4\uAE30</div>
        <div class="pt-pv-t">\uC0DD\uC77C\uC744 \uB123\uC73C\uBA74 \uC624\uB298 \uC810\uC218\uC640 \uD55C \uC904\uC744 \uBC14\uB85C \uBBF8\uB9AC \uBCF4\uC5EC\uB4DC\uB824\uC694.</div>`;
      }
      return `<div class="pt-pv-k">\u2600\uFE0F \uC624\uB298\uC758 \uD55C \uC904 \uBBF8\uB9AC\uBCF4\uAE30 \xB7 ${es4(String(info.score))}\uC810</div>
      <div class="pt-pv-t">\u201C${es4(info.line || "")}\u201D</div>
      <button type="button" class="pt-pv-link" data-act="home-panel" data-panel="chemi">\uCE5C\uAD6C\uB098 \uC5F0\uC778\uACFC \uCF00\uBBF8\uB3C4 \uBC14\uB85C \uB9DE\uCDB0\uBCFC\uAE4C\uC694? \u2192</button>`;
    }
    if (!info) {
      return `<div class="pt-pv-k">\u{1F49E} \uC624\uB298\uC758 \uCF00\uBBF8 \uBBF8\uB9AC\uBCF4\uAE30</div>
      <div class="pt-pv-t">\uB450 \uC0AC\uB78C \uC0DD\uC77C\uC744 \uB123\uC73C\uBA74 \uC624\uB298 \uCF00\uBBF8 \uC810\uC218\uC640 \uD55C \uC904\uC744 \uBBF8\uB9AC \uBCF4\uC5EC\uB4DC\uB824\uC694.</div>`;
    }
    return `<div class="pt-pv-k">\u{1F49E} ${es4(info.title || "")} \xB7 \uC624\uB298 \uCF00\uBBF8 ${es4(String(info.score))}\uC810</div>
    <div class="pt-pv-t">\u201C${es4(info.line || "")}\u201D</div>`;
  }
  function shareCta(kind) {
    const isMe = kind === "me";
    return `<div class="pt-share ${isMe ? "me" : "chemi"}" data-share="${kind}">
    <button type="button" class="pt-share-hero" data-act="share-image" data-kind="${kind}">\u{1F4F8} \uACB0\uACFC \uC774\uBBF8\uC9C0 \uC800\uC7A5\uD558\uACE0 \uACF5\uC720\uD558\uAE30</button>
    <div class="pt-share-sub">
      <button type="button" class="pt-share-subbtn" data-act="open-invite">\u{1F517} \uCD08\uB300 \uB9C1\uD06C \uBCF4\uB0B4\uAE30</button>
      ${isMe ? '<button type="button" class="pt-share-subbtn" data-act="open-self-share">\u{1F5BC} \uC804\uCCB4 \uC774\uBBF8\uC9C0 \uBBF8\uB9AC\uBCF4\uAE30</button>' : '<button type="button" class="pt-share-subbtn" data-act="open-share">\u{1F5BC} \uC804\uCCB4 \uC774\uBBF8\uC9C0 \uBBF8\uB9AC\uBCF4\uAE30</button>'}
    </div>
  </div>`;
  }
  function homePeopleBlock(app2) {
    const add = `<button type="button" class="pt-person pt-add" data-act="open-add" style="margin-top:6px">
      <span class="pt-ava" style="background:#fff">\uFF0B</span>
      <span class="pt-pinfo"><b>\uC0C8 \uC0AC\uB78C \uC0DD\uC77C \uB123\uAE30</b><span class="pt-sub">\uC0DD\uC77C\uB9CC \uC54C\uBA74 \uC624\uB298 \uCF00\uBBF8\uAC00 \uBC14\uB85C \uB098\uC640\uC694</span></span>
    </button>`;
    if (!app2.people.length) {
      return `<div class="pt-home-people">
      <div class="pt-lab">\uB0B4 \uC0AC\uB78C\uB4E4 \xB7 0\uBA85</div>
      ${add}
    </div>`;
    }
    const rows2 = app2.people.map((p3) => {
      var _a, _b;
      const score = (_b = (_a = app2.scores) == null ? void 0 : _a[p3.id]) == null ? void 0 : _b.score;
      return `<button type="button" class="pt-person" data-act="open-person" data-id="${esc(p3.id)}">
      <span class="pt-ava" style="background:${EL_BG2[p3.dayElement] || "var(--pt-water-bg)"}">${es4(initials(p3.name))}</span>
      <span class="pt-pinfo"><b>${es4(p3.name)}</b>
        <span class="pt-sub">${es4(relationOf(p3))} \xB7 ${es4(birthLabel(p3.raw))}</span></span>
      <span class="pt-pscore-wrap"><b class="pt-pscore">${score != null ? score : "\u2013"}</b><i class="pt-pscore-k">\uC624\uB298</i></span>
    </button>`;
    }).join("");
    return `<div class="pt-home-people">
    <div class="pt-lab">\uB0B4 \uC0AC\uB78C\uB4E4 \xB7 ${app2.people.length}\uBA85</div>
    <div class="pt-people">${rows2}${add}</div>
    <div class="pt-handcenter" style="margin-top:4px">${hand("\uC0AC\uB78C\uC744 \uB204\uB974\uBA74 \uADF8 \uC0AC\uB78C \uC624\uB298 \uCF00\uBBF8\uB85C \uAC00\uC694", 14)}</div>
  </div>`;
  }
  function renderHome2(app2) {
    var _a, _b, _c, _d;
    const me2 = homeMeValues(app2);
    const partner = homePartnerValues(app2);
    const panel = app2.ui.homePanel === "me" ? "me" : "chemi";
    const isMe = panel === "me";
    const meSaved = Boolean((_a = app2.state.me) == null ? void 0 : _a.birth);
    const partnerId = ((_b = app2.state.lastPair) == null ? void 0 : _b.bId) || "";
    const partnerSaved = Boolean(partnerId && ((_c = app2.state.people.find((p3) => p3.id === partnerId)) == null ? void 0 : _c.birth));
    const now = app2.todayDate || /* @__PURE__ */ new Date();
    const meName = ((_d = app2.state.me) == null ? void 0 : _d.name) || "\uB098";
    const meBlock = meSaved ? `${savedPersonCard({ who: "me", kicker: "\uB098 \xB7 ME", name: meName, birth: birthText2(app2.state.me.birth), time: app2.state.me.time, gender: app2.state.me.gender, cal: app2.state.me.cal, tilt: "l3", note: "\uC9C0\uB09C\uBC88 \uC815\uBCF4 \uCC44\uC6CC\uB480\uC5B4\uC694" })}
      <button type="button" class="pt-btn" data-act="go-me">\uB0B4 \uC0AC\uC8FC \uC5F4\uC5B4\uBCF4\uAE30</button>
      <div class="pt-preview" id="home-pv-me" aria-live="polite">${homePreviewInner("me", null)}</div>
      <p class="pt-note">\uBC14\uAFB8\uBA74 \uC624\uB298 \uC6B4\uC138\uBD80\uD130 \uB2E4\uC2DC \uACC4\uC0B0\uB3FC\uC694</p>` : `<form id="form-home-me" autocomplete="off">
      ${homePersonCard({ prefix: "hm", who: "me", kicker: "\uB098 \xB7 ME", person: me2, meSync: true, tilt: "l3" })}
      <button type="submit" class="pt-btn">\uB0B4 \uC0AC\uC8FC \uC5F4\uC5B4\uBCF4\uAE30</button>
      <div class="pt-preview" id="home-pv-me" aria-live="polite">${homePreviewInner("me", null)}</div>
    </form>`;
    const pairBlock = meSaved && partnerSaved ? `<div class="pt-hcols">
        ${savedPersonCard({ who: "me", kicker: "\uB098 \xB7 ME", name: meName, birth: birthText2(app2.state.me.birth), time: app2.state.me.time, gender: app2.state.me.gender, cal: app2.state.me.cal, tilt: "l3" })}
        ${savedPersonCard({ who: "you", kicker: "\uC0C1\uB300 \xB7 YOU", name: partner.name, birth: birthText2(partner.birth), time: partner.time, gender: partner.gender, cal: partner.cal, relation: partner.relation, id: partnerId, tilt: "r3", bg: "var(--pt-earth-bg)" })}
      </div>
      <button type="button" class="pt-btn" data-act="go-chemi">\uC6B0\uB9AC \uCF00\uBBF8 \uC5F4\uC5B4\uBCF4\uAE30</button>
      <div class="pt-preview" id="home-pv-chemi" aria-live="polite">${homePreviewInner("chemi", null)}</div>
      ${app2.people.length ? `<div class="pt-handcenter">${hand("\uC0C1\uB300\uB97C \uBC14\uAFB8\uB824\uBA74 \uC0AC\uB78C \uCE74\uB4DC\uB97C \uB20C\uB7EC\uC694", 15)}</div>` : ""}` : `<form id="form-home-chemi" autocomplete="off">
      <div class="pt-hcols">
        ${meSaved ? savedPersonCard({ who: "me", kicker: "\uB098 \xB7 ME", name: meName, birth: birthText2(app2.state.me.birth), time: app2.state.me.time, gender: app2.state.me.gender, cal: app2.state.me.cal, tilt: "l3" }) : homePersonCard({ prefix: "hc", who: "me", kicker: "\uB098 \xB7 ME", person: me2, meSync: true, tilt: "l3" })}
        ${homePersonCard({ prefix: "hp", who: "you", kicker: "\uC0C1\uB300 \xB7 YOU", person: partner, withRelation: true, tilt: "r3", bg: "var(--pt-earth-bg)" })}
      </div>
      <button type="submit" class="pt-btn">\uC6B0\uB9AC \uCF00\uBBF8 \uC5F4\uC5B4\uBCF4\uAE30</button>
      <div class="pt-preview" id="home-pv-chemi" aria-live="polite">${homePreviewInner("chemi", null)}</div>
      <div class="pt-handcenter">${hand(app2.people.length ? "\uC2DC\uAC04\uC744 \uB123\uC73C\uBA74 \uB124 \uBC88\uC9F8 \uAE30\uB465\uAE4C\uC9C0!" : "\uC0C1\uB300 \uC0DD\uC77C\uC744 \uB123\uC73C\uBA74 \uCF00\uBBF8\uAC00 \uBC14\uB85C \uC5F4\uB824\uC694", 15)}</div>
    </form>`;
    return `<div class="pt-view on" id="pt-v-home">
  <div class="pt-home pt-grain" data-mode="${panel}">
    <div class="pt-top"><span class="pt-logo-text">SAJU-CHEMI</span><span class="pt-date">${now.getFullYear()}.${pad24(now.getMonth() + 1)}</span></div>
    <div class="pt-hero">
      <div class="pt-hero-h">${isMe ? "\uC0DD\uC77C \uD558\uB098\uB85C,<br>\uB0B4 \uC0AC\uC8FC \uC804\uBD80." : "\uB458\uC758 \uC0DD\uC77C\uB85C,<br>\uC6B0\uB9AC \uC0AC\uC774 \uC804\uBD80."}</div>
      <div class="pt-sub pt-hero-sub">${isMe ? "\uAC00\uC785 \uC5C6\uC774 \uC624\uB298 \uC6B4\uC138\uBD80\uD130 \uD0C0\uACE0\uB09C \uACB0\uAE4C\uC9C0 \uBC14\uB85C \uC5F4\uB824\uC694." : "\uCE5C\uAD6C\xB7\uB3D9\uB8CC\xB7\uC5F0\uC778, \uB450 \uC0AC\uB78C \uACB0\uC774 \uC5B4\uB514\uC11C \uD1B5\uD558\uB294\uC9C0 \uBC14\uB85C \uBD10\uC694."}</div>
    </div>
    <div class="pt-modes" role="tablist" aria-label="\uC785\uB825 \uAC08\uB798">
      <button type="button" role="tab" class="pt-chip pt-mode ${isMe ? "on on-me" : "off"}" data-act="home-panel" data-panel="me" aria-selected="${isMe}">\u{1F464} \uB0B4 \uC0AC\uC8FC \uBCF4\uAE30</button>
      <button type="button" role="tab" class="pt-chip pt-mode ${isMe ? "off" : "on on-chemi"}" data-act="home-panel" data-panel="chemi" aria-selected="${!isMe}">\u{1F49E} \uCF00\uBBF8 \uBCF4\uAE30</button>
    </div>
    <div class="pt-privacy">\u{1F512} \uAC00\uC785 \uC5C6\uC774 \uC774 \uAE30\uAE30\uC5D0\uB9CC \uC548\uC804\uD558\uAC8C \uC800\uC7A5\uB3FC\uC694</div>
    <section class="pt-hpanel" data-hpanel="me" ${isMe ? "" : "hidden"}>${meBlock}</section>
    <section class="pt-hpanel" data-hpanel="chemi" ${isMe ? "hidden" : ""}>${pairBlock}</section>
    ${homePeopleBlock(app2)}
    <nav class="pt-seo-links" aria-label="\uC0AC\uC8FC \uAC00\uC774\uB4DC">
      <span class="pt-seo-k">\uC0AC\uC8FC \uAC00\uC774\uB4DC</span>
      <a href="./today/">\uC624\uB298\uC758 \uC0AC\uC8FC \uC6B4\uC138</a>
      <a href="./couple/">\uCEE4\uD50C \uC0AC\uC8FC \uAD81\uD569</a>
      <a href="./work/">\uC9C1\uC7A5 \uB3D9\uB8CC \uCF00\uBBF8</a>
      <a href="./friend/">\uCE5C\uAD6C \uCF00\uBBF8</a>
    </nav>
  </div>
  </div>`;
  }
  function renderInvitePaper(app2) {
    const inv = app2.invite;
    const done = app2.invitePair;
    const now = app2.todayDate || /* @__PURE__ */ new Date();
    const head = `<div class="pt-top"><span class="pt-logo-text">SAJU-CHEMI</span><span class="pt-date">${now.getFullYear()}.${pad24(now.getMonth() + 1)} \xB7 \uCD08\uB300\uC7A5</span></div>`;
    if (done) {
      const { pair: pair2 } = done;
      return `<div class="pt-phone"><div class="pt-view on" id="pt-v-invite">
      <div class="pt-home pt-grain">
        ${head}
        <div class="pt-hero">
          <div class="pt-center-h">${es4(pair2.nickname)}</div>
          <div class="pt-sub pt-hero-sub">${es4(pair2.a.name)} \xD7 ${es4(pair2.b.name)} \xB7 ${pair2.score}\uC810 \xB7 ${es4(pair2.band.label)}</div>
          <div class="pt-handcenter">${hand("\uC774\uC81C \uC6B0\uB9AC \uC0AC\uC774, \uC800\uC7A5\uD574 \uB458\uAE4C\uC694?", 17)}</div>
        </div>
        ${card(
        `${tape("left:50%;top:-11px;transform:translateX(-50%) rotate(-3deg)")}
          ${lab("SAJU-CHEMI \xB7 \uCF00\uBBF8")}
          <div class="pt-big pt-big-2">${es4(pair2.a.name)} \xD7 ${es4(pair2.b.name)}</div>
          <div class="pt-poster-score">${pair2.score}<span style="font-size:13px;font-weight:800">\uC810</span></div>
          <div class="pt-big">${es4(pair2.band.label)}</div>
          <div class="pt-sub" style="padding-right:64px">${es4(clip(pair2.band.line, 44))}</div>
          ${pair2.score >= 80 ? stamp("\uCF00\uBBF8 \uC778\uC99D", "right:14px;bottom:14px;font-size:12px") : ""}`,
        { tilt: "l2", style: "background:var(--pt-wood-bg)" }
      )}
        <button type="button" class="pt-btn" data-act="invite-save">\uCF00\uBBF8 \uBAA9\uB85D\uC5D0 \uC800\uC7A5\uD558\uACE0 \uC804\uCCB4 \uBCF4\uAE30</button>
        <button type="button" class="pt-btn-sub" data-act="invite-restart">\uB2E4\uB978 \uC0AC\uB78C\uC73C\uB85C \uB2E4\uC2DC \uBCF4\uAE30</button>
        <div class="pt-handcenter">${hand("\uC800\uC7A5\uD558\uBA74 \uC774 \uAE30\uAE30 \uBAA9\uB85D\uC5D0 \uB0A8\uC544\uC694", 15)}</div>
      </div>
      </div></div>`;
    }
    return `<div class="pt-phone"><div class="pt-view on" id="pt-v-invite">
    <div class="pt-home pt-grain">
      ${head}
      <div class="pt-hero">
        <div class="pt-logo-wrap" style="animation:none">
          <div class="pt-logo-box" style="background:var(--pt-earth-bg)">
            <div class="pt-logo-word">\uCD08\uB300</div>
            <div class="pt-logo-hand">\uCF00\uBBF8 \uD55C \uC7A5</div>
          </div>
          <span class="pt-sticker" style="right:-18px;bottom:-8px;transform:rotate(7deg);background:#fef9c3">\uC0DD\uC77C\uB9CC</span>
        </div>
        <div class="pt-hero-h">${inv.n ? `${es4(inv.n)}\uB2D8\uC774<br>\uCF00\uBBF8 \uCD08\uB300\uC7A5\uC744 \uBCF4\uB0C8\uC5B4\uC694` : "\uCE5C\uAD6C\uAC00<br>\uCF00\uBBF8 \uCD08\uB300\uC7A5\uC744 \uBCF4\uB0C8\uC5B4\uC694"}</div>
        <div class="pt-sub pt-hero-sub">\uB0B4 \uC0DD\uC77C\uB9CC \uB123\uC73C\uBA74 \uCF00\uBBF8\uAC00 \uBC14\uB85C \uB098\uC640\uC694. \uC2DC\uAC04\uC740 \uBAB0\uB77C\uB3C4 \uB3FC\uC694.</div>
      </div>
      <form id="form-invite" autocomplete="off">
        ${homePersonCard({ prefix: "iv", who: "me", kicker: "\uB0B4 \uC815\uBCF4", person: {}, tilt: "l3" })}
        <button type="submit" class="pt-btn">\uCF00\uBBF8 \uC5F4\uAE30</button>
        <div class="pt-handcenter">${hand("\uC7AC\uBBF8\uB85C \uBCF4\uB294 \uCF58\uD150\uCE20\uC608\uC694 \xB7 \uB0B4 \uC815\uBCF4\uB294 \uC774 \uAE30\uAE30\uC5D0\uB9CC", 14)}</div>
      </form>
    </div>
    </div></div>`;
  }
  var GOD_LINE = {
    \uBE44\uAC81: "var(--pt-wood)",
    \uC2DD\uC0C1: "var(--pt-fire)",
    \uC7AC\uC131: "var(--pt-earth)",
    \uAD00\uC131: "var(--pt-metal)",
    \uC778\uC131: "var(--pt-water)"
  };
  var hubItem = (app2, ch, k2) => {
    var _a, _b, _c;
    return ((_c = (_b = (((_a = app2.todayHub) == null ? void 0 : _a.chapters) || []).find((c2) => c2.key === ch)) == null ? void 0 : _b.items) == null ? void 0 : _c.find((i2) => i2.key === k2)) || {};
  };
  var rowLine = (k2, v3, n2 = 46) => `<div class="pt-rowline"><b>${es4(k2)}</b><span>${es4(clip(v3, n2))}</span></div>`;
  function paperDayInner(sel) {
    if (!sel) return `${lab("\uACE0\uB978 \uB0A0")}<div class="pt-big">\uB0A0\uC9DC\uB97C \uB20C\uB7EC \uBCF4\uC138\uC694</div>`;
    const tapHint = '<span class="pt-tap">\uC774 \uB0A0 \uC790\uC138\uD788</span>';
    const red = sel.level === "bad" || sel.level === "caution";
    return `${lab(`${sel.month}\uC6D4 ${sel.day}\uC77C \xB7 ${sel.iljinLabel}`, red ? "#b91c1c" : "var(--pt-earth)")}
    <div class="pt-dayrow"><b>${sel.score}</b><span>\uC810</span><i>${es4(sel.levelWord)}</i></div>
    <div class="pt-sub">${es4(clip(sel.line, 46))}</div>
    <div class="pt-tags"><span class="pt-chip">${decMark4(sel.decision.code)} ${es4(sel.decision.label)}</span>
      <span class="pt-chip">${es4(sel.levelWord)}</span></div>${tapHint}`;
  }
  function calGrid(app2, cal, sel) {
    const head = WEEK.map((w2) => `<div class="pt-calw">${w2}</div>`).join("");
    const cells = (cal.rows || []).flat().map((c2) => {
      if (c2.blank) return '<div class="pt-calc"></div>';
      const on = sel && c2.date === sel.date;
      const tone = c2.level === "good" ? "good" : c2.level === "bad" || c2.level === "caution" ? "care" : "";
      const mark = tone === "good" ? '<i class="pt-mark good" aria-hidden="true">\u25CB</i>' : tone === "care" ? '<i class="pt-mark care" aria-hidden="true">\u25B3</i>' : '<i class="pt-mark none" aria-hidden="true">\xB7</i>';
      const label = `${c2.day}\uC77C${c2.isToday ? " \uC624\uB298" : ""}${c2.level === "good" ? " \uC88B\uC740 \uB0A0" : c2.level === "bad" || c2.level === "caution" ? " \uC870\uC2EC\uD560 \uB0A0" : ""}${on ? " \xB7 \uACE0\uB978 \uB0A0" : ""}`;
      return `<button type="button" class="pt-calc vcal-cell${on ? " sel" : ""}${c2.isToday ? " today" : ""}" data-act="day" data-date="${c2.date}" aria-label="${label}" aria-pressed="${on ? "true" : "false"}"><span>${c2.day}</span>${mark}</button>`;
    }).join("");
    return `<div class="pt-cal">${head}${cells}</div>`;
  }
  function todayScorePage(app2) {
    var _a;
    const h2 = app2.todayHub;
    const f2 = app2.todayFortune;
    const el2 = ((_a = app2.today) == null ? void 0 : _a.stemElement) || app2.sajuDetail.dayElement || "\uC218";
    const pts = (f2 == null ? void 0 : f2.points) || [];
    const lucky = (f2 == null ? void 0 : f2.lucky) || {};
    const dec = h2.summary.decision || {};
    const ptLine = (p3) => rowLine(p3.k, p3.v, 44);
    const timeRows = hubItem(app2, "day", "time").rows || [];
    const bite = hubItem(app2, "night", "bite").body || "";
    return `<section class="pt-pg pt-grain" data-page="1" data-label="\uC624\uB298">
    ${topRow("\uC624\uB298", dateSide(`${app2.todayDate.getMonth() + 1}.${app2.todayDate.getDate()} ${WEEK[app2.todayDate.getDay()]}\uC694\uC77C \xB7 ${h2.iljinLabel}`))}
    <div class="pt-grid2">
      ${card(
      `${tape("left:16px;top:-11px;transform:rotate(-6deg)")}
        ${lab(`\uC624\uB298\uC758 \uAE30\uC6B4 \xB7 ${elLab(el2)}\uC758 \uB0A0`, EL_INK2[el2] || "")}
        <div class="pt-score">${h2.score}<span>\uC810</span></div>
        <div class="pt-big">${es4(clip(h2.summary.line, 34))}</div>
        <div class="pt-tags"><span class="pt-chip">${es4(h2.tierWord)}</span><span class="pt-chip">${decMark4(dec.code)} ${es4(dec.label)}</span></div>
        <div class="pt-hand-corner pt-hand-left">${hand(clip(h2.amulet, 16), 17)}</div>`,
      { tilt: "l2", cls: "pt-tall", tap: "today-energy", tapLabel: "\uC790\uC138\uD788", style: `background:${EL_BG2[el2] || "var(--pt-water-bg)"}` }
    )}
      ${card(
      `${lab("\uD589\uC6B4 3\uC885", "var(--pt-earth)")}
        <div class="pt-rows">
          ${rowLine("\uC0C9", lucky.color || "", 20)}
          ${rowLine("\uBC29\uD5A5", lucky.direction || "", 20)}
          ${rowLine("\uC790\uB9AC", lucky.place || "", 24)}
          ${rowLine("\uC2DC\uAC04", h2.golden || "", 20)}
        </div>
        ${bite ? `<div class="pt-tip">${hand("\uD55C \uC785", 14)}<span>${es4(clip(bite, 30))}</span></div>` : ""}`,
      { tilt: "l2", cls: "pt-tall", tap: "today-lucky", tapLabel: "\uC5EC\uAE30\uB85C!", style: "background:var(--pt-earth-bg)" }
    )}
    </div>
    ${card(
      `${lab("\uC624\uC804 \xB7 \uC624\uD6C4 \xB7 \uBC24", "var(--pt-earth)")}
      <div class="pt-rows">${timeRows.map((r2) => rowLine(r2.k, r2.v, 62)).join("")}</div>
      <div class="pt-tags">${chip("\uC2DC\uAC04\uB300 \uB354 \uBCF4\uAE30", "open-flow-sheet")}</div>`,
      { tilt: "r2", cls: "pt-slim", style: "background:var(--pt-earth-bg)" }
    )}
    ${shareCta("me")}
    ${card(
      `${lab("\uBD84\uC57C\uBCC4 \uC6B4\uC138")}<div class="pt-rows">${pts.map(ptLine).join("")}</div>`,
      { cls: "pt-slim", tap: "today-areas", tapLabel: "\uBD84\uC57C\uBCC4\uB85C \uB354 \uBCF4\uAE30" }
    )}
    ${card(
      `${lab("\uC774\uBC88 \uC8FC\uC5D0\uC11C \uC624\uB298", "var(--pt-earth)")}
      <div class="pt-mini-body">${es4(clip(hubItem(app2, "day", "week").body, 84))}</div>`,
      { tilt: "r2", cls: "pt-slim pt-hidemid", tap: "today-quote", tapAt: "l", tapLabel: "\uC774\uBC88 \uC8FC \uC6B4\uC138", style: "background:var(--pt-earth-bg)" }
    )}
    <div class="pt-handcenter">${hand(clip(h2.summary.move, 30), 16)}</div>
  </section>`;
  }
  function todayWorkPage(app2) {
    var _a;
    const h2 = app2.todayHub;
    const dec = h2.summary.decision || {};
    const work = hubItem(app2, "work", "worktime");
    const wallet = hubItem(app2, "work", "money");
    const focus = hubItem(app2, "work", "focus");
    const distract = hubItem(app2, "work", "distract");
    const tomorrow = hubItem(app2, "day", "tomorrow");
    const tm = h2.tomorrow || {};
    return `<section class="pt-pg pt-grain" data-page="2" data-label="\uC77C \xB7 \uB3C8">
    ${topRow("\uC77C \xB7 \uB3C8", handSide(`${decMark4(dec.code)} ${dec.label}`, 18))}
    ${card(
      `${lab("\uC624\uB298 \uC77C \xB7 \uACB0\uC815 \uD0C0\uC774\uBC0D")}
      <div class="pt-rows">
        ${rowLine("\uC77C", work.body, 62)}
        ${rowLine("\uC9C0\uAC11", wallet.body, 62)}
        ${rowLine("\uC9D1\uC911", focus.body, 62)}
        ${rowLine("\uB534\uAE38", distract.body, 62)}
      </div>`,
      { cls: "pt-slim", tap: "today-work", tapLabel: "\uC77C\xB7\uB3C8 \uC790\uC138\uD788" }
    )}
    ${card(
      `${lab("\uC624\uB298 \uACB0\uC815 \uC2E0\uD638\uB4F1", "#1d4ed8")}
      <div class="pt-big">${decMark4(dec.code)} ${es4(dec.label)}</div>
      <div class="pt-sub">${es4(clip(dec.why, 76))}</div>`,
      { tilt: "l2", cls: "pt-slim" }
    )}
    ${card(
      `${lab("\uC870\uC2EC\uD560 \uAC83", "#b91c1c")}
      <div class="pt-mini-body">${es4(clip(h2.summary.mistake, 62))}</div>
      ${stamp("\uC8FC\uC758", "right:8px;bottom:8px;font-size:10px;border-width:2px")}`,
      { tilt: "r2", cls: "pt-slim", tap: "today-caution", tapAt: "l", tapLabel: "\uC65C \uC870\uC2EC?", style: "background:var(--pt-fire-bg)" }
    )}
    ${card(
      `${lab("\uB0B4\uC77C\uC740 \uBBF8\uB9AC \uBCF4\uBA74", "var(--pt-earth)")}
      <div class="pt-big pt-big-2">\uB0B4\uC77C ${(_a = tm.score) != null ? _a : "\u2013"}\uC810</div>
      <div class="pt-tags"><span class="pt-chip">${es4(tm.tierWord || "")}</span><span class="pt-chip">${es4(tm.label || tomorrow.chip || "\uB0B4\uC77C")}</span></div>
      <div class="pt-sub">${es4(clip(tm.line || tomorrow.body, 92))}</div>
      <div class="pt-handcenter" style="margin-top:5px">${hand("\uC624\uB298\uBCF4\uB2E4 \uCC9C\uCC9C\uD788 \uAC00\uB3C4 \uB3FC\uC694", 15)}</div>`,
      { tilt: "l3", cls: "pt-slim", style: "background:var(--pt-earth-bg)" }
    )}
  </section>`;
  }
  function todayPeoplePage(app2) {
    var _a, _b, _c, _d, _e2, _f, _g, _h, _i;
    const h2 = app2.todayHub;
    const w2 = app2.dailyWellbeing;
    const talk = hubItem(app2, "people", "talk");
    const words = hubItem(app2, "people", "words");
    const meals = (w2 == null ? void 0 : w2.meals) || [];
    const checks = ((_b = (((_a = h2.chapters.find((c2) => c2.key === "night")) == null ? void 0 : _a.items) || []).find((i2) => i2.key === "checks")) == null ? void 0 : _b.checks) || [];
    return `<section class="pt-pg pt-grain" data-page="3" data-label="\uC0AC\uB78C \xB7 \uCEE8\uB514\uC158">
    ${topRow("\uC0AC\uB78C \xB7 \uCEE8\uB514\uC158", handSide((w2 == null ? void 0 : w2.label) ? `${w2.label} \uCCB4\uC9C8` : "\uAC00\uBCCD\uAC8C", 18))}
    ${card(
      `${lab("\uC0AC\uB78C \uB9CC\uB098\uACE0 \uD1A1\uD560 \uB54C")}
      <div class="pt-rows">
        ${rowLine("\uB9D0\uD22C", talk.body, 64)}
        ${rowLine("\uAE08\uAE30", words.body, 64)}
      </div>`,
      { cls: "pt-slim", tap: "today-people", tapLabel: "\uC0AC\uB78C \uC790\uC138\uD788" }
    )}
    ${card(
      `${lab("\uC624\uB298 \uCEE8\uB514\uC158", "var(--pt-earth)")}
      <div class="pt-mini-body">${es4(clip(((_d = (_c = w2 == null ? void 0 : w2.today) == null ? void 0 : _c.condition) == null ? void 0 : _d.line) || ((_f = (_e2 = w2 == null ? void 0 : w2.today) == null ? void 0 : _e2.condition) == null ? void 0 : _f.label) || "", 64))}</div>
      <div class="pt-rows">
        ${((_g = w2 == null ? void 0 : w2.today) == null ? void 0 : _g.dish) ? rowLine("\uC785\uC5D0", w2.today.dish, 32) : ""}
        ${((_h = w2 == null ? void 0 : w2.today) == null ? void 0 : _h.avoid) ? rowLine("\uD53C\uD558\uBA74", w2.today.avoid, 32) : ""}
        ${(w2 == null ? void 0 : w2.sleep) ? rowLine("\uC7A0", w2.sleep, 36) : ""}
        ${((_i = w2 == null ? void 0 : w2.today) == null ? void 0 : _i.activity) ? rowLine("\uC6C0\uC9C1\uC784", w2.today.activity, 36) : ""}
        ${(w2 == null ? void 0 : w2.rhythm) ? rowLine("\uC0DD\uD65C \uD328\uD134", w2.rhythm, 34) : ""}
      </div>
      ${meals.length ? `<div class="pt-sep" aria-hidden="true"></div>
        ${lab("\uC624\uB298 \uB07C\uB2C8", "var(--pt-earth)")}
        <div class="pt-rows">${meals.map((m2) => rowLine(m2.when, m2.menu, 34)).join("")}</div>` : ""}`,
      { tilt: "l2", cls: "pt-slim", tap: "today-body", tapLabel: "\uC624\uB298 \uCEE8\uB514\uC158 \uC790\uC138\uD788", style: "background:var(--pt-wood-bg)" }
    )}
    ${card(
      `${lab("\uC624\uB298 \uD574\uCE58\uC6B8 \uAC83")}
      <div class="pt-checks">${checks.map((c2) => {
        var _a2;
        return `<button type="button" class="pt-check${((_a2 = app2.checks) == null ? void 0 : _a2[c2.id]) ? " on" : ""}" data-act="check-item" data-check="${c2.id}">${es4(c2.text)}</button>`;
      }).join("")}</div>
      ${sticker("\uD560 \uC77C", "right:8px;top:-11px;transform:rotate(6deg);background:#fef9c3")}`,
      { tilt: "r2", cls: "pt-slim", style: "background:var(--pt-earth-bg)" }
    )}
  </section>`;
  }
  function todayFlowPage(app2) {
    const cal = app2.calendar;
    const sel = app2.calendarDay;
    const now = app2.todayDate;
    const goodList = ((cal == null ? void 0 : cal.rows) || []).flat().filter((c2) => c2.date && c2.level === "good").map((c2) => c2.day);
    const goodDays = goodList.length;
    const busy = ((cal == null ? void 0 : cal.rows) || []).flat().filter((c2) => c2.date && (c2.level === "bad" || c2.level === "caution")).length;
    const strip = Array.from({ length: 10 }, (_2, i2) => {
      const dt = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i2);
      const day = dayOf(app2.me, dt);
      const tone = day.level === "good" ? "good" : day.level === "bad" || day.level === "caution" ? "care" : "";
      const mark = tone === "good" ? "\u25CB" : tone === "care" ? "\u25B3" : "\xB7";
      const label = `${dt.getMonth() + 1}\uC6D4 ${dt.getDate()}\uC77C ${WEEK[dt.getDay()]}\uC694\uC77C \xB7 ${day.score}\uC810${tone === "good" ? " \uC88B\uC740 \uB0A0" : tone === "care" ? " \uC870\uC2EC\uD560 \uB0A0" : ""}`;
      return `<button type="button" class="pt-calc vcal-cell${i2 === 0 ? " today" : ""}" data-act="day" data-date="${day.date}" aria-label="${es4(label)}"><span class="pt-calw" style="font-size:8.5px">${WEEK[dt.getDay()]}</span><span>${dt.getDate()}</span><i class="pt-mark ${tone || "none"}" aria-hidden="true">${mark}</i></button>`;
    }).join("");
    return `<section class="pt-pg pt-grain" data-page="4" data-label="10\uC77C \xB7 \uB2EC\uB825">
    ${topRow("10\uC77C \xB7 \uB2EC\uB825", dateSide(cal ? cal.label : "\uC55E\uC73C\uB85C 10\uC77C"))}
    ${card(
      `${lab("\uC55E\uC73C\uB85C 10\uC77C", "var(--pt-earth)")}${hand("\u25CB \uC88B\uC740 \uB0A0 \xB7 \u25B3 \uC870\uC2EC", 14)}
      <div class="pt-strip" style="display:grid;grid-template-columns:repeat(10,1fr);gap:2px;text-align:center;margin-top:5px;">${strip}</div>
      <div class="pt-sub">\uC88B\uC740 \uB0A0 ${goodDays}\uAC1C \xB7 \uC870\uC2EC\uD560 \uB0A0 ${busy}\uAC1C${goodList.length ? ` \xB7 \uC774\uB2EC \uC88B\uC740 \uB0A0 ${es4(goodList.slice(0, 6).join("\xB7"))}\uC77C` : ""}</div>`,
      { cls: "pt-slim", tilt: "l2" }
    )}
    ${card(
      `${lab("\uC774\uB2EC \uB2EC\uB825")}
      <div class="pt-calnav">
        <button type="button" class="pt-mini" data-act="month-prev" aria-label="\uC774\uC804 \uB2EC">${arrowSvg("l")}</button>
        <button type="button" class="pt-mini" data-act="month-next" aria-label="\uB2E4\uC74C \uB2EC">${arrowSvg("r")}</button>
        <button type="button" class="pt-mini pt-mini-wide" data-act="year-sheet">12\uB2EC</button>
        <button type="button" class="pt-mini pt-mini-wide" data-act="today-jump" aria-label="\uC774\uBC88 \uB2EC \uC624\uB298\uB85C \uB3CC\uC544\uAC00\uAE30">\uC624\uB298\uB85C</button>
      </div>
      ${cal ? calGrid(app2, cal, sel) : '<p class="pt-sub">\uC0DD\uC77C\uC744 \uB123\uC73C\uBA74 \uD558\uB8E8\uD558\uB8E8 \uC6B4\uC138\uAC00 \uC5F4\uB824\uC694.</p>'}
      <div class="pt-daycard" id="cal-day" data-paper="1" data-act="detail" data-key="cal-day" role="button" tabindex="0" style="margin-top:auto">${paperDayInner(sel)}</div>`,
      { cls: "pt-calcard pt-fill" }
    )}
  </section>`;
  }
  function renderToday(app2) {
    if (!app2.me || !app2.sajuDetail || !app2.self || !app2.todayHub) return renderHome2(app2);
    return `<div class="pt-view on" id="pt-v-today">
    <div class="pt-sc" data-sc="today">
      ${todayScorePage(app2)}${todayWorkPage(app2)}${todayPeoplePage(app2)}${todayFlowPage(app2)}
    </div>
  </div>`;
  }
  function mePillarsPage(app2) {
    const sd = app2.sajuDetail;
    const r2 = app2.self;
    const day = sd.pillars.find((p3) => p3.isDay) || {};
    const order = ["hour", "day", "month", "year"];
    const byKey = Object.fromEntries(sd.pillars.map((p3) => [p3.key, p3]));
    const stemImg = STEM_IMAGE[day.stem] || {};
    const tags2 = [`${sd.strong.label} \uAE30\uC6B4`, `${sd.weak.label} \uBD80\uC871`, sd.geukguk.name];
    const cells = order.map((k2) => {
      const p3 = byKey[k2];
      if (!p3) {
        return `<button type="button" class="pt-pil is-empty" data-act="pillar-sheet" data-key="${k2}">
        <span class="pt-pil-k">\uC2DC\uC8FC</span><b>?</b><span class="pt-pil-g">\uC2DC\uAC04 \uBAA8\uB984</span></button>`;
      }
      return `<button type="button" class="pt-pil${p3.isDay ? " is-day" : ""}" data-act="pillar-sheet" data-key="${k2}">
      <span class="pt-pil-k">${es4(p3.label)}</span><b>${es4(p3.stemHanja)}${es4(p3.branchHanja)}</b>
      <span class="pt-pil-g">${es4(p3.stem)}${es4(p3.branch)} \xB7 ${es4(p3.stemGod)}</span></button>`;
    }).join("");
    return `<section class="pt-pg pt-grain" data-page="1" data-label="\uC0AC\uC8FC \uC5EC\uB35F \uAE00\uC790">
    ${topRow("\uB0B4 \uC0AC\uC8FC", handSide(r2.character.nickname, 20))}
    <div class="pt-grid2 pt-grow">
      ${card(
      `${tape("right:18px;top:-11px;transform:rotate(5deg)")}
        ${lab("\uC77C\uC8FC")}
        <div class="pt-hanja">${es4(day.stemHanja)}${es4(day.branchHanja)}</div>
        <div class="pt-big">${es4(day.stem)}${es4(day.branch)}\uC77C\uC8FC</div>
        <div class="pt-sub">${es4(sd.dayPoint)}</div>
        <div class="pt-tags">${tags2.map((t2) => `<span class="pt-chip">#${es4(t2)}</span>`).join("")}</div>
        <div class="pt-hand-corner">${hand(clip(sd.geukguk.plain, 14), 15)}</div>`,
      { tilt: "l2", cls: "pt-tall", tap: "me-ilju", tapAt: "l", tapLabel: "\uC77C\uC8FC \uD480\uC774", style: "background:var(--pt-wood-bg)" }
    )}
      <div class="pt-col">
        ${card(`${lab("\uC77C\uAC04")}<div class="pt-big">${es4(day.stem)} ${es4(day.stemHanja)}</div>
          <div class="pt-sub">${es4(elLab(day.stemElement))} \xB7 ${es4(stemImg.image || "")}</div>`, { tilt: "r2", cls: "pt-half", tap: "me-daystem", tapLabel: "\uC77C\uAC04 \uC790\uC138\uD788" })}
        ${card(`${lab("\uBCC4\uBA85", "var(--pt-earth)")}<div class="pt-big">${es4(r2.character.nickname)}</div>
          <div class="pt-sub">${es4(clip(r2.character.tag, 18))}</div>`, { tilt: "l2", cls: "pt-half", tap: "me-nickname", tapLabel: "\uC65C \uC774 \uBCC4\uBA85?", style: "background:var(--pt-earth-bg)" })}
      </div>
    </div>
    ${card(
      `${lab(`\uC0AC\uC8FC \uC5EC\uB35F \uAE00\uC790 ${sd.hasHour ? "" : "\xB7 \uC2DC\uC8FC \uBE44\uC5B4 \uC788\uC74C"}`)}${hand("\uB204\uB974\uBA74 \uAE30\uB465 \uD480\uC774", 15)}
      <div class="pt-pils">${cells}</div>
      <div class="pt-rows" style="margin-top:auto; padding-top:12px">
        ${rowLine("\uD0C0\uACE0\uB09C \uACB0", sd.geukguk.basis || sd.geukguk.plain, 40)}
        ${rowLine("\uADE0\uD615", sd.strength.label, 30)}
      </div>`,
      { cls: "pt-slim pt-fill" }
    )}
    <div class="pt-handcenter">${hand(`\uACC4\uC0B0 \uAE30\uC900 \xB7 ${calcBasis(app2.state.me || {})}`, 14)}</div>
  </section>`;
  }
  function meTenGodPage(app2) {
    var _a, _b;
    const sd = app2.sajuDetail;
    const max = Math.max(1, ...sd.godBars.map((b2) => b2.n));
    const bars2 = sd.godBars.map((b2) => barLine(b2.label, b2.n, GOD_LINE[b2.group], max)).join("");
    const pillarRows = ["year", "month", "day", "hour"].map((k2) => {
      var _a2;
      const p3 = (_a2 = sd.panels) == null ? void 0 : _a2[k2];
      const names = p3 && !p3.empty ? p3.rows.map((x2) => x2.name).filter(Boolean).join(" \xB7 ") : "\uC2DC\uAC04 \uBAA8\uB984";
      return rowLine(p3 && !p3.empty ? p3.label : "\uC2DC\uC8FC", names, 40);
    }).join("");
    const core = ((_a = sd.sinsal) == null ? void 0 : _a.core) || [];
    const second = ((_b = sd.sinsal) == null ? void 0 : _b.second) || [];
    const salChips = [
      ...core.map((s2) => `<span class="pt-chip on">${es4(s2.name)}</span>`),
      ...second.map((s2) => `<span class="pt-chip">${es4(s2.name)}</span>`)
    ].join("");
    return `<section class="pt-pg pt-grain" data-page="2" data-label="\uC2ED\uC131\uACFC \uC2E0\uC0B4">
    ${topRow("\uC2ED\uC131\uACFC \uC2E0\uC0B4", handSide(sd.godTopLabel, 19))}
    ${card(
      `${lab("\uC2ED\uC131 \uBD84\uD3EC")}
      <div class="pt-bars">${bars2}</div>
      <div>${hand(`${sd.godTopLabel} \uCABD\uC774 \uC81C\uC77C \uB450\uAEBC\uC6CC\uC694`, 16)}</div>`,
      { cls: "pt-slim" }
    )}
    ${card(
      `${lab("\uB124 \uAE30\uB465\uC758 \uC2ED\uC131")}<div class="pt-rows">${pillarRows}</div>`,
      { tilt: "l2", cls: "pt-slim", tap: "me-ilju", tapAt: "l", tapLabel: "\uAE30\uB465 \uD480\uC774" }
    )}
    ${card(
      `${lab("\uC2E0\uC0B4 \xB7 \uD575\uC2EC", "var(--pt-earth)")}
      <div class="pt-tags">${salChips || '<span class="pt-chip">\uB208\uC5D0 \uB744\uB294 \uC2E0\uC0B4\uC740 \uC5C6\uC5B4\uC694</span>'}</div>
      ${core[0] ? `<div class="pt-sub">${es4(clip(core[0].plain, 70))}</div>` : `<div class="pt-sub">${es4("\uC774 \uD310\uC5D0\uC11C\uB294 \uD06C\uAC8C \uD280\uB294 \uC2E0\uC0B4 \uC5C6\uC774 \uB2F4\uBC31\uD55C \uD3B8\uC774\uC5D0\uC694.")}</div>`}`,
      { tilt: "r2", cls: "pt-slim", style: "background:var(--pt-earth-bg)" }
    )}
    ${card(
      `${lab("\uB2E4\uC12F \uAC08\uB798, \uD55C \uC904 \uB73B", "var(--pt-earth)")}
      <div class="pt-sub">\uB0B4 \uD798\uC740 \uB0B4 \uBAAB\uC744 \uCC59\uAE30\uACE0 \uBC84\uD2F0\uB294 \uD798, \uD45C\uD604\uC740 \uC548\uC5D0 \uC788\uB294 \uAC78 \uAEBC\uB0B4 \uBCF4\uC5EC\uC8FC\uB294 \uD798\uC774\uC5D0\uC694. \uB3C8\uC740 \uD604\uC2E4\uB85C \uC7A1\uC544 \uC190\uC5D0 \uC950\uB294 \uD798, \uADDC\uCE59\uC740 \uD3C9\uAC00\uC640 \uAE30\uC900 \uC548\uC5D0\uC11C \uC11C\uB294 \uD798, \uBC30\uC6C0\uC740 \uBC1B\uC544\uB4E4\uC774\uACE0 \uCC44\uC6B0\uB294 \uD798\uC774\uC5D0\uC694.</div>`,
      { tilt: "l3", cls: "pt-slim pt-hideshort", style: "" }
    )}
    ${core[0] ? `<div class="pt-handcenter">${hand(clip(core[0].desc, 40), 14)}</div>` : ""}
  </section>`;
  }
  function meElementPage(app2) {
    const sd = app2.sajuDetail;
    const max = Math.max(1, ...sd.bars.map((b2) => b2.n));
    const bars2 = sd.bars.map((b2) => {
      const over = (sd.overflowing || []).includes(b2.e);
      const empty = (sd.emptyEls || []).includes(b2.e) && b2.n <= 1;
      const note = empty ? "\uBE44\uC5B4 \uC788\uC5B4\uC694" : over ? "\uB118\uCE58\uB294 \uAE30\uC6B4!" : "";
      return barLine(b2.label, b2.n, EL_LINE2[b2.e], max, note);
    }).join("");
    const fit = String(sd.geukguk.fit || "").split(" \xB7 ").filter(Boolean);
    return `<section class="pt-pg pt-grain" data-page="3" data-label="\uC624\uD589\uACFC \uC131\uD5A5">
    ${topRow("\uC624\uD589\uACFC \uC131\uD5A5", handSide(sd.strength.score != null ? `\uADE0\uD615 ${sd.strength.score}\uC810` : sd.strength.plain, 19))}
    ${card(`${lab("\uC624\uD589 \uBD84\uD3EC")}<div class="pt-bars">${bars2}</div>
      <div class="pt-tags">${chip("\uC0AC\uC8FC \uADFC\uAC70", "open-why", 'data-why="me-4"')}</div>`, { cls: "pt-slim", tap: "me-element", tapLabel: "\uC624\uD589 \uC790\uC138\uD788" })}
    <div class="pt-grid2 pt-quad pt-grow">
      ${card(
      `${lab("\uC131\uACA9 \xB7 \uAC15\uC810")}<div class="pt-mini-body">${es4(clip(sd.strong.text, 44))}</div>`,
      { tilt: "l2", cls: "pt-third", tap: "me-strong", style: "background:var(--pt-wood-bg)" }
    )}
      ${card(
      `${lab("\uC57D\uC810 \xB7 \uC870\uC2EC", "#b91c1c")}<div class="pt-mini-body">${es4(`${sd.weak.label}\uC774 \uBE44\uBA74 \u2014 ${clip(sd.weak.text, 40)}`)}</div>`,
      { tilt: "r2", cls: "pt-third", tap: "me-weak", style: "background:var(--pt-fire-bg)" }
    )}
      ${card(
      `${lab("\uC798 \uB9DE\uB294 \uC77C", "var(--pt-earth)")}<div class="pt-mini-body">${es4(clip(fit[0] || sd.geukguk.plain, 26))}</div>`,
      { cls: "pt-third", tap: "me-fit", style: "background:var(--pt-earth-bg)" }
    )}
      ${card(
      `${lab("\uCC44\uC6B8 \uAE30\uC6B4", "#1d4ed8")}<div class="pt-mini-body">${es4(sd.yongsin.label)}<br>${es4(clip((sd.yongsin.how || [])[0] || "", 24))}</div>`,
      { tilt: "l2", cls: "pt-third", tap: "me-fill", style: "background:var(--pt-water-bg)" }
    )}
    </div>
  </section>`;
  }
  function meDaeunPage(app2) {
    var _a, _b;
    const sd = app2.sajuDetail;
    const cur = sd.daeun.current;
    const list2 = sd.daeun.list || [];
    const year = sd.year || {};
    const chips = list2.slice(0, 8).map((x2) => {
      const on = cur && x2.startAge === cur.startAge;
      return `<span class="pt-chip${on ? " on" : ""}">${x2.startAge}~${x2.endAge} ${es4(x2.ganzhi || "")}</span>`;
    }).join("");
    return `<section class="pt-pg pt-grain" data-page="4" data-label="\uB300\uC6B4\uACFC \uC62C\uD574">
    ${topRow("\uB300\uC6B4\uACFC \uC62C\uD574", handSide(cur ? "\uC9C0\uAE08 \uC5EC\uAE30!" : "\uC62C\uD574\uBD80\uD130", 19))}
    ${card(
      `${tape("left:18px;top:-11px;transform:rotate(-4deg)")}
      ${lab(cur ? `\uD604\uC7AC \uB300\uC6B4 \xB7 ${cur.startAge}~${cur.endAge}\uC138` : "\uB300\uC6B4")}
      <div class="pt-hanja pt-hanja-sm">${es4(cur ? cur.ganzhi || "" : "\u2013")}</div>
      <div class="pt-big">${es4(cur ? `${cur.stemGod} \uB300\uC6B4` : "\uC2DC\uAC04\uC744 \uB123\uC73C\uBA74 \uB300\uC6B4\uC774 \uC5F4\uB824\uC694")}</div>
      <div class="pt-sub">${es4(cur ? clip(cur.tip || sd.strength.desc, 52) : sd.strength.desc)}</div>
      ${sticker("\uC9C0\uAE08!", "right:12px;top:-12px;transform:rotate(7deg);background:#fef9c3")}`,
      { tilt: "l3", cls: "pt-slim", tap: "me-daeun", tapLabel: "10\uB144 \uB300\uC6B4 \uC790\uC138\uD788", style: "background:var(--pt-wood-bg)" }
    )}
    ${card(`${lab("\uB300\uC6B4")}<div class="pt-tags">${chips}</div>
      <div>${chip("\uC0AC\uC8FC \uADFC\uAC70", "open-why", 'data-why="me-7"')}</div>`, { cls: "pt-slim", tap: "me-daeun", tapLabel: "\uB300\uC6B4 \uD0C0\uC784\uB77C\uC778" })}
    ${card(
      `${lab(`\uC62C\uD574 \uC6B4\uC138 \xB7 ${year.label || ""}`, "var(--pt-earth)")}
      <div class="pt-big">${es4(clip(year.head, 24))}</div>
      <div class="pt-sub">${es4(clip(year.body, 60))}</div>
      <div class="pt-tags"><span class="pt-chip">${es4(year.pillar || "")} ${es4(year.stemGod || "")}</span>
        <span class="pt-chip">\uC774\uB2EC ${es4(((_a = sd.month) == null ? void 0 : _a.pillar) || "")} ${es4(((_b = sd.month) == null ? void 0 : _b.stemGod) || "")}</span></div>`,
      { tilt: "r3", cls: "pt-slim", tap: "me-year", tapLabel: "\uC62C\uD574\xB7\uC774\uB2EC \uC6B4\uC138 \uC790\uC138\uD788", style: "background:var(--pt-earth-bg)" }
    )}
  </section>`;
  }
  function renderMe(app2) {
    if (!app2.me || !app2.sajuDetail || !app2.self || !app2.todayHub) return renderHome2(app2);
    return `<div class="pt-view on" id="pt-v-me">
    <div class="pt-sc" data-sc="me">
      ${mePillarsPage(app2)}${meTenGodPage(app2)}${meElementPage(app2)}${meDaeunPage(app2)}
    </div>
  </div>`;
  }
  function pairEmptyPage(label, page2) {
    return `<section class="pt-pg pt-grain" data-page="${page2}" data-label="${label}">
    ${topRow(label, handSide("\uC0DD\uC77C\uB9CC", 18))}
    ${card(`${lab("\uC544\uC9C1 \uC0AC\uB78C\uC774 \uC5C6\uC5B4\uC694")}
      <div class="pt-big">\uC0DD\uC77C \uD558\uB098\uB85C<br>\uC624\uB298 \uCF00\uBBF8\uAC00 \uC5F4\uB824\uC694</div>
      <div class="pt-sub">\uC774\uB984\uACFC \uC0DD\uC77C\uB9CC \uB123\uC73C\uBA74 \uB450 \uC0AC\uB78C \uC0AC\uC774\uAC00 \uBC14\uB85C \uB098\uC640\uC694. \uC2DC\uAC04\uC740 \uBAB0\uB77C\uB3C4 \uB3FC\uC694.</div>
      ${hand("\uCCAB \uC0AC\uB78C\uC744 \uC62C\uB824\uBCF4\uC138\uC694", 18)}`, { tilt: "l2", cls: "pt-empty", style: "background:var(--pt-earth-bg)" })}
    <div class="pt-btnrow">
      <button type="button" class="pt-btn" data-act="open-add">+ \uC0AC\uB78C \uCD94\uAC00</button>
      <button type="button" class="pt-btn-sub" data-act="go-home">\uD648\uC73C\uB85C</button>
    </div>
  </section>`;
  }
  function pairTodayPage(app2) {
    var _a;
    const v3 = pairView(app2);
    const { pair: pair2, a: a2, b: b2, rel, golden, day, rem, bans } = v3;
    const between = day.between || {};
    const state = day.state || {};
    const quoted = (s2) => {
      const m2 = String(s2 || "").match(/["“]([^"”]{2,26})["”]/);
      if (m2) return `\u201C${m2[1]}\u201D`;
      const first = String(s2 || "").match(/^(.{4,52}?[.!?])(\s|$)/);
      return clip(first ? first[1] : String(s2 || ""), 40);
    };
    const avoidWords = quoted((bans || [])[0]) || "\uC624\uB298\uC740 \uB9D0\uC744 \uACE0\uB974\uB294 \uAC8C \uC88B\uC544\uC694";
    return `<section class="pt-pg pt-grain" data-page="1" data-label="\uC624\uB298 \uCF00\uBBF8">
    ${topRow("\uC624\uB298 \uCF00\uBBF8", dateSide(`${app2.todayDate.getMonth() + 1}.${app2.todayDate.getDate()} \xB7 \uB098 \xD7 ${b2.name}`))}
    ${card(
      `${tape("left:18px;top:-11px;transform:rotate(-5deg)")}
      ${lab("\uC624\uB298 \uCF00\uBBF8 \uC9C0\uC218", "#1d4ed8")}
      <div class="pt-score">${pair2.todayScore}<span>\uC810</span></div>
      <div class="pt-big">${es4(clip(between.head, 34))}</div>
      <div>${hand(golden ? `\uACE8\uB4E0\uD0C0\uC784 ${golden}` : clip(state.tip, 20), 17)}</div>
      <div class="pt-tags">
        <span class="pt-chip">\uB098 \xB7 ${es4(between.bondA || "")}</span>
        <span class="pt-chip">${es4(b2.name)} \xB7 ${es4(between.bondB || "")}</span>
      </div>
      ${sticker("\uC624\uB298!", "right:14px;top:-12px;transform:rotate(7deg);background:#fef9c3")}`,
      { tilt: "l2", tap: "chemi-today", tapLabel: "\uC624\uB298 \uB458 \uC0AC\uC774 \uC790\uC138\uD788", style: "background:var(--pt-water-bg)" }
    )}
    <div class="pt-grid2 pt-quad">
      ${card(
      `${lab(`${b2.name} \uC624\uB298 \uCEE8\uB514\uC158`)}
        <div class="pt-mini-body">${es4(clip(state.line, 46))}</div>
        <div class="pt-sub">${es4(clip(state.tip, 40))}</div>`,
      { tilt: "l2", cls: "pt-third", tap: "chemi-today", style: "background:var(--pt-wood-bg)" }
    )}
      ${card(
      `${lab("\uC624\uB298 \uB458\uC758 \uAE30\uC6B4", "var(--pt-earth)")}
        <div class="pt-mini-body">${es4(clip(between.bonds, 52))}</div>
        <div class="pt-rows">
          ${rowLine("\uBA3C\uC800 \uAC74\uB12C \uB9D0", rem.opener, 34)}
          ${rowLine("\uD53C\uD560 \uB9D0", avoidWords, 46)}
        </div>`,
      { tilt: "r2", cls: "pt-third", tap: "chemi-talk", style: "background:var(--pt-earth-bg)" }
    )}
    </div>
    ${card(
      `${lab("\uC624\uB298 \uCF00\uBBF8 \uD55C \uC904")}
      <div class="pt-big pt-quote">\u201C${es4(clip(((_a = pair2.todayBand) == null ? void 0 : _a.line) || pair2.band.line, 54))}\u201D</div>
      <div class="pt-tags"><span class="pt-chip">${es4(rel)}</span><span class="pt-chip">\uAE30\uBCF8 \uAD81\uD569 ${pair2.score}\uC810</span>
        ${chip("\uCF00\uBBF8\uAD81\uD569 \uBCF4\uAE30", "go-chemi-fit")}</div>`,
      { cls: "pt-slim" }
    )}
  </section>`;
  }
  function pairTodayPlanPage(app2) {
    var _a, _b, _c, _d, _e2;
    const v3 = pairView(app2);
    const { pair: pair2, b: b2, cheats, action2, together, golden, day, rem } = v3;
    const between = day.between || {};
    const topics = paperTopics(app2);
    const idx = (app2.ui.topicIdx || 0) % Math.max(1, topics.length);
    const action1 = (cheats || [])[0] || "";
    return `<section class="pt-pg pt-grain" data-page="2" data-label="\uC624\uB298 \uB9CC\uB0A0 \uB54C">
    ${topRow("\uC624\uB298 \uB9CC\uB0A0 \uB54C", handSide(golden ? `\uACE8\uB4E0\uD0C0\uC784 ${golden}` : "\uC9E7\uAC8C", 18))}
    ${card(
      `${lab("\uC624\uB298 \uB9CC\uB0A0 \uB54C")}
      <div class="pt-rows">
        ${rowLine("\uD589\uB3D9", action1, 52)}
        ${rowLine("\uD558\uB098 \uB354", action2 || together, 52)}
        ${rowLine("\uC790\uB9AC", rem.place || ((_a = day.talk) == null ? void 0 : _a.place) || "", 40)}
        ${rowLine("\uBD84\uC704\uAE30", ((_b = day.talk) == null ? void 0 : _b.mood) || between.head || "", 44)}
      </div>`,
      { cls: "pt-slim", tap: "chemi-action2", tapLabel: "\uD589\uB3D9 \uC790\uC138\uD788", style: "background:var(--pt-water-bg)" }
    )}
    ${card(
      `${lab("\uC624\uB298\uC758 \uB300\uD654 \uC8FC\uC81C")}
      <div class="pt-big pt-quote" id="pt-topic">\u201C${es4(clip(topics[idx] || ((_c = day.talk) == null ? void 0 : _c.topic) || "", 44))}\u201D</div>
      <div class="pt-tags">${chip("\uB2E4\uB978 \uC8FC\uC81C \u21BB", "topic-shuffle")}${hand("\uB04A\uC9C0 \uB9D0\uACE0 \uB05D\uAE4C\uC9C0 \uB4E3\uAE30", 15)}</div>`,
      { cls: "pt-slim", tap: "chemi-topics", tapAt: "l", tapLabel: "\uC8FC\uC81C \uB354 \uBCF4\uAE30" }
    )}
    ${card(
      `${lab("\uC870\uC2EC\uD560 \uC810", "#b91c1c")}
      <div class="pt-mini-body">${es4(clip(between.advice, 58))}</div>
      <div class="pt-tags"><span class="pt-chip">\uD2B9\uC815 \uC0AC\uAC74\uC744 \uC608\uC5B8\uD558\uB294 \uAC8C \uC544\uB2C8\uC5D0\uC694</span></div>`,
      { tilt: "r2", cls: "pt-slim", tap: "chemi-fight", tapAt: "l", tapLabel: "\uC5B4\uB514\uC11C \uBD80\uB52A\uD788\uB098", style: "background:var(--pt-fire-bg)" }
    )}
    ${card(
      `${lab("\uC774\uB807\uAC8C \uB9D0\uD574\uBCF4\uC138\uC694", "var(--pt-earth)")}
      <div class="pt-big pt-quote">\u201C${es4(clip(((_d = rem.praise) == null ? void 0 : _d.say) || "", 52))}\u201D</div>
      <div class="pt-sub">${es4(clip(((_e2 = rem.praise) == null ? void 0 : _e2.point) || "", 52))}</div>
      <div class="pt-sep" aria-hidden="true"></div>
      ${lab("\uC9C0\uAE08 \uBC14\uB85C \uBCF4\uB0BC \uD1A1", "var(--pt-earth)")}
      <div class="pt-say">\u201C${es4(clip(rem.opener || "", 54))}\u201D</div>
      <div class="pt-tags">${chip("\uD1A1 \uADF8\uB300\uB85C \uBCF5\uC0AC", "copy-first", `data-text="${esc(rem.opener || "")}"`)}${hand("\uD55C \uBC88\uC5D0 \uD55C \uB9C8\uB514\uB9CC", 14)}</div>`,
      { tilt: "l3", cls: "pt-slim", style: "background:var(--pt-earth-bg)" }
    )}
  </section>`;
  }
  function pairModePage(app2) {
    const v3 = pairView(app2);
    const { a: a2, b: b2, rel, origin, mode, golden, avoidHour } = v3;
    const stripName = (text, name) => String(text || "").replace(new RegExp(`^${String(name || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*`), "");
    const modeBody = mode === "work" ? [rowLine("\uB098", stripName(origin.work.a, a2.name), 58), rowLine(b2.name, stripName(origin.work.b, b2.name), 58), rowLine("\uBD80\uB52A\uD788\uB294 \uC9C0\uC810", origin.work.diff, 58), rowLine("\uC694\uB839", origin.meet.tip || origin.meet.line, 58)].join("") : [rowLine("\uB098", stripName(origin.life.a, a2.name), 52), rowLine(b2.name, stripName(origin.life.b, b2.name), 52), rowLine("\uC11C\uC6B4\uD55C \uB0A0", origin.life.diff, 56), rowLine("\uD3B8\uD574\uC9C0\uB294 \uBC95", origin.life.comfort, 52), rowLine("\uC694\uB839", origin.meet.tip || origin.meet.line, 52)].join("");
    return `<section class="pt-pg pt-grain" data-page="3" data-label="\uC5B4\uB5BB\uAC8C \uBCFC\uAE4C">
    ${topRow("\uC5B4\uB5BB\uAC8C \uBCFC\uAE4C", handSide(rel, 18))}
    ${card(
      `${lab("\uAD00\uACC4 \uBAA8\uB4DC")}${hand("\uB20C\uB7EC\uC11C \uBC14\uB85C \uBC14\uAFD4\uC694", 15)}
      <div class="pt-tags" role="tablist" aria-label="\uBCF4\uB294 \uBC29\uC2DD">
        ${[["work", "\uC77C\uD560 \uB54C"], ["life", "\uC0AC\uC11D\uC5D0\uC11C"]].map(([k2, l2]) => `<button type="button" class="pt-chip${mode === k2 ? " on" : ""}" data-act="pair-mode" data-key="${k2}" role="tab" aria-selected="${mode === k2}">${l2}</button>`).join("")}
      </div>
      <div class="pt-rows">
        ${rowLine("\uC798 \uB9DE\uB294 \uB54C", golden || "\uC9E7\uAC8C", 24)}
        ${rowLine("\uD53C\uD560 \uB54C", avoidHour || "\uAE38\uAC8C \uBD99\uB294 \uC57D\uC18D", 24)}
      </div>
      <div class="pt-rows">${modeBody}</div>
      <div class="pt-handcenter" style="margin-top:6px">${hand(mode === "work" ? "\uC77C\uD560 \uB550 \uACB0\uB860\uBD80\uD130, \uD55C \uC904\uB85C" : "\uC0AC\uC11D\uC5D0\uC120 \uD55C \uBC15\uC790 \uCC9C\uCC9C\uD788", 15)}</div>`,
      { cls: "", tilt: "l2", tap: "chemi-us", tapLabel: "\uC0AC\uC8FC\uB85C \uBCF8 \uB450 \uC0AC\uB78C", style: "background:var(--pt-wood-bg)" }
    )}
    ${card(
      `${lab("\uB9D0\uD22C\uAC00 \uD1B5\uD558\uB294 \uC790\uB9AC", "var(--pt-earth)")}
      <div class="pt-rows">
        ${rowLine("\uB098", stripName(origin.life.talkA, a2.name), 56)}
        ${rowLine(b2.name, stripName(origin.life.talkB, b2.name), 56)}
      </div>
      <div class="pt-tags"><span class="pt-chip">${es4(clip(origin.life.comfort, 26))}</span></div>`,
      { tilt: "r2", cls: "pt-slim", tap: "chemi-talk", style: "background:var(--pt-earth-bg)" }
    )}
    <div class="pt-btnrow">
      <button type="button" class="pt-btn" data-act="go-chemi-fit">\uCF00\uBBF8\uAD81\uD569 \uC790\uC138\uD788 \uBCF4\uAE30</button>
      <button type="button" class="pt-btn-sub" data-act="go-home">\uC0C1\uB300 \uBC14\uAFB8\uAE30</button>
    </div>
  </section>`;
  }
  function renderTodayChemi(app2) {
    if (!app2.me) return renderHome2(app2);
    const pages = app2.pair ? `${pairTodayPage(app2)}${pairTodayPlanPage(app2)}${pairModePage(app2)}` : pairEmptyPage("\uC624\uB298 \uCF00\uBBF8", 1);
    return `<div class="pt-view on" id="pt-v-todaychemi">
    <div class="pt-sc" data-sc="todaychemi">${pages}</div>
  </div>`;
  }
  function pairScorePage(app2) {
    const v3 = pairView(app2);
    const { pair: pair2, a: a2, b: b2, rel } = v3;
    const tags2 = (pair2.chips || []).slice(0, 3).map((t2) => String(t2).replace(/^#/, "").replace(/^(일간|일지|중심|부족)_/, "").replace(/_/g, " "));
    return `<section class="pt-pg pt-grain" data-page="1" data-label="\uCF00\uBBF8 \uC9C0\uC218">
    ${topRow("\uCF00\uBBF8\uAD81\uD569", dateSide(`\uB098 \xD7 ${b2.name}`))}
    ${card(
      `${tape("left:18px;top:-11px;transform:rotate(-5deg)")}
      ${lab("\uC0AC\uC8FC \uAD81\uD569")}
      <div class="pt-big pt-big-2">${es4(a2.dayStem)}${es4(a2.dayBranch)} \xD7 ${es4(b2.dayStem)}${es4(b2.dayBranch)}</div>
      <div class="pt-sub">\uD0DC\uC5B4\uB09C \uB0A0\uC758 \uC5EC\uB35F \uAE00\uC790\uB85C \uB450 \uC0AC\uB78C \uACB0\uC774 \uC5B4\uB514\uC11C \uD1B5\uD558\uACE0 \uC5B4\uB514\uC11C \uBD80\uB52A\uD788\uB294\uC9C0 \uBD10\uC694. \uC624\uB298 \uAE30\uC6B4\uC740 \u2018\uC624\uB298\uCF00\uBBF8\u2019 \uD0ED\uC5D0 \uB530\uB85C \uB2F4\uC558\uC5B4\uC694.</div>
      <div class="pt-tags">${tags2.map((t2) => `<span class="pt-chip">#${es4(t2)}</span>`).join("")}<span class="pt-chip">${es4(rel)}</span></div>`,
      { tilt: "l2", cls: "pt-slim", tap: "chemi-us", tapLabel: "\uC0AC\uC8FC\uB85C \uBCF8 \uB450 \uC0AC\uB78C", style: "background:var(--pt-wood-bg)" }
    )}
    ${card(
      `${lab("\uCF00\uBBF8 \uC9C0\uC218")}
      <div class="pt-poster-score">${pair2.score}<span style="font-size:13px;font-weight:800">\uC810</span></div>
      <div class="pt-big">${es4(pair2.band.label)}</div>
      <div class="pt-sub">${es4(clip(pair2.band.line, 58))}</div>
      ${pair2.score >= 80 ? stamp("\uCF00\uBBF8 \uC778\uC99D", "right:14px;top:-12px;font-size:12px") : ""}
      <div class="pt-tags"><span class="pt-chip">${es4(pair2.how.badge || pair2.how.label)}</span></div>
      <div class="pt-handcenter" style="margin-top:auto; padding-top:8px">${hand("\uC22B\uC790\uBCF4\uB2E4 \uC5B4\uB514\uC11C \uBD80\uB52A\uD788\uB294\uC9C0\uAC00 \uBA3C\uC800\uC608\uC694", 14)}</div>`,
      { tilt: "r2", cls: "pt-slim pt-fill", tap: "chemi-score", tapAt: "l", tapLabel: "\uC810\uC218 \uAD6C\uC131", style: "background:var(--pt-fluoro)" }
    )}
    ${card(
      `${lab("\uC810\uC218 \uAD6C\uC131")}
      <div class="pt-rows">
        ${rowLine("\uC77C\uAC04", `${a2.dayStem} \xB7 ${b2.dayStem} \u2192 ${pair2.stemLine || pair2.stemRelation}`, 44)}
        ${rowLine("\uC77C\uC9C0", `${a2.dayBranch} \xB7 ${b2.dayBranch} \u2192 ${pair2.branchRelation}`, 40)}
        ${rowLine("\uC624\uD589", pair2.elementLine || "", 44)}
      </div>
      <div class="pt-tags">${chip("\uC0AC\uC8FC \uADFC\uAC70", "open-why", 'data-why="chemi-2"')}</div>`,
      { cls: "pt-slim", tap: "chemi-score", tapLabel: "\uC810\uC218 \uAD6C\uC131 \uC790\uC138\uD788" }
    )}
  </section>`;
  }
  function pairElementPage(app2) {
    var _a, _b, _c;
    const v3 = pairView(app2);
    const { pair: pair2, a: a2, b: b2, point, fitPoint, fightPoint, rem } = v3;
    const maxA = Math.max(1, ...ELS2.map((e2) => {
      var _a2;
      return ((_a2 = a2.elementCount) == null ? void 0 : _a2[e2]) || 0;
    }));
    const maxB = Math.max(1, ...ELS2.map((e2) => {
      var _a2;
      return ((_a2 = b2.elementCount) == null ? void 0 : _a2[e2]) || 0;
    }));
    const maxBoth = Math.max(maxA, maxB, 1);
    const twoBars = ELS2.map((e2) => {
      var _a2, _b2;
      const na = ((_a2 = a2.elementCount) == null ? void 0 : _a2[e2]) || 0;
      const nb = ((_b2 = b2.elementCount) == null ? void 0 : _b2[e2]) || 0;
      return `<div class="pt-barline pt-two"><b>${elLab(e2)}</b><span class="pt-bk">\uB098</span>
      <span class="pt-bar" style="width:${na ? Math.round(6 + na / maxBoth * 50) : 4}px;background:${na ? EL_LINE2[e2] : "#d6d3d1"}"></span>
      <span class="pt-barn">${na}</span><span class="pt-bsep">\xB7</span><span class="pt-bk">${es4(initials(b2.name))}</span>
      <span class="pt-bar" style="width:${nb ? Math.round(6 + nb / maxBoth * 50) : 4}px;background:${nb ? EL_SOFT[e2] : "#d6d3d1"}"></span>
      <span class="pt-barn">${nb}</span></div>`;
    }).join("");
    const fill = (((_a = v3.origin) == null ? void 0 : _a.fill) || [])[0] || "";
    return `<section class="pt-pg pt-grain" data-page="2" data-label="\uC624\uD589\uC758 \uACB0">
    ${topRow("\uC624\uD589\uC758 \uACB0", handSide(((_b = pair2.elementRelation) == null ? void 0 : _b.type) === "\uBE44" ? "\uAC19\uC740 \uACB0" : pair2.elementLine || "", 17))}
    ${card(
      `${lab(`\uB098 vs ${b2.name}`)}
      <div class="pt-bars">${twoBars}</div>
      <div class="pt-sub">${es4(clip(pair2.elementLine || "", 60))}</div>
      ${fill ? `<div>${hand(clip(fill, 30), 15)}</div>` : ""}`,
      { cls: "pt-slim", tap: "chemi-us", tapLabel: "\uC624\uD589 \uAD00\uACC4 \uC790\uC138\uD788" }
    )}
    <div class="pt-grid2 pt-quad">
      ${card(
      `${lab("\uC798 \uB9DE\uB294 \uC810")}<div class="pt-mini-body">${es4(clip(fitPoint || point, 48))}</div>`,
      { tilt: "l2", cls: "pt-third", tap: "chemi-fit", style: "background:var(--pt-wood-bg)" }
    )}
      ${card(
      `${lab("\uBD80\uB52A\uD788\uB294 \uC810", "#b91c1c")}<div class="pt-mini-body">${es4(clip(fightPoint, 48))}</div>
        ${stamp("\uC8FC\uC758", "right:8px;bottom:8px;font-size:10px;border-width:2px")}`,
      { tilt: "r2", cls: "pt-third", tap: "chemi-fight", tapAt: "l", tapLabel: "\uC5B4\uB514\uC11C \uBD80\uB52A\uD788\uB098", style: "background:var(--pt-fire-bg)" }
    )}
    </div>
    ${card(
      `${lab("\uC2E4\uC804 \uCC98\uBC29", "#1d4ed8")}
      <div class="pt-rows">
        ${rowLine("\uC9C0\uB8B0", (rem.mines || [])[0] || "", 52)}
        ${rowLine("\uD558\uB098 \uB354", (rem.mines || [])[1] || "", 52)}
        ${rowLine("\uCCAB \uB9C8\uB514", rem.opener || "", 52)}
        ${rowLine("\uD55C \uBC29", ((_c = rem.praise) == null ? void 0 : _c.say) || "", 52)}
        ${rowLine("\uC790\uB9AC", rem.place || "", 40)}
      </div>
      <div class="pt-tags">${chip("\uCC98\uBC29 \uC790\uC138\uD788", "open-prescription")}</div>`,
      { cls: "pt-slim pt-grow", tap: "chemi-action2", tapLabel: "\uC2E4\uC804 \uCC98\uBC29 \uB354 \uBCF4\uAE30", style: "background:var(--pt-water-bg)" }
    )}
  </section>`;
  }
  function pairSavePage(app2) {
    var _a, _b, _c, _d;
    const v3 = pairView(app2);
    const { pair: pair2, a: a2, b: b2, rel, voice } = v3;
    const tags2 = (pair2.chips || []).slice(0, 3).map((t2) => String(t2).replace(/^#/, "").replace(/^(일간|일지|중심|부족)_/, "").replace(/_/g, " "));
    return `<section class="pt-pg pt-grain" data-page="3" data-label="\uC800\uC7A5 \xB7 \uCD08\uB300">
    ${topRow("\uC800\uC7A5 \xB7 \uCD08\uB300", handSide("\uD55C \uC7A5\uC73C\uB85C", 19))}
    ${card(
      `${tape("left:50%;top:-11px;transform:translateX(-50%) rotate(-3deg)")}
      ${lab("SAJU-CHEMI")}
      <div class="pt-big pt-big-2">\uB098 \xD7 ${es4(b2.name)}</div>
      <div class="pt-poster-score">${pair2.score}\uC810</div>
      <div class="pt-big">${es4(clip(pair2.band.label, 20))}</div>
      <div class="pt-tags">${tags2.map((t2) => `<span class="pt-chip">#${es4(t2)}</span>`).join("")}<span class="pt-chip">${es4(rel)}</span></div>
      ${pair2.score >= 80 ? stamp("\uCF00\uBBF8 \uC778\uC99D", "right:14px;top:-12px;font-size:12px") : ""}
      ${sticker("\u2605", "left:10px;top:-13px;transform:rotate(-8deg);background:#fef9c3")}`,
      { tilt: "l2", cls: "pt-poster pt-grow", style: "background:var(--pt-wood-bg)" }
    )}
    ${shareCta("chemi")}
    ${card(
      `${lab("\uC0C1\uB300 \uC815\uBCF4")}
      <div class="pt-mini-body">${es4(b2.name)} \xB7 ${es4(birthText2((_a = b2.raw) == null ? void 0 : _a.birth) || "")} \xB7 ${es4(((_b = b2.raw) == null ? void 0 : _b.time) || "\uC2DC\uAC04 \uBAA8\uB984")}<br>${((_c = b2.raw) == null ? void 0 : _c.gender) === "M" ? "\uB0A8\uC131" : "\uC5EC\uC131"} \xB7 ${es4(rel)} \xB7 ${((_d = b2.raw) == null ? void 0 : _d.cal) === "lunar" ? "\uC74C\uB825" : "\uC591\uB825"}</div>`,
      { cls: "pt-slim" }
    )}
    <div class="pt-btnrow">
      <button type="button" class="pt-btn" data-act="dl-chemi">\uC804\uCCB4 \uC774\uBBF8\uC9C0 \uC800\uC7A5</button>
      <button type="button" class="pt-btn-sub" data-act="open-edit-person" data-id="${esc(b2.id)}">\uC0C1\uB300 \uC815\uBCF4 \uC218\uC815</button>
    </div>
    <div class="pt-handcenter">${hand(voiceLabelFor(rel, pair2.score) || "\uC800\uC7A5\uC774 \uC548 \uB418\uBA74 \uAE38\uAC8C \uB20C\uB7EC \uC800\uC7A5", 15)}</div>
  </section>`;
  }
  function renderChemi(app2) {
    if (!app2.me) return renderHome2(app2);
    const pages = app2.pair ? `${pairScorePage(app2)}${pairElementPage(app2)}${pairSavePage(app2)}` : pairEmptyPage("\uCF00\uBBF8\uAD81\uD569", 1);
    return `<div class="pt-view on" id="pt-v-chemi">
    <div class="pt-sc" data-sc="chemi">${pages}</div>
  </div>`;
  }
  function paperTopics(app2) {
    var _a;
    if (!app2.pair) return [];
    const out = [];
    const day = (_a = app2.pair.today) == null ? void 0 : _a.topic;
    if (day) out.push(day);
    ["usual", "closer", "fight"].forEach((k2) => {
      try {
        const t2 = talkOf(app2.pair, k2);
        if (t2 && t2.point) out.push(t2.point);
      } catch (e2) {
      }
    });
    return [...new Set(out.filter(Boolean))];
  }
  var ARC_SETS = {
    today: [
      { label: "\uC624\uB298", bg: "#dbeafe" },
      { label: "\uC77C<br>\uB3C8", bg: "#fef3c7" },
      { label: "\uC0AC\uB78C<br>\uCEE8\uB514\uC158", bg: "#dcfce7" },
      { label: "10\uC77C<br>\uB2EC\uB825", bg: "#e0e7ff" }
    ],
    me: [
      { label: "\uC5EC\uB35F<br>\uAE00\uC790", bg: "#dcfce7" },
      { label: "\uC2ED\uC131<br>\uC2E0\uC0B4", bg: "#fef3c7" },
      { label: "\uC624\uD589<br>\uC131\uD5A5", bg: "#fee2e2" },
      { label: "\uB300\uC6B4<br>\uC62C\uD574", bg: "#e0e7ff" }
    ],
    todaychemi: [
      { label: "\uC624\uB298<br>\uCF00\uBBF8", bg: "#dbeafe" },
      { label: "\uB9CC\uB0A0 \uB54C", bg: "#fef3c7" },
      { label: "\uC5B4\uB5BB\uAC8C<br>\uBCFC\uAE4C", bg: "#fee2e2" }
    ],
    chemi: [
      { label: "\uCF00\uBBF8<br>\uC9C0\uC218", bg: "#dcfce7" },
      { label: "\uC624\uD589\uC758<br>\uACB0", bg: "#fee2e2" },
      { label: "\uC800\uC7A5<br>\uCD08\uB300", bg: "#e0e7ff" }
    ]
  };
  var ARC_CY = 202;
  var ARC_R = 140;
  var ARC_STEP = 37;
  var TILE = 62;
  var TABS = [
    ["home", "\u{1F3E0}", "\uD648"],
    ["today", "\u2600\uFE0F", "\uC624\uB298"],
    ["me", "\u{1F4DC}", "\uB0B4\uC0AC\uC8FC"],
    ["todaychemi", "\u{1F498}", "\uC624\uB298\uCF00\uBBF8"],
    ["chemi", "\u{1F49E}", "\uCF00\uBBF8\uAD81\uD569"]
  ];
  var PAIR_TABS = ["todaychemi", "chemi"];
  function renderApp(app2) {
    const tab = app2.tab === "today" || app2.tab === "me" || app2.tab === "todaychemi" || app2.tab === "chemi" ? app2.tab : "home";
    const body = app2.invite ? "" : tab === "today" ? renderToday(app2) : tab === "me" ? renderMe(app2) : tab === "todaychemi" ? renderTodayChemi(app2) : tab === "chemi" ? renderChemi(app2) : renderHome2(app2);
    const tabs = TABS.map(([key, icon, label]) => `<button type="button" data-act="tab" data-tab="${key}" class="${tab === key ? "on" : ""}" aria-current="${tab === key ? "page" : "false"}"><span class="ti" aria-hidden="true">${icon}</span><span class="tn">${label}</span></button>`).join("");
    const arcOn = PAIR_TABS.includes(tab) ? Boolean(app2.pair) : tab !== "home";
    return `<div class="pt-phone">
    ${body}
    <div class="pt-arcbar${arcOn ? " on" : ""}" id="pt-arcbar" data-arc="${tab}">
      <div id="pt-minis"></div>
      <div class="pt-remain-wrap"><span class="pt-remain" id="pt-remain">1 / 3</span></div>
    </div>
    <div class="pt-tabbar" id="pt-tabbar" role="tablist" aria-label="\uD654\uBA74 \uACE0\uB974\uAE30">${tabs}</div>
  </div>`;
  }
  var rafId = 0;
  function pageHeight(sc) {
    return sc ? sc.clientHeight || 1 : 1;
  }
  function mountPaper(app2) {
    var _a;
    const sc = document.querySelector(".pt-sc.on") || document.querySelector(".pt-sc");
    const arc = document.getElementById("pt-arcbar");
    const minisEl = document.getElementById("pt-minis");
    if (!sc || !arc || !minisEl || !arc.classList.contains("on")) return;
    const view = ARC_SETS[arc.dataset.arc] ? arc.dataset.arc : "me";
    const set = ARC_SETS[view];
    const lastPos = Math.max(0, set.length - 1);
    minisEl.innerHTML = set.map((it2, i2) => `<button type="button" class="pt-arcmini" data-arc-page="${i2}" style="background:${it2.bg}">${it2.label}</button>`).join("");
    const minis = Array.from(minisEl.children);
    const renderArc = () => {
      var _a2;
      const phone = document.querySelector(".pt-phone");
      const phoneW = phone ? phone.clientWidth : 390;
      const cx = phoneW * 0.5;
      const pos = Math.min(lastPos, Math.max(0, sc.scrollTop / pageHeight(sc)));
      minis.forEach((tile, i2) => {
        const offset = i2 - pos;
        const angle = (-90 + offset * ARC_STEP) * Math.PI / 180;
        const x2 = cx + ARC_R * Math.cos(angle) - TILE / 2;
        const y2 = ARC_CY + ARC_R * Math.sin(angle) - TILE / 2;
        const dist = Math.abs(offset);
        const scale = Math.max(0.58, 1.24 - dist * 0.26);
        tile.style.left = `${x2}px`;
        tile.style.top = `${y2}px`;
        tile.style.transform = `rotate(${offset * 17}deg) scale(${scale})`;
        tile.style.opacity = dist > 2.3 ? "0" : String(1 - dist * 0.24);
        tile.style.zIndex = String(10 - Math.round(dist * 2));
        tile.style.boxShadow = dist < 0.5 ? "0 0 0 3px #292524, 3px 5px 0 rgba(41,37,36,.2)" : "2px 4px 0 rgba(41,37,36,.18)";
        tile.style.filter = i2 < Math.round(pos) ? "saturate(.45)" : "none";
      });
      const idx = Math.min(lastPos, Math.max(0, Math.round(pos)));
      const left = lastPos - idx;
      const remain = document.getElementById("pt-remain");
      if (remain) {
        const label = String(((_a2 = set[idx]) == null ? void 0 : _a2.label) || "").replace(/<br>/g, " ");
        remain.textContent = `${idx + 1} / ${set.length} \xB7 ${label}${left > 0 ? ` \xB7 ${left}\uC7A5 \uB0A8\uC74C` : " \xB7 \uB9C8\uC9C0\uB9C9 \uC7A5"}`;
      }
      if (!app2.ui.paperPage) app2.ui.paperPage = {};
      app2.ui.paperPage[view] = idx;
    };
    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(renderArc);
    };
    sc.addEventListener("scroll", onScroll, { passive: true });
    minis.forEach((tile, i2) => {
      tile.addEventListener("click", () => {
        sc.scrollTo({ top: i2 * pageHeight(sc), behavior: "smooth" });
      });
    });
    const saved = Math.min(lastPos, ((_a = app2.ui.paperPage) == null ? void 0 : _a[view]) || 0);
    if (saved) sc.scrollTop = saved * pageHeight(sc);
    renderArc();
    window.addEventListener("resize", renderArc);
  }
  function scrollPaperTo(page2) {
    const sc = document.querySelector(".pt-sc.on") || document.querySelector(".pt-sc");
    if (!sc) return;
    sc.scrollTop = Math.max(0, page2) * pageHeight(sc);
  }

  // src/ui/paperDetail.js
  var es5 = (t2) => esc(safe(t2));
  var elLab2 = (e2) => ELEMENT_LABEL[e2] || e2 || "";
  var EL_LINE3 = { \uBAA9: "#65a30d", \uD654: "#ef4444", \uD1A0: "#d97706", \uAE08: "#a8a29e", \uC218: "#38bdf8" };
  var block = (label, inner, style = "") => `<div class="pd-b"${style ? ` style="${style}"` : ""}>` + (label ? `<div class="pd-k">${es5(label)}</div>` : "") + inner + "</div>";
  var v2 = (t2, cls = "") => `<div class="pd-v${cls ? ` ${cls}` : ""}">${es5(t2)}</div>`;
  var p2 = (t2, dim = false) => t2 ? `<p class="pd-p${dim ? " dim" : ""}">${es5(t2)}</p>` : "";
  var q2 = (t2) => t2 ? `<p class="pd-q">\u201C${es5(t2)}\u201D</p>` : "";
  var rows = (items) => {
    const list2 = (items || []).filter((x2) => x2 && x2[0] && x2[1]);
    if (!list2.length) return "";
    return `<div class="pd-rows">${list2.map(([k2, val]) => `<div class="pd-row"><span class="pd-rk">${es5(k2)}</span><span class="pd-rv">${es5(val)}</span></div>`).join("")}</div>`;
  };
  var list = (items) => {
    const l2 = (items || []).filter(Boolean);
    return l2.length ? `<ul class="pd-list">${l2.map((t2) => `<li>${es5(t2)}</li>`).join("")}</ul>` : "";
  };
  var tags = (items) => {
    const l2 = (items || []).filter(Boolean);
    return l2.length ? `<div class="pd-tags">${l2.map((t2) => `<span class="pt-chip">${es5(t2)}</span>`).join("")}</div>` : "";
  };
  var hand2 = (t2) => t2 ? `<span class="pd-hand">${es5(t2)}</span>` : "";
  var action = (label, act, attrs = "") => `<button type="button" class="btn ghost" data-act="${act}" ${attrs}>${es5(label)}</button>`;
  var acts = (btns) => `<div class="pd-actions">${btns.filter(Boolean).join("")}</div>`;
  var close = '<button type="button" class="btn ghost mt8" data-act="close-sheet">\uB2EB\uAE30</button>';
  var bars = (items) => {
    const max = Math.max(1, ...items.map((x2) => x2.n));
    return `<div class="pd-bars">${items.map((x2) => `<div class="pd-bar"><b>${es5(x2.k)}</b><i style="width:${x2.n ? Math.round(8 + x2.n / max * 68) : 4}px;background:${x2.n ? x2.color || "#a8a29e" : "#d6d3d1"}"></i><span>${x2.n}${x2.note ? ` \xB7 ${es5(x2.note)}` : ""}</span></div>`).join("")}</div>`;
  };
  var decMark5 = (code) => ({ O: "\u25CB", X: "\xD7", "\u25B3": "\u25B3" })[code] || code || "";
  var item = (h2, ch, k2) => {
    var _a, _b;
    return ((_b = (_a = ((h2 == null ? void 0 : h2.chapters) || []).find((c2) => c2.key === ch)) == null ? void 0 : _a.items) == null ? void 0 : _b.find((i2) => i2.key === k2)) || {};
  };
  function todayEnergy(app2) {
    const h2 = app2.todayHub;
    const f2 = app2.todayFortune || {};
    const sd = app2.sajuDetail;
    const t2 = app2.today;
    const dec = h2.summary.decision || {};
    const day = (sd.pillars || []).find((x2) => x2.isDay) || {};
    return `<h2>\uC624\uB298\uC758 \uAE30\uC6B4</h2>
    <p class="sub">${es5(h2.dateLabel)} \xB7 ${es5(h2.iljinLabel)} \xB7 ${es5(h2.elementLabel || `${elLab2(t2 == null ? void 0 : t2.stemElement)} \uAE30\uC6B4`)}</p>
    ${hand2(`${h2.tierWord} \xB7 ${h2.score}\uC810 \xB7 ${decMark5(dec.code)} ${dec.label || ""}`)}
    ${block("\uC624\uB298 \uD55C \uC904", v2(h2.summary.headline || h2.summary.line) + p2(h2.summary.line) + p2(f2.elementLine, true))}
    ${block("\uC624\uB298\uC758 \uAE30\uC6B4\uC774 \uD558\uB294 \uC77C", v2(`${elLab2(t2 == null ? void 0 : t2.stemElement)} \xB7 ${(t2 == null ? void 0 : t2.stem) || ""}${(t2 == null ? void 0 : t2.branch) || ""}\uC77C`) + p2(f2.elementImage) + p2(`\uC704 \uAE00\uC790 ${t2 == null ? void 0 : t2.stem}(${elLab2(t2 == null ? void 0 : t2.stemElement)})\uB294 \uADF8\uB0A0\uC758 \uAC89, \uC544\uB798 \uAE00\uC790 ${t2 == null ? void 0 : t2.branch}(${elLab2(t2 == null ? void 0 : t2.branchElement)})\uB294 \uC18D\uC774\uC5D0\uC694. \uC624\uB298\uC740 \uC774 \uB450 \uAE00\uC790\uAC00 \uB0B4 \uD310(${day.stem || ""}${day.branch || ""})\uACFC \uC5B4\uB5BB\uAC8C \uB9CC\uB098\uB294\uC9C0\uB85C \uBD24\uC5B4\uC694.`))}
    ${block("\uC774\uBC88 \uC8FC\uC5D0\uC11C \uC624\uB298", p2(item(h2, "day", "week").body))}
    ${block("\uC624\uB298 \uACB0\uC815", v2(`${decMark5(dec.code)} ${dec.label}`) + p2(dec.why))}
    ${block("\uC810\uC218 \uC77D\uB294 \uBC95", p2(CALM.score))}
    ${block("\uACC4\uC0B0\uC5D0 \uC4F4 \uAC12", rows([
      ["\uC624\uB298 \uC77C\uC9C4", `${(t2 == null ? void 0 : t2.stem) || ""}${(t2 == null ? void 0 : t2.branch) || ""}\uC77C \xB7 ${elLab2(t2 == null ? void 0 : t2.stemElement)}/${elLab2(t2 == null ? void 0 : t2.branchElement)}`],
      ["\uB0B4 \uC77C\uAC04", `${sd.stem}(${sd.stemHanja}) \xB7 ${elLab2(sd.dayElement)}`],
      ["\uB0B4 \uC77C\uC8FC", `${day.stem || ""}${day.branch || ""}\uC77C`],
      ["\uC77C\uAC04 \uAD00\uACC4", f2.relationLabel || ""],
      ["\uC9C0\uC9C0 \uAD00\uACC4", `${f2.branchRel || ""} ${f2.branchLine || ""}`.trim()]
    ]))}
    ${acts([action("\uC0AC\uC8FC \uADFC\uAC70", "open-why", 'data-why="today-1"'), action("\uC2DC\uAC04\uB300\uBCC4 \uC6B4\uC138", "open-flow-sheet")])}
    ${close}`;
  }
  function todayAreas(app2) {
    const f2 = app2.todayFortune || {};
    const h2 = app2.todayHub;
    const pts = f2.points || [];
    return `<h2>\uBD84\uC57C\uBCC4 \uC6B4\uC138</h2>
    <p class="sub">${es5(h2.dateLabel)} \xB7 ${es5(f2.tierLabel || h2.tierWord)} \xB7 ${h2.score}\uC810</p>
    ${hand2(f2.tip || "\uD55C \uC904\uC529 \uC77D\uC73C\uBA74 \uC624\uB298 \uC4F8 \uAC8C \uBCF4\uC5EC\uC694")}
    ${pts.map((x2) => block(x2.k, p2(x2.v))).join("")}
    ${f2.branchLine ? block("\uC544\uB798 \uAE00\uC790\uAC00 \uB9D0\uD558\uB294 \uAC83", p2(f2.branchLine)) : ""}
    ${block("\uC624\uB298 \uCE74\uB4DC \uD55C \uC7A5\uC5D0 \uB2F4\uAE34 \uB9D0", p2(h2.amulet), "background:#fef3c7")}
    ${acts([action("\uC0AC\uC8FC \uADFC\uAC70", "open-why", 'data-why="today-2"'), action("\uC624\uB298 \uCC59\uAE38 \uAC83", "detail", 'data-key="today-caution"')])}
    ${close}`;
  }
  function todayCaution(app2) {
    var _a, _b, _c;
    const h2 = app2.todayHub;
    const f2 = app2.todayFortune || {};
    const checks = item(h2, "night", "checks").checks || [];
    const dec = h2.summary.decision || {};
    const sw = (_a = app2.self) == null ? void 0 : _a.balance;
    const level = dec.code === "X" ? "bad" : "caution";
    return `<h2>\uC624\uB298 \uC870\uC2EC\uD560 \uAC83</h2>
    <p class="sub">${es5(h2.dateLabel)} \xB7 ${es5(dec.label)} \uCABD\uC73C\uB85C \uAE30\uC6B4 \uB0A0</p>
    ${hand2("\uC774 \uD558\uB098\uB9CC \uD53C\uD558\uBA74 \uD558\uB8E8\uAC00 \uD3B8\uD574\uC838\uC694")}
    ${block("\uD53C\uD560 \uC2E4\uC218", v2(h2.summary.mistake) + p2(`\uC624\uB298\uC740 '${dec.label || ""}' \uCABD\uC774\uB77C, \uD3C9\uC18C\uBCF4\uB2E4 \uB9D0\uACFC \uD310\uB2E8\uC774 \uC55E\uC11C\uAE30 \uC26C\uC6CC\uC694.`), "background:#fee2e2")}
    ${block("\uBAB8\uC774 \uBA3C\uC800 \uBCF4\uB0B4\uB294 \uC2E0\uD638", v2((sw == null ? void 0 : sw.label) || "") + p2((sw == null ? void 0 : sw.tip) || h2.summary.line))}
    ${block("\uC624\uB298 \uB35C\uC5B4\uB0BC \uAC83", list([(_b = f2.lucky) == null ? void 0 : _b.avoid, ...((_c = app2.dailyWellbeing) == null ? void 0 : _c.avoid) || []]))}
    ${block("\uADF8\uB798\uB3C4 \uAE09\uD558\uBA74 \uC774\uB807\uAC8C", list(DAY_CHECK[level]))}
    ${checks.length ? block("\uC624\uB298 \uCC59\uAE38 \uAC83", checks.map((c2) => {
      var _a2;
      return `<button class="chk${((_a2 = app2.checks) == null ? void 0 : _a2[c2.id]) ? " on" : ""}" data-act="check-item" data-check="${c2.id}"><span class="box" aria-hidden="true"></span><span class="tx">${es5(c2.text)}</span></button>`;
    }).join("")) : ""}
    ${block("\uBC94\uC704\uB97C \uC881\uD600 \uB450\uBA74", p2(CALM.calendar, true))}
    ${acts([action("\uC0AC\uC8FC \uADFC\uAC70", "open-why", 'data-why="today-2"'), action("\uC624\uB298\uC758 \uAE30\uC6B4", "detail", 'data-key="today-energy"')])}
    ${close}`;
  }
  function todayLucky(app2) {
    const h2 = app2.todayHub;
    const f2 = app2.todayFortune || {};
    const l2 = f2.lucky || {};
    const bite = item(h2, "night", "bite");
    return `<h2>\uD589\uC6B4 3\uC885</h2>
    <p class="sub">\uC624\uB298 \uC190\uC5D0 \uC950\uBA74 \uC88B\uC740 \uC0C9\xB7\uBC29\uD5A5\xB7\uC790\uB9AC\xB7\uC2DC\uAC04</p>
    ${hand2("\uD06C\uAC8C \uBC14\uAFB8\uC9C0 \uC54A\uC544\uB3C4, \uD558\uB098\uB9CC \uBC14\uAFD4\uBCF4\uC138\uC694")}
    ${block("\uC0C9", v2(l2.color || "\u2013") + `<div class="pd-tags"><span class="pt-chip" style="background:${l2.colorHex || "#fffefa"}">\uC624\uB298\uC758 \uC0C9</span></div>` + p2("\uAC00\uBC29\xB7\uC9C0\uAC11\xB7\uC785\uB294 \uC637 \uD55C \uC870\uAC01\uC774\uBA74 \uCDA9\uBD84\uD574\uC694."))}
    ${block("\uBC29\uD5A5", v2(l2.direction || "\u2013") + p2("\uC549\uB294 \uC790\uB9AC\uB098 \uAC77\uB294 \uCF54\uC2A4\uB97C \uADF8\uCABD\uC73C\uB85C \uC7A1\uC544\uBCF4\uC138\uC694."))}
    ${block("\uC790\uB9AC", v2(l2.place || "\u2013") + p2("\uCEE4\uD53C \uD55C \uC794\uC744 \uB4E4\uACE0 \uC549\uC744 \uACF3\uC744 \uC774 \uC790\uB9AC\uB85C \uC815\uD574\uB450\uBA74 \uC88B\uC544\uC694."))}
    ${block("\uC2DC\uAC04", v2(h2.golden || "\u2013") + p2(item(h2, "day", "golden").body))}
    ${bite.body ? block("\uAE30\uBD84 \uD480\uB9AC\uB294 \uD55C \uC785", p2(bite.body) + tags((bite.chips || []).map((c2) => `${c2.k} ${c2.v}`))) : ""}
    ${acts([action("\uC624\uB298\uC758 \uAE30\uC6B4", "detail", 'data-key="today-energy"'), action("\uC0AC\uC8FC \uADFC\uAC70", "open-why", 'data-why="today-3"')])}
    ${close}`;
  }
  function todayQuote(app2) {
    const h2 = app2.todayHub;
    const checks = item(h2, "night", "checks").checks || [];
    return `<h2>\uC624\uB298\uC758 \uD55C\uB9C8\uB514</h2>
    <p class="sub">${es5(h2.dateLabel)} \xB7 \uD558\uB8E8 \uD55C \uBC88 \uB5A0\uC62C\uB9AC\uBA74 \uB418\uB294 \uD55C \uC904</p>
    ${block("\uC624\uB298\uC758 \uBD80\uC801", v2(h2.amulet, "lg") + p2("\uC544\uCE68\uC5D0 \uD55C \uBC88, \uC7A0\uB4E4\uAE30 \uC804\uC5D0 \uD55C \uBC88 \uB5A0\uC62C\uB824 \uBCF4\uC138\uC694."), "background:#fef3c7")}
    ${block("\uADF8\uB798\uC11C \uC624\uB298", p2(h2.summary.headline || h2.summary.line))}
    ${block("\uBE44\uC6B8 \uAC83 \uD558\uB098", p2(item(h2, "night", "empty").body))}
    ${block("\uC740\uADFC\uD788 \uB4E4\uC5B4\uC624\uB294 \uAE30\uD68C", p2(item(h2, "night", "chance").body))}
    ${block("\uC7A0\uB4E4\uAE30 \uC804\uC5D0 \uD138\uACE0 \uAC08 \uC0DD\uAC01", p2(item(h2, "night", "night").body))}
    ${checks.length ? block("\uC624\uB298 \uD558\uB098\uB9CC \uCC59\uAE34\uB2E4\uBA74", list(checks.map((c2) => c2.text))) : ""}
    ${acts([action("\uC624\uB298 \uCE74\uB4DC \uC800\uC7A5", "open-today-share"), action("\uCC98\uBC29 \uC804\uCCB4 \uBCF4\uAE30", "open-prescription")])}
    ${close}`;
  }
  function todayPeople(app2) {
    const h2 = app2.todayHub;
    const talk = item(h2, "people", "talk");
    const match = item(h2, "people", "people-match");
    const attract = item(h2, "people", "attract").rows || [];
    const handle = item(h2, "people", "handle");
    const words = item(h2, "people", "words");
    const gap = item(h2, "people", "gap");
    const links = (match.links || []).map((l2) => `<button class="chk" data-act="open-person" data-id="${esc(l2.id)}"><span class="box" aria-hidden="true"></span><span class="tx">${es5(l2.name)} \xB7 ${l2.score}\uC810 \xB7 ${es5(l2.line)}</span></button>`).join("");
    return `<h2>\uC0AC\uB78C \uB9CC\uB0A0 \uB54C</h2>
    <p class="sub">${es5(h2.dateLabel)} \xB7 \uC624\uB298 \uD1A1\uACFC \uB9CC\uB0A8\uC5D0 \uC4F0\uB294 \uB9D0</p>
    ${hand2("\uC624\uB298\uC740 \uC774 \uB9D0\uD22C\uAC00 \uC798 \uBA39\uD600\uC694")}
    ${block("\uC624\uB298 \uC798 \uBA39\uD788\uB294 \uB9D0\uD22C", p2(talk.body))}
    ${block("\uC798 \uBD99\uB294 \uC0AC\uB78C \xB7 \uD53C\uD560 \uC0AC\uB78C", p2(match.body) + links + (match.empty ? p2(match.empty, true) : ""))}
    ${attract.length ? block("\uC0AC\uB78C\uC774 \uB04C\uB9AC\uB294 \uC790\uB9AC", rows(attract.map((r2) => [r2.k, r2.v]))) : ""}
    ${block("\uB204\uAC00 \uAC74\uB4DC\uB824\uB3C4 \uB118\uAE30\uB294 \uBC95", p2(handle.body))}
    ${block("\uC785 \uBC16\uC5D0 \uB0B4\uC9C0 \uB9D0 \uB9D0", p2(words.body), "background:#fee2e2")}
    ${gap.body ? block("\uAC89\uACFC \uC18D\uC774 \uB2E4\uB978 \uC774\uC720", p2(gap.body), "background:#dbeafe") : ""}
    ${acts([action("\uC624\uB298\uC758 \uAE30\uC6B4", "detail", 'data-key="today-energy"'), action("\uCF00\uBBF8 \uBCF4\uAE30", "go-chemi")])}
    ${close}`;
  }
  function todayBody(app2) {
    var _a, _b;
    const w2 = app2.dailyWellbeing;
    const h2 = app2.todayHub;
    if (!w2) {
      return `<h2>\uC624\uB298 \uCEE8\uB514\uC158</h2>
      <p class="sub">${es5(h2.dateLabel)} \xB7 \uCCB4\uC9C8 \uC548\uB0B4</p>
      ${block("\uC9C0\uAE08\uB3C4 \uBCFC \uC218 \uC788\uB294 \uAC83", v2(h2.summary.line) + p2("\uCD9C\uC0DD\uC2DC\uAC04\uC744 \uB123\uC73C\uBA74 \uC624\uB298 \uCEE8\uB514\uC158 \uD328\uD134\uAE4C\uC9C0 \uB9DE\uCDB0 \uB4DC\uB824\uC694."))}
      ${acts([action("\uCD9C\uC0DD\uC2DC\uAC04 \uB123\uAE30", "edit-me-time"), action("\uC624\uB298\uC758 \uAE30\uC6B4", "detail", 'data-key="today-energy"')])}
      ${close}`;
    }
    const cond = ((_a = w2.today) == null ? void 0 : _a.condition) || {};
    const meals = w2.meals || [];
    const eat = w2.eat || [];
    return `<h2>\uC624\uB298 \uCEE8\uB514\uC158</h2>
    <p class="sub">${es5(w2.label)} \uCCB4\uC9C8 \xB7 ${es5(cond.label || "\uC624\uB298 \uCEE8\uB514\uC158")}</p>
    ${hand2("\uC624\uB298\uC740 \uBAB8\uC774 \uBA3C\uC800\uC608\uC694 \u2014 \uD558\uB098\uB9CC \uCC59\uACA8\uB3C4 \uB2EC\uB77C\uC694")}
    ${block("\uC624\uB298 \uC0C1\uD0DC", v2(cond.line || ((_b = w2.today) == null ? void 0 : _b.line) || "") + p2(w2.body))}
    ${meals.length ? block("\uC624\uB298 \uB07C\uB2C8", meals.map((m2) => `<div class="pd-row"><span class="pd-rk">${es5(m2.when)}</span><span class="pd-rv">${es5(m2.menu || m2.base)}${m2.extra && !String(m2.menu || "").includes(m2.extra) ? ` \u2014 ${es5(m2.extra)}` : ""}</span></div>`).join("")) : ""}
    ${block("\uC624\uB298 \uC785\uC5D0", list(eat.map((x2) => `${x2.name || x2}${x2.why ? ` \u2014 ${x2.why}` : ""}`)))}
    ${block("\uC7A0", p2(w2.sleep))}
    ${block("\uC6C0\uC9C1\uC784", p2(w2.workout || (w2.activity || [])[0] || ""))}
    ${block("\uB35C\uC5B4\uB0BC \uAC83", list(w2.avoid || []), "background:#fee2e2")}
    ${block("\uC624\uB298 \uCC59\uAE38 \uC0C9\xB7\uBC29\uC704\xB7\uC790\uB9AC", p2(h2.golden || "") + p2(item(h2, "night", "bite").body, true))}
    ${acts([action("\uC0AC\uC8FC \uADFC\uAC70", "open-why", 'data-why="today-4"'), action("\uD589\uC6B4 3\uC885", "detail", 'data-key="today-lucky"')])}
    ${close}`;
  }
  function todayWork(app2) {
    const h2 = app2.todayHub;
    const it2 = (k2) => item(h2, "work", k2);
    const cards = ["worktime", "money", "focus", "distract"].map((k2) => it2(k2)).filter((x2) => x2.body);
    return `<h2>\uC77C\uD558\uACE0 \uB3C8 \uC4F8 \uB54C</h2>
    <p class="sub">${es5(h2.dateLabel)} \xB7 \uC624\uB298 \uAC78\uB9AC\uB294 \uAC83\uB4E4</p>
    ${hand2("\uC77C \uD558\uB098\uB9CC \uACE8\uB77C \uB05D\uAE4C\uC9C0")}
    ${cards.map((x2) => block(x2.title, p2(x2.body))).join("")}
    ${block("\uC624\uB298 \uBC14\uB85C \uD560 \uAC83", v2(h2.summary.move, "lg"), "background:#dcfce7")}
    ${acts([action("\uC0AC\uC8FC \uADFC\uAC70", "open-why", 'data-why="today-1"'), action("\uC624\uB298\uC758 \uAE30\uC6B4", "detail", 'data-key="today-energy"')])}
    ${close}`;
  }
  function meIlju(app2) {
    var _a, _b, _c, _d;
    const sd = app2.sajuDetail;
    const r2 = app2.self;
    const day = (sd.pillars || []).find((x2) => x2.isDay) || {};
    const panel = ((_a = sd.panels) == null ? void 0 : _a.day) || {};
    const story = (((_b = sd.story) == null ? void 0 : _b.pillars) || []).find((x2) => x2.key === "day") || {};
    const sinsal = (_d = (_c = sd.sinsalStory) == null ? void 0 : _c.groups) == null ? void 0 : _d.find((g2) => g2.key === "day");
    const sal = sinsal ? [...sinsal.core || [], ...sinsal.secondary || []] : [];
    const hidden = (panel.hidden || []).map((x2) => `${x2.tag || "\uC18D\uB9C8\uC74C"} \u2014 ${x2.god || ""}(${elLab2(x2.element)})`);
    return `<h2>\uB0B4 \uC77C\uC8FC</h2>
    <p class="sub">${es5(day.stem)}${es5(day.branch)}\uC77C\uC8FC \xB7 ${es5(sd.dayPoint)} \xB7 ${es5(r2.character.nickname)}</p>
    ${hand2(`\uB098\uB97C \uB73B\uD558\uB294 \uC790\uB9AC \xB7 ${day.stemHanja || ""}${day.branchHanja || ""}`)}
    ${block("\uD55C \uC904\uB85C", v2(sd.dayPoint, "lg") + p2(r2.character.tag) + p2(r2.innate))}
    ${story.headline ? block(`${story.label || "\uC77C\uC8FC"} \xB7 ${story.field || ""}`, v2(story.headline) + p2(story.body) + p2(story.clause, true)) : ""}
    ${panel.lead ? block(`${panel.label || "\uC77C\uC8FC"}\uB97C \uC77D\uB294 \uBC95`, p2(panel.lead) + p2(panel.stageText, true)) : ""}
    ${(panel.rows || []).map((row) => block(`${row.tag} \u2014 ${row.name}`, v2(row.plain) + p2(row.desc) + p2(row.read))).join("")}
    ${hidden.length ? block("\uC774 \uC790\uB9AC\uC758 \uC18D\uB9C8\uC74C", list(hidden)) : ""}
    ${panel.stagePlain ? block("12\uC6B4\uC131", v2(panel.stage || "") + p2(panel.stagePlain)) : ""}
    ${story.hidden ? block("\uAC89\uACFC \uC18D", p2(story.hidden), "background:#dbeafe") : ""}
    ${sal.length ? block("\uC774 \uC790\uB9AC\uC5D0 \uC549\uC740 \uC2E0\uC0B4", sal.map((s2) => `<div class="tgh"><span class="tghk">${s2.good ? "\uB3C4\uC6C0" : "\uC870\uC2EC"}</span><span class="tghm"><b>${es5(s2.name)}</b><span>${es5(s2.plain || "")}</span></span></div><p class="pd-p dim" style="margin:2px 0 6px 0">${es5(s2.at || s2.desc || "")}</p>`).join("")) : ""}
    ${acts([action("\uC77C\uAC04 \uC790\uC138\uD788", "detail", 'data-key="me-daystem"'), action("\uC77C\uC8FC \uADFC\uAC70", "open-why", 'data-why="me-1"')])}
    ${close}`;
  }
  function meDaystem(app2) {
    var _a, _b, _c, _d, _e2, _f, _g, _h, _i, _j;
    const sd = app2.sajuDetail;
    const day = (sd.pillars || []).find((x2) => x2.isDay) || {};
    const stem = sd.stem;
    const stemHtml = `<div class="pd-v lg"><span style="font-size:26px">${es5(sd.stemHanja || "")}</span> ${es5(stem)} \xB7 ${es5(elLab2(sd.dayElement))}</div>`;
    return `<h2>\uC77C\uAC04 ${es5(stem)}</h2>
    <p class="sub">${es5(sd.stemImage || "")} \xB7 ${es5(sd.stemVerb || "")} \uC0AC\uB78C</p>
    ${hand2("\uC0AC\uC8FC\uC5D0\uC11C \uB098 \uC790\uC2E0\uC744 \uB73B\uD558\uB294 \uAE00\uC790")}
    ${block("\uC77C\uAC04", stemHtml + p2(`${sd.stemImage ? `${sd.stemImage}\uCC98\uB7FC ` : ""}${sd.stemVerb || ""} \uCABD\uC73C\uB85C \uC0B6\uC774 \uD750\uB974\uB294 \uC0AC\uB78C\uC774\uB77C\uB294 \uB73B\uC774\uC5D0\uC694.`))}
    ${block("\uAC89\uC73C\uB85C \uBCF4\uC774\uB294 \uB098", v2(sd.dayPoint) + p2(sd.dayElementLabel || elLab2(sd.dayElement)))}
    ${block("\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C \uBCF4\uC774\uB294 \uB098", p2(app2.self.character.fact))}
    ${block("\uC77C\uAC04\uC774 \uB9CC\uB4DC\uB294 \uC0DD\uD65C", rows([
      ["\uB098\uB97C \uC0B4\uB9AC\uB294 \uAE30\uC6B4", `${((_a = sd.yongsin) == null ? void 0 : _a.label) || ""} \u2014 ${(((_b = sd.yongsin) == null ? void 0 : _b.how) || [])[0] || ""}`],
      ["\uBE44\uC5B4 \uC788\uB294 \uAE30\uC6B4", `${((_c = sd.weak) == null ? void 0 : _c.label) || ""} \u2014 ${((_d = sd.weak) == null ? void 0 : _d.text) || ""}`],
      ["\uAC15\uD55C \uAE30\uC6B4", `${((_e2 = sd.strong) == null ? void 0 : _e2.label) || ""} \u2014 ${((_f = sd.strong) == null ? void 0 : _f.text) || ""}`],
      ["\uACA9", `${((_g = sd.geukguk) == null ? void 0 : _g.name) || ""} \xB7 ${((_h = sd.geukguk) == null ? void 0 : _h.plain) || ""}`]
    ]))}
    ${block("\uC624\uB298 \uC774 \uAE00\uC790\uAC00 \uBC1B\uB294 \uAE30\uC6B4", p2(`${((_j = (_i = app2.todayHub) == null ? void 0 : _i.summary) == null ? void 0 : _j.line) || ""}`))}
    ${acts([action("\uC624\uD589\uACFC \uC131\uD5A5", "detail", 'data-key="me-element"'), action("\uC0AC\uC8FC \uADFC\uAC70", "open-why", 'data-why="me-1"')])}
    ${close}`;
  }
  function meNickname(app2) {
    var _a, _b, _c, _d, _e2, _f;
    const sd = app2.sajuDetail;
    const r2 = app2.self;
    const sum = ((_a = sd.story) == null ? void 0 : _a.summary) || {};
    return `<h2>\uB0B4 \uBCC4\uBA85</h2>
    <p class="sub">${es5(r2.character.nickname)} \xB7 ${es5(r2.character.tag)}</p>
    ${hand2("\uC0AC\uC8FC \uB124 \uAE30\uB465\uC744 \uACB9\uCCD0\uC11C \uBD99\uC778 \uC774\uB984\uC774\uC5D0\uC694")}
    ${block("\uD55C \uC904\uB85C \uBCF4\uB294 \uB098", v2(r2.character.nickname, "lg") + p2(r2.character.tag) + p2(r2.innate))}
    ${block("\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C \uBCF4\uC774\uB294 \uB098", p2(r2.character.fact))}
    ${sum.headline ? block(`\uB124 \uAE30\uB465 \uD55C \uC904 \xB7 ${sum.title || ""}`, v2(sum.headline) + list(sum.paragraphs || [])) : ""}
    ${block("\uC774 \uBCC4\uBA85\uC774 \uB098\uC628 \uC790\uB9AC", rows([
      ["\uC77C\uC8FC", `${((_b = sd.pillars.find((x2) => x2.isDay)) == null ? void 0 : _b.stemHanja) || ""}${((_c = sd.pillars.find((x2) => x2.isDay)) == null ? void 0 : _c.branchHanja) || ""} \xB7 ${sd.dayPoint}`],
      ["\uC77C\uAC04", `${sd.stem} \xB7 ${elLab2(sd.dayElement)}`],
      ["\uACA9", `${((_d = sd.geukguk) == null ? void 0 : _d.name) || ""} \xB7 ${((_e2 = sd.geukguk) == null ? void 0 : _e2.plain) || ""}`],
      ["\uAC15\uC57D", ((_f = sd.strength) == null ? void 0 : _f.plain) || ""]
    ]))}
    ${acts([action("\uC77C\uC8FC \uC790\uC138\uD788", "detail", 'data-key="me-ilju"'), action("\uC131\uD5A5 \uADFC\uAC70", "open-why", 'data-why="me-1"')])}
    ${close}`;
  }
  function meElement(app2) {
    var _a, _b, _c, _d, _e2, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p;
    const sd = app2.sajuDetail;
    const max = Math.max(1, ...(sd.bars || []).map((b2) => b2.n));
    const barHtml = bars((sd.bars || []).map((b2) => ({
      k: b2.label,
      n: b2.n,
      color: EL_LINE3[b2.e],
      /* 같은 개수면 같은 표기 — 넘침/부족 모두 개수 기준 */
      note: (sd.emptyEls || []).includes(b2.e) && b2.n <= 1 ? "\uBD80\uC871" : (sd.overflowing || []).includes(b2.e) ? "\uB118\uCE68" : ""
    })));
    const life = ((_a = sd.strong) == null ? void 0 : _a.life) || {};
    const wlife = ((_b = sd.weak) == null ? void 0 : _b.life) || {};
    return `<h2>\uC624\uD589\uACFC \uC131\uD5A5</h2>
    <p class="sub">${es5(((_c = sd.strength) == null ? void 0 : _c.plain) || "")} \xB7 \uADE0\uD615 ${(_e2 = (_d = sd.strength) == null ? void 0 : _d.score) != null ? _e2 : "\u2013"}\uC810</p>
    ${hand2(`\uAC00\uC7A5 \uB9CE\uC740 \uAE30\uC6B4 ${(sd.overflowing || []).map((e2) => elLab2(e2)).join("\xB7") || ((_f = sd.strong) == null ? void 0 : _f.label) || ""} \xB7 \uAC00\uC7A5 \uC801\uC740 \uAE30\uC6B4 ${(sd.emptyEls || []).map((e2) => elLab2(e2)).join("\xB7") || ((_g = sd.weak) == null ? void 0 : _g.label) || ""}`)}
    ${block("\uC624\uD589 \uBD84\uD3EC", barHtml + p2(`\uB2E4\uC12F \uAE30\uC6B4\uC744 \uC138\uC5B4 \uBD24\uC5B4\uC694. \uD55C\uCABD\uC774 \uB9CE\uC73C\uBA74 \uADF8\uCABD\uC73C\uB85C \uC0B6\uC774 \uAE30\uC6B8\uACE0, \uBE44\uC5B4 \uC788\uC73C\uBA74 \uADF8 \uC790\uB9AC\uC5D0\uC11C \uBA3C\uC800 \uC9C0\uCCD0\uC694.`, true))}
    ${block("\uC2ED\uC131 \uBD84\uD3EC", bars((sd.godBars || []).map((g2) => ({ k: g2.label, n: g2.n, color: "#d97706", note: `${g2.pct}%` }))) + p2(`${(sd.godBars || []).slice().sort((a2, b2) => b2.n - a2.n).slice(0, 2).map((g2) => `${g2.label} ${g2.pct}%`).join(" \xB7 ")}\uAC00 \uC55E\uC11C\uC694. \uC774 \uAE30\uC6B4\uC774 \uC624\uB298 \uC4F0\uB294 \uBC29\uC2DD\uAE4C\uC9C0 \uC815\uD574\uC694.`, true))}
    ${block("\uB118\uCE58\uB294 \uAE30\uC6B4 \u2014 " + (((_h = sd.strong) == null ? void 0 : _h.label) || ""), v2(((_i = sd.strong) == null ? void 0 : _i.label) || "") + p2((_j = sd.strong) == null ? void 0 : _j.text) + rows([["\uC131\uACA9", life.personality], ["\uC77C\uD560 \uB54C", life.work], ["\uBAB8", life.condition], ["\uC0AC\uB78C \uC0AC\uC774", life.relation]]), "background:#fee2e2")}
    ${block("\uBE44\uC5B4 \uC788\uB294 \uAE30\uC6B4 \u2014 " + (((_k = sd.weak) == null ? void 0 : _k.label) || ""), v2(((_l = sd.weak) == null ? void 0 : _l.label) || "") + p2((_m = sd.weak) == null ? void 0 : _m.text) + rows([["\uC131\uACA9", wlife.personality], ["\uC77C\uD560 \uB54C", wlife.work], ["\uBAB8", wlife.condition], ["\uC0AC\uB78C \uC0AC\uC774", wlife.relation]]), "background:#dbeafe")}
    ${(((_n = sd.weak) == null ? void 0 : _n.also) || []).length ? block("\uACB9\uCCD0 \uBE44\uB294 \uC790\uB9AC", v2((sd.weak.also || []).join(" \xB7 ")) + p2("\uC774 \uC790\uB9AC\uAE4C\uC9C0 \uAC19\uC774 \uBE44\uBA74 \uCEE8\uB514\uC158\uC774 \uBA3C\uC800 \uD754\uB4E4\uB824\uC694.")) : ""}
    ${block("\uCC44\uC6B0\uB294 \uBC95", list(((_o = sd.weak) == null ? void 0 : _o.fills) || []) + p2("\uD070 \uACB0\uC2EC\uBCF4\uB2E4 \uB9E4\uC77C \uBC18\uBCF5\uB418\uB294 \uC791\uC740 \uB3D9\uC791\uC774 \uBE48\uCE78\uC744 \uCC44\uC6CC\uC694.", true))}
    ${block("\uAE30\uB465 \uC0AC\uC774 \uAD00\uACC4", list((sd.relations || []).map((r2) => `${r2.type} \u2014 ${r2.text}`)) + p2("\uD569\uC740 \uC11C\uB85C \uBD99\uB294 \uC790\uB9AC, \uCDA9\uC740 \uBD80\uB52A\uD788\uB294 \uC790\uB9AC\uC608\uC694. \uC88B\uACE0 \uB098\uC068\uC774 \uC544\uB2C8\uB77C \uC4F0\uB294 \uBC29\uC2DD\uC774 \uB2EC\uB77C\uC694.", true))}
    ${((_p = sd.gongmangStory) == null ? void 0 : _p.desc) ? block("\uACF5\uB9DD \u2014 \uBE44\uC6CC\uB454 \uC790\uB9AC", p2(sd.gongmangStory.desc) + p2(sd.gongmangStory.metaphor, true) + list(sd.gongmangStory.how || [])) : ""}
    ${acts([action("\uC131\uACA9\xB7\uAC15\uC810", "detail", 'data-key="me-strong"'), action("\uC0AC\uC8FC \uADFC\uAC70", "open-why", 'data-why="me-4"')])}
    ${close}`;
  }
  function meStrong(app2) {
    var _a, _b, _c, _d, _e2, _f, _g, _h, _i, _j, _k, _l;
    const sd = app2.sajuDetail;
    const areas = Object.fromEntries((sd.areas || []).map((a2) => [a2.key, a2]));
    const life = ((_a = sd.strong) == null ? void 0 : _a.life) || {};
    return `<h2>\uC131\uACA9 \xB7 \uAC15\uC810</h2>
    <p class="sub">${es5(((_b = sd.geukguk) == null ? void 0 : _b.name) || "")} \xB7 ${es5(((_c = sd.strength) == null ? void 0 : _c.plain) || "")}</p>
    ${hand2("\uB0B4 \uD798\uC774 \uC5B4\uB514\uC11C \uC138\uAC8C \uB098\uC624\uB294\uC9C0")}
    ${block("\uAC15\uC810 \uD55C \uC904", v2(((_d = sd.geukguk) == null ? void 0 : _d.plain) || "") + p2((_e2 = sd.geukguk) == null ? void 0 : _e2.desc) + p2((_f = sd.geukguk) == null ? void 0 : _f.basis, true))}
    ${block("\uB118\uCE58\uB294 \uAE30\uC6B4\uC774 \uB9CC\uB4DC\uB294 \uAC83", v2(((_g = sd.strong) == null ? void 0 : _g.label) || "") + p2((_h = sd.strong) == null ? void 0 : _h.text) + rows([["\uC131\uACA9", life.personality], ["\uC77C\uD560 \uB54C", life.work], ["\uBAB8", life.condition], ["\uC0AC\uB78C \uC0AC\uC774", life.relation]]), "background:#dcfce7")}
    ${block("\uBA39\uD788\uB294 \uC77C", v2(((_i = sd.geukguk) == null ? void 0 : _i.fit) || ""))}
    ${["work", "money", "love", "people"].map((k2) => {
      const a2 = areas[k2];
      return a2 ? block(`${a2.title} \u2014 ${a2.head}`, p2(a2.body) + p2(a2.tip, true)) : "";
    }).join("")}
    ${block("\uAC15\uC57D \uC810\uC218", `<div class="pd-num">${(_k = (_j = sd.strength) == null ? void 0 : _j.score) != null ? _k : 50}<i>\uC810</i></div>` + p2((_l = sd.strength) == null ? void 0 : _l.desc))}
    ${acts([action("\uCC44\uC6B8 \uAE30\uC6B4", "detail", 'data-key="me-fill"'), action("\uAC15\uC810 \uADFC\uAC70", "open-why", 'data-why="me-5"')])}
    ${close}`;
  }
  function meWeak(app2) {
    var _a, _b, _c, _d, _e2, _f, _g, _h, _i, _j;
    const sd = app2.sajuDetail;
    const life = ((_a = sd.weak) == null ? void 0 : _a.life) || {};
    return `<h2>\uC57D\uC810 \xB7 \uC870\uC2EC\uD560 \uC810</h2>
    <p class="sub">${es5(((_b = sd.weak) == null ? void 0 : _b.label) || "")} \uAE30\uC6B4\uC774 \uBE44\uC5B4 \uC788\uB294 \uC790\uB9AC \xB7 \uC77C\uC8FC \uC131\uC9C8\uACFC\uB294 \uB2E4\uB978 \uCE35\uC774\uC5D0\uC694</p>
    ${hand2("\uC57D\uC810\uC774 \uC544\uB2C8\uB77C, \uCC44\uC6CC\uC57C \uD560 \uC790\uB9AC\uC608\uC694")}
    ${block("\uBE44\uC5B4 \uC788\uB294 \uAE30\uC6B4", v2(`${((_c = sd.weak) == null ? void 0 : _c.label) || ""}\uC774 \uBE44\uBA74 \u2014 ${((_d = sd.weak) == null ? void 0 : _d.text) || ""}`) + p2(`\uC77C\uC8FC(${sd.stem}${((_e2 = (sd.pillars || []).find((x2) => x2.isDay)) == null ? void 0 : _e2.branch) || ""})\uB294 ${sd.dayPoint} \uCABD\uC778\uB370, ${((_f = sd.weak) == null ? void 0 : _f.label) || ""} \uC790\uB9AC\uAC00 \uBE44\uC5B4\uC11C \uADF8 \uD798\uC774 \uC57D\uD574\uC9C0\uB294 \uAC70\uC608\uC694. \uB458\uC740 \uB2E4\uB978 \uCE35\uC774\uB77C \uAC19\uC774 \uBD10\uC57C \uD574\uC694.`), "background:#fee2e2")}
    ${block("\uC0DD\uD65C\uC5D0\uC11C \uC774\uB807\uAC8C \uB098\uC640\uC694", rows([["\uC131\uACA9", life.personality], ["\uC77C\uD560 \uB54C", life.work], ["\uBAB8", life.condition], ["\uC0AC\uB78C \uC0AC\uC774", life.relation]]))}
    ${block("\uCC44\uC6B0\uB294 \uBC95", list(((_g = sd.weak) == null ? void 0 : _g.fills) || []))}
    ${(((_h = sd.weak) == null ? void 0 : _h.also) || []).length ? block("\uACB9\uCCD0 \uBE44\uB294 \uC790\uB9AC", v2((sd.weak.also || []).join(" \xB7 "))) : ""}
    ${block("\uC624\uB298 \uBBF8\uB9AC \uB9C9\uB294 \uBC95", p2(((_j = (_i = app2.self) == null ? void 0 : _i.balance) == null ? void 0 : _j.tip) || "") + p2(CALM.score, true))}
    ${acts([action("\uC624\uB298 \uC870\uC2EC\uD560 \uAC83", "detail", 'data-key="today-caution"'), action("\uC57D\uC810 \uADFC\uAC70", "open-why", 'data-why="me-6"')])}
    ${close}`;
  }
  function meFit(app2) {
    var _a, _b, _c, _d, _e2, _f;
    const sd = app2.sajuDetail;
    const areas = Object.fromEntries((sd.areas || []).map((a2) => [a2.key, a2]));
    const fit = String(((_a = sd.geukguk) == null ? void 0 : _a.fit) || "").split(" \xB7 ").filter(Boolean);
    return `<h2>\uC798 \uB9DE\uB294 \uC77C</h2>
    <p class="sub">${es5(((_b = sd.geukguk) == null ? void 0 : _b.name) || "")} \xB7 \uB0B4 \uC774\uB984\uC744 \uAC78 \uC218 \uC788\uB294 \uC790\uB9AC</p>
    ${hand2("\uC2DC\uD0A4\uB294 \uC77C\uBCF4\uB2E4 \uB0B4\uAC00 \uC815\uD55C \uC77C")}
    ${block("\uB9DE\uB294 \uC790\uB9AC", v2(fit[0] || ((_c = sd.geukguk) == null ? void 0 : _c.plain) || "") + tags(fit.slice(1)) + p2((_d = sd.geukguk) == null ? void 0 : _d.desc))}
    ${areas.work ? block(areas.work.title, v2(areas.work.head) + p2(areas.work.body) + p2(areas.work.tip, true)) : ""}
    ${areas.money ? block(areas.money.title, v2(areas.money.head) + p2(areas.money.body) + p2(areas.money.tip, true)) : ""}
    ${block("\uC77C\uD560 \uB54C \uC870\uC2EC\uD560 \uAC83", p2(((_e2 = areas.work) == null ? void 0 : _e2.tip) || "") + p2((_f = sd.strength) == null ? void 0 : _f.desc, true))}
    ${acts([action("\uC131\uACA9\xB7\uAC15\uC810", "detail", 'data-key="me-strong"'), action("\uAC15\uC810 \uADFC\uAC70", "open-why", 'data-why="me-5"')])}
    ${close}`;
  }
  function meFill(app2) {
    var _a, _b, _c, _d;
    const sd = app2.sajuDetail;
    const y2 = sd.yongsin || {};
    return `<h2>\uCC44\uC6B8 \uAE30\uC6B4</h2>
    <p class="sub">${es5(y2.label || "")} \xB7 ${es5(elLab2(y2.element))}</p>
    ${hand2("\uBAA8\uC790\uB780 \uAC78 \uC5B5\uC9C0\uB85C \uCC44\uC6B0\uC9C0 \uB9D0\uACE0, \uC0DD\uD65C\uC5D0 \uC11E\uC5B4\uC694")}
    ${block("\uC65C \uC774 \uAE30\uC6B4\uC778\uAC00", v2(y2.label || "") + p2(y2.why))}
    ${block("\uC0DD\uD65C\uC5D0\uC11C \uCC44\uC6B0\uB294 \uBC95", list(y2.how || []))}
    ${(y2.stems || []).length ? block("\uC774 \uAE30\uC6B4\uC758 \uAE00\uC790", tags(y2.stems.map((s2) => `${s2}`)) + p2("\uC774\uB984\xB7\uC0C9\xB7\uC18C\uC7AC\uB97C \uACE0\uB97C \uB54C \uC774\uCABD\uC744 \uBA3C\uC800 \uBCF4\uC138\uC694.", true)) : ""}
    ${block("\uBE44\uC5B4 \uC788\uB294 \uAE30\uC6B4\uACFC \uAC19\uC774 \uBCF4\uBA74", v2(((_a = sd.weak) == null ? void 0 : _a.label) || "") + p2((_b = sd.weak) == null ? void 0 : _b.text) + list(((_c = sd.weak) == null ? void 0 : _c.fills) || []) + (y2.element && ((_d = sd.weak) == null ? void 0 : _d.e) && y2.element !== sd.weak.e ? p2(`\uBE44\uC5B4 \uC788\uB294 \uAE30\uC6B4\uC740 ${sd.weak.label}, \uC9C0\uAE08 \uB098\uB97C \uC0B4\uB9AC\uB294 \uC21C\uC11C\uB294 ${elLab2(y2.element)}\uC774\uC5D0\uC694. \uCC44\uC6B8 \uB54C\uB294 ${elLab2(y2.element)}\uBD80\uD130, \uBD80\uC871\uD55C \uC790\uB9AC\uB294 \uC0DD\uD65C \uC2B5\uAD00\uC73C\uB85C \uAC19\uC774 \uBA54\uC6CC\uC694.`, true) : ""), "background:#dbeafe")}
    ${block("\uC624\uB298 \uBC14\uB85C", p2(`\uC624\uB298\uC740 ${(y2.how || [])[0] || "\uC791\uC740 \uD558\uB098"}\uBD80\uD130 \uD574\uBCF4\uC138\uC694. \uD558\uB8E8\uC5D0 \uD558\uB098\uBA74 \uCDA9\uBD84\uD574\uC694.`), "background:#fef3c7")}
    ${acts([action("\uC624\uD589\uACFC \uC131\uD5A5", "detail", 'data-key="me-element"'), action("\uC0AC\uC8FC \uADFC\uAC70", "open-why", 'data-why="me-4"')])}
    ${close}`;
  }
  function meDaeun(app2) {
    var _a, _b, _c;
    const sd = app2.sajuDetail;
    const cur = (_a = sd.daeun) == null ? void 0 : _a.current;
    const next = (_b = sd.daeun) == null ? void 0 : _b.next;
    const list_ = ((_c = sd.daeun) == null ? void 0 : _c.list) || [];
    return `<h2>10\uB144 \uB300\uC6B4</h2>
    <p class="sub">${cur ? `${cur.ganzhi} \xB7 ${cur.stemGod} \xB7 ${cur.startAge}\u2013${cur.endAge}\uC0B4` : "\uB300\uC6B4\uC744 \uBCF4\uB824\uBA74 \uCD9C\uC0DD\uC2DC\uAC04\uC774 \uD544\uC694\uD574\uC694"}</p>
    ${hand2(cur ? cur.tip : "\uC2DC\uAC04\uC744 \uB123\uC73C\uBA74 10\uB144 \uB300\uC6B4\uC774 \uC5F4\uB824\uC694")}
    ${cur ? block(`\uC9C0\uAE08 10\uB144 \xB7 ${cur.startAge}\u2013${cur.endAge}\uC0B4`, v2(`${cur.ganzhi} ${cur.stemGod} \uB300\uC6B4`) + p2(cur.tip) + rows([["\uCC9C\uAC04", `${cur.stem} \xB7 ${cur.stemGod}`], ["\uC9C0\uC9C0", `${cur.branch} \xB7 ${cur.branchGod || ""}`], ["12\uC6B4\uC131", cur.stage || ""], ["\uC2E0\uC0B4", (cur.sal || []).join(" \xB7 ") || "\uC5C6\uC74C"]]), "background:#dcfce7") : ""}
    ${next ? block(`\uB2E4\uC74C 10\uB144 \xB7 ${next.startAge}\u2013${next.endAge}\uC0B4`, v2(`${next.ganzhi} ${next.stemGod} \uB300\uC6B4`) + p2(next.tip)) : ""}
    ${block("10\uB144\uB9C8\uB2E4 \uC790\uB9AC\uAC00 \uBC14\uB00C\uC5B4\uC694", list_.map((x2) => `<div class="pd-row"><span class="pd-rk">${x2.startAge}\u2013${x2.endAge}\uC0B4</span><span class="pd-rv">${es5(x2.ganzhi)} \xB7 ${es5(x2.stemGod)}${x2.tip ? ` \u2014 ${es5(x2.tip)}` : ""}</span></div>`).join(""))}
    ${block("\uB300\uC6B4 \uC77D\uB294 \uBC95", p2("10\uB144\uC740 \uD070 \uBC29\uD5A5\uC774\uC5D0\uC694. \uADF8 \uC548\uC5D0\uC11C \uC62C\uD574\xB7\uC774\uB2EC\uC774 \uC2E4\uC81C \uD558\uB8E8\uB97C \uC815\uD574\uC694. \uADF8\uB798\uC11C \uB300\uC6B4\uC774 \uC88B\uC544\uB3C4 \uC624\uB298\uC744 \uB300\uCDA9 \uB118\uAE30\uBA74 \uCCB4\uAC10\uC774 \uC548 \uB098\uC694.", true))}
    ${acts([action("\uC62C\uD574\xB7\uC774\uB2EC \uC6B4\uC138", "detail", 'data-key="me-year"'), action("\uC0AC\uC8FC \uADFC\uAC70", "open-why", 'data-why="me-7"')])}
    ${close}`;
  }
  function meYear(app2) {
    const sd = app2.sajuDetail;
    const y2 = sd.year || {};
    const m2 = sd.month || {};
    const chips = (app2.yearChips || []).slice(0, 12);
    return `<h2>${es5(y2.label || "\uC62C\uD574")} \uC6B4\uC138</h2>
    <p class="sub">${es5(y2.pillar || "")} ${es5(y2.stemGod || "")} \xB7 \uC774\uB2EC ${es5(m2.pillar || "")} ${es5(m2.stemGod || "")}</p>
    ${hand2("\uC62C\uD574 \uC6B4 \uC548\uC5D0\uC11C \uC774\uB2EC\uC744 \uBD10\uC694")}
    ${block(`\uC62C\uD574 \xB7 ${y2.label || ""}`, v2(y2.head) + p2(y2.body) + rows([["\uAE30\uB465", `${y2.pillar || ""} ${y2.stemGod || ""}`], ["\uAE30\uC6B4", elLab2(y2.element)], ["\uAE30\uD68C", y2.chance], ["\uC870\uC2EC", y2.caution], ["\uC544\uB798 \uAE00\uC790", y2.branchLine]]))}
    ${block(`\uC774\uB2EC \xB7 ${m2.label || ""}`, v2(m2.head) + p2(m2.body) + rows([["\uAE30\uB465", `${m2.pillar || ""} ${m2.stemGod || ""}`], ["\uAE30\uD68C", m2.chance], ["\uC870\uC2EC", m2.caution], ["\uC544\uB798 \uAE00\uC790", m2.branchLine]]), "background:#fef3c7")}
    ${chips.length ? block("12\uB2EC \uD55C\uB208\uC5D0", `<div class="ychips">${chips.map((c2) => `<button class="ychip ${c2.level}" data-act="detail" data-key="cal-month" data-arg="${c2.month}"><b>${c2.month}\uC6D4</b><span>${es5(c2.word)}</span><span>${es5(c2.pillar)} \xB7 ${es5(c2.stemGod)}</span></button>`).join("")}</div>` + p2("\uB2EC\uC744 \uB204\uB974\uBA74 \uADF8 \uB2EC \uC774\uC57C\uAE30\uB97C \uB354 \uBCFC \uC218 \uC788\uC5B4\uC694.", true)) : ""}
    ${acts([action("10\uB144 \uB300\uC6B4", "detail", 'data-key="me-daeun"'), action("\uC6B4\uC138 \uADFC\uAC70", "open-why", 'data-why="me-7"')])}
    ${close}`;
  }
  function meBasic(app2) {
    var _a, _b, _c, _d, _e2, _f;
    const me2 = app2.state.me || {};
    const sd = app2.sajuDetail;
    return `<h2>\uB0B4 \uC815\uBCF4</h2>
    <p class="sub">${es5(me2.name || "\uB098")} \xB7 ${es5(birthLabel(me2))}</p>
    ${hand2("\uC774 \uC815\uBCF4 \uD558\uB098\uB85C \uC624\uB298\xB7\uC0AC\uC8FC\xB7\uCF00\uBBF8\uAC00 \uB2E4 \uACC4\uC0B0\uB3FC\uC694")}
    ${block("\uC800\uC7A5\uB41C \uAC12", rows([
      ["\uC774\uB984", me2.name || "\uB098"],
      ["\uC0DD\uB144\uC6D4\uC77C", birthLabel(me2)],
      ["\uCD9C\uC0DD\uC2DC\uAC04", me2.time || "\uBAA8\uB984 (\uC138 \uAE30\uB465\uC73C\uB85C \uACC4\uC0B0)"],
      ["\uC131\uBCC4", me2.gender === "M" ? "\uB0A8\uC131" : "\uC5EC\uC131"],
      ["\uB2EC\uB825", me2.cal === "lunar" ? me2.leap ? "\uC74C\uB825 \uC724\uB2EC" : "\uC74C\uB825" : "\uC591\uB825"]
    ]))}
    ${block("\uC774 \uAC12\uC73C\uB85C \uB098\uC628 \uAC83", rows([
      ["\uC77C\uC8FC", `${((_a = sd.pillars.find((x2) => x2.isDay)) == null ? void 0 : _a.stemHanja) || ""}${((_b = sd.pillars.find((x2) => x2.isDay)) == null ? void 0 : _b.branchHanja) || ""} \xB7 ${sd.dayPoint}`],
      ["\uACA9", ((_c = sd.geukguk) == null ? void 0 : _c.name) || ""],
      ["\uC9C0\uAE08 \uB300\uC6B4", ((_d = sd.daeun) == null ? void 0 : _d.current) ? `${sd.daeun.current.ganzhi} ${sd.daeun.current.stemGod}` : "\uC2DC\uAC04\uC744 \uB123\uC73C\uBA74 \uC5F4\uB824\uC694"],
      ["\uC624\uB298 \uC810\uC218", `${(_f = (_e2 = app2.todayHub) == null ? void 0 : _e2.score) != null ? _f : "\u2013"}\uC810`]
    ]))}
    ${block("\uBC14\uAFB8\uBA74", p2("\uC624\uB298 \uC6B4\uC138\uBD80\uD130 \uCF00\uBBF8\uAE4C\uC9C0 \uB2E4\uC2DC \uACC4\uC0B0\uB3FC\uC694. \uC800\uC7A5\uC740 \uC774 \uAE30\uAE30\uC5D0\uB9CC \uB0A8\uC544\uC694.", true))}
    ${acts([action("\uC815\uBCF4 \uC218\uC815", "open-edit-me"), action("\uCD9C\uC0DD\uC2DC\uAC04 \uB123\uAE30", "edit-me-time")])}
    ${close}`;
  }
  function pair(app2) {
    if (!app2.pair) return null;
    return pairView(app2);
  }
  function chemiUs(app2) {
    var _a, _b, _c, _d, _e2, _f, _g;
    const s2 = pair(app2);
    if (!s2) return "";
    const { pair: pr, a: a2, b: b2, rel, meta, voice, origin, meet, roleLine } = s2;
    return `<h2>\uC6B0\uB9AC \uCF00\uBBF8</h2>
    <p class="sub">\uB098 \xD7 ${es5(b2.name)} \xB7 ${es5(rel)} \xB7 ${pr.score}\uC810 ${es5(pr.band.label)}</p>
    ${hand2(voice.nickname)}
    ${block("\uC774 \uC0AC\uC774\uB97C \uD55C \uB9C8\uB514\uB85C", v2(voice.nickname, "lg") + p2(voice.tag) + q2(pr.band.line))}
    ${block("\uB450 \uC0AC\uB78C", rows([
      ["\uB098", `${a2.dayStem}${a2.dayBranch}\uC77C \xB7 ${elLab2(a2.dayElement)}`],
      [`${b2.name}`, `${b2.dayStem}${b2.dayBranch}\uC77C \xB7 ${elLab2(b2.dayElement)}`],
      ["\uC77C\uAC04", pr.stemLine || pr.stemRelation || ""],
      ["\uC77C\uC9C0", pr.branchRelation || ""],
      ["\uC624\uD589", `${elLab2(a2.dayElement)} \xB7 ${elLab2(b2.dayElement)}`]
    ]))}
    ${(meet == null ? void 0 : meet.line) ? block("\uC0AC\uC8FC\uB85C \uBCF8 \uB450 \uC0AC\uB78C", v2(meet.title) + p2(meet.line) + p2(meet.tip, true)) : ""}
    ${block("\uAD00\uACC4 \uC8FC\uB3C4\uAD8C", v2(`\uB098 \xB7 ${(roleLine == null ? void 0 : roleLine.me) || ""} / ${b2.name} \xB7 ${(roleLine == null ? void 0 : roleLine.other) || ""}`) + p2(roleLine == null ? void 0 : roleLine.line))}
    ${block("\uC77C\uD560 \uB54C", p2((_a = origin == null ? void 0 : origin.work) == null ? void 0 : _a.a) + p2((_b = origin == null ? void 0 : origin.work) == null ? void 0 : _b.b) + p2(`\uBD80\uB52A\uD788\uB294 \uC9C0\uC810 \u2014 ${((_c = origin == null ? void 0 : origin.work) == null ? void 0 : _c.diff) || ""}`, true))}
    ${block("\uC0AC\uC11D\uC5D0\uC11C", p2((_d = origin == null ? void 0 : origin.life) == null ? void 0 : _d.a) + p2((_e2 = origin == null ? void 0 : origin.life) == null ? void 0 : _e2.b) + rows([["\uC11C\uC6B4\uD55C \uB0A0", (_f = origin == null ? void 0 : origin.life) == null ? void 0 : _f.diff], ["\uD3B8\uD574\uC9C0\uB294 \uBC95", (_g = origin == null ? void 0 : origin.life) == null ? void 0 : _g.comfort]]))}
    ${((origin == null ? void 0 : origin.fill) || []).length ? block("\uC11C\uB85C \uCC44\uC6CC\uC8FC\uB294 \uC790\uB9AC", list(origin.fill)) : ""}
    ${block("\uC774 \uC0AC\uC774 \uD55C \uAC00\uC9C0", p2(voice.fact))}
    ${acts([action("\uC810\uC218 \uAD6C\uC131", "detail", 'data-key="chemi-score"'), action("\uC0AC\uC8FC \uADFC\uAC70", "open-why", 'data-why="chemi-1"')])}
    ${close}`;
  }
  function chemiScore(app2) {
    var _a, _b;
    const s2 = pair(app2);
    if (!s2) return "";
    const { pair: pr, a: a2, b: b2 } = s2;
    const el2 = pr.elementRelation || {};
    const elArrow = el2.direction === "theirsToMine" ? " (\uC0C1\uB300\uAC00 \uB0B4\uAC8C)" : el2.direction === "mineToTheirs" ? " (\uB0B4\uAC00 \uC0C1\uB300\uC5D0\uAC8C)" : "";
    const elText = el2.type === "\uBE44" ? `${elLab2(a2.dayElement)}\xB7${elLab2(b2.dayElement)} \uAC19\uC740 \uAE30\uC6B4` : `${elementRelationText(a2.dayElement, b2.dayElement)}${elArrow}`;
    return `<h2>\uC810\uC218 \uAD6C\uC131</h2>
    <p class="sub">${pr.score}\uC810 \xB7 ${es5(pr.band.label)} \xB7 ${es5(pr.how.label)}</p>
    ${hand2(`\uC624\uB298 ${pr.todayScore}\uC810 \xB7 ${((_a = pr.todayBand) == null ? void 0 : _a.label) || ""}`)}
    ${block("\uCD1D\uC810", `<div class="pd-num">${pr.score}<i>\uC810</i></div>` + p2(pr.band.line) + p2(GLOSS[pairGlossKey(pr)] || "", true))}
    ${block("\uBB34\uC5C7\uC744 \uB354\uD588\uB098", rows([
      ["\uC77C\uAC04", `${a2.dayStem} \xB7 ${b2.dayStem} \u2192 ${pr.stemLine || pr.stemRelation || ""}`],
      ["\uC77C\uC9C0", `${a2.dayBranch} \xB7 ${b2.dayBranch} \u2192 ${pr.branchRelation || ""}`],
      ["\uC624\uD589", elText],
      ["\uC2ED\uC131", `\uC0C1\uB300\uB294 \uB0B4\uAC8C ${pr.tenGod || ""}`],
      ["\uAE30\uBCF8 \uAD81\uD569", `${pr.score}\uC810 \xB7 ${pr.band.label}`],
      ["\uC624\uB298", `${pr.todayScore}\uC810 \xB7 ${((_b = pr.todayBand) == null ? void 0 : _b.label) || ""} (\uD558\uB8E8 \uAE30\uC6B4\uC774 \uBD99\uC740 \uAC12)`]
    ]))}
    ${block("\uC774 \uC810\uC218\uB97C \uC77D\uB294 \uBC95", p2("\uC810\uC218\uAC00 \uB0AE\uB2E4\uACE0 \uC548 \uB9DE\uB294 \uC0AC\uC774\uAC00 \uC544\uB2C8\uC5D0\uC694. \uC190\uC774 \uB354 \uAC00\uB294 \uC0AC\uC774\uC77C \uBFD0\uC774\uC5D0\uC694. \uC624\uB298 \uC810\uC218\uB294 \uD558\uB8E8 \uAE30\uC6B4\uC774 \uBD99\uC5B4\uC11C \uB9E4\uC77C \uB2EC\uB77C\uC838\uC694.", true))}
    ${(pr.chips || []).length ? block("\uACC4\uC0B0\uC5D0 \uC4F4 \uD45C", tags((pr.chips || []).map((c2) => String(c2).replace(/^#/, "").replace(/_/g, " ")))) : ""}
    ${acts([action("\uC798 \uB9DE\uB294 \uC810", "detail", 'data-key="chemi-fit"'), action("\uC0AC\uC8FC \uADFC\uAC70", "open-why", 'data-why="chemi-2"')])}
    ${close}`;
  }
  var GLOSS = {
    high: "\uD3B8\uD55C \uB9CC\uD07C \uC11C\uB85C\uB97C \uB2F9\uC5F0\uD558\uAC8C \uC5EC\uAE30\uC9C0 \uC54A\uB294 \uAC8C \uC624\uB798 \uAC00\uB294 \uBE44\uACB0\uC774\uC5D0\uC694.",
    low: "\uBD80\uB52A\uD788\uB294 \uC790\uB9AC\uAC00 \uC788\uC5B4\uB3C4, \uB9D0\uC744 \uACE0\uB974\uBA74 \uAC19\uC740 \uB0B4\uC6A9\uC774 \uB2E4\uB974\uAC8C \uB4E4\uB824\uC694."
  };
  function pairGlossKey(pr) {
    if (pr.score >= 80) return "high";
    if (pr.score < pr.band.min) return "low";
    return "";
  }
  function chemiFit(app2) {
    const s2 = pair(app2);
    if (!s2) return "";
    const { b: b2, point, fitPoint, together, cheats, bans, voice, meta } = s2;
    const sits = (meta == null ? void 0 : meta.situations) || SITUATIONS;
    return `<h2>\uC798 \uB9DE\uB294 \uC810</h2>
    <p class="sub">\uB098 \xD7 ${es5(b2.name)} \xB7 \uC9C0\uAE08\uC740 '${es5((sits.find((x2) => x2.key === s2.sit) || {}).label || "")}' \uAE30\uC900</p>
    ${hand2("\uAC19\uC774 \uC788\uC744 \uB54C \uC0B4\uC544\uB098\uB294 \uCABD")}
    ${block("\uC774 \uC0AC\uC774\uAC00 \uC798 \uB9DE\uB294 \uC9C0\uC810", v2(fitPoint || point))}
    ${block("\uAC19\uC774 \uD558\uBA74 \uC88B\uC740 \uAC83", p2(together))}
    ${block("\uC774\uB807\uAC8C \uB9D0\uD558\uBA74 \uD1B5\uD574\uC694", list(cheats))}
    ${(bans == null ? void 0 : bans.length) ? block("\uC624\uB298\uC740 \uC544\uAEF4\uB458 \uB9D0", list(bans.slice(0, 1)), "background:#fee2e2") : ""}
    ${sits.map((sit) => {
      let t2 = null;
      try {
        t2 = talkOf(app2.pair, sit.key);
      } catch (e2) {
        t2 = null;
      }
      if (!t2) return "";
      const inner = v2(t2.point) + p2(`\uAC19\uC774 \u2014 ${t2.doTogether || t2.fightTogether || ""}`) + list(t2.cheats || []);
      return block(`${sit.label}\uC77C \uB54C`, inner);
    }).join("")}
    ${acts([action("\uBD80\uB52A\uD788\uB294 \uC810", "detail", 'data-key="chemi-fight"'), action("\uB300\uD654 \uBC29\uC2DD", "detail", 'data-key="chemi-talk"')])}
    ${close}`;
  }
  function chemiFight(app2) {
    var _a;
    const s2 = pair(app2);
    if (!s2) return "";
    const { b: b2, fightPoint, fightBans, fightCheats, fightAfter, day, voice } = s2;
    const sit = SITUATIONS.find((x2) => x2.key === "fight");
    let t2 = null;
    try {
      t2 = talkOf(app2.pair, "fight");
    } catch (e2) {
      t2 = null;
    }
    return `<h2>\uBD80\uB52A\uD788\uB294 \uC810</h2>
    <p class="sub">\uB098 \xD7 ${es5(b2.name)} \xB7 ${es5((sit == null ? void 0 : sit.label) || "")} \uAE30\uC900</p>
    ${hand2("\uBD80\uB52A\uD788\uB294 \uC9C0\uC810\uC774 \uC788\uB2E8 \uB73B\uC774\uC9C0, \uC548 \uB9DE\uB294 \uC0AC\uC778\uC740 \uC544\uB2C8\uC5D0\uC694")}
    ${block("\uC5B4\uB514\uC11C \uBD80\uB52A\uD788\uB098", v2(fightPoint), "background:#fee2e2")}
    ${(t2 == null ? void 0 : t2.point) ? block("\uC2F8\uC6E0\uC744 \uB54C \uC774\uB807\uAC8C \uB098\uC640\uC694", p2(t2.point)) : ""}
    ${block("\uC774 \uB9D0\uC740 \uAE08\uC9C0", list(fightBans))}
    ${block("\uC870\uC728\uBC95", list(fightCheats))}
    ${fightAfter ? block("\uC815\uB9AC\uD55C \uB2E4\uC74C", p2(fightAfter)) : ""}
    ${((_a = day == null ? void 0 : day.between) == null ? void 0 : _a.advice) ? block("\uC624\uB298 \uB458 \uC0AC\uC774 \uC870\uC5B8", p2(day.between.advice)) : ""}
    ${block("\uBC94\uC704\uB97C \uC881\uD600 \uB450\uBA74", p2(CALM.friction, true))}
    ${acts([action("\uC798 \uB9DE\uB294 \uC810", "detail", 'data-key="chemi-fit"'), action("\uC0AC\uC8FC \uADFC\uAC70", "open-why", 'data-why="chemi-5"')])}
    ${close}`;
  }
  function chemiTalk(app2) {
    var _a, _b;
    const s2 = pair(app2);
    if (!s2) return "";
    const { b: b2, voice, day } = s2;
    const lens = voice.lens || {};
    return `<h2>\uB300\uD654 \uBC29\uC2DD</h2>
    <p class="sub">\uB098 \xD7 ${es5(b2.name)} \xB7 ${es5(voice.nickname)}</p>
    ${hand2("\uAC19\uC740 \uB9D0\uB3C4 \uC774 \uC0AC\uC774\uC5D0\uC120 \uC774\uB807\uAC8C \uB4E4\uB824\uC694")}
    ${block("\uB0B4\uAC00 \uBCF4\uB294 \uAC83", p2(lens.myLens))}
    ${block(`${b2.name}\uC774(\uAC00) \uBCF4\uB294 \uAC83`, p2(lens.theirLens))}
    ${block("\uD1B5\uC5ED\uD558\uBA74", v2(lens.translated, "lg"), "background:#fef3c7")}
    ${lens.experiment ? block("\uD55C \uBC88 \uD574\uBCFC \uC2E4\uD5D8", p2(lens.experiment), "background:#dcfce7") : ""}
    ${((_a = day == null ? void 0 : day.talk) == null ? void 0 : _a.topic) ? block("\uC624\uB298\uC758 \uB300\uD654 \uC8FC\uC81C", q2(day.talk.topic) + p2(`\uC790\uB9AC \u2014 ${day.talk.place || ""}`, true)) : ""}
    ${((_b = day == null ? void 0 : day.talk) == null ? void 0 : _b.mood) ? block("\uC624\uB298 \uC774 \uC0AC\uC774 \uACF5\uAE30", p2(day.talk.mood)) : ""}
    ${block("\uC774 \uC0AC\uC774 \uD55C \uAC00\uC9C0", p2(voice.fact))}
    ${acts([action("\uC798 \uB9DE\uB294 \uC810", "detail", 'data-key="chemi-fit"'), action("\uBD80\uB52A\uD788\uB294 \uC810", "detail", 'data-key="chemi-fight"')])}
    ${close}`;
  }
  function chemiTogether(app2) {
    var _a, _b;
    const s2 = pair(app2);
    if (!s2) return "";
    const { b: b2, together, cheats, closerCheats, closerPoint, origin } = s2;
    return `<h2>\uD568\uAED8\uD558\uBA74 \uC88B\uC740 \uC77C</h2>
    <p class="sub">\uB098 \xD7 ${es5(b2.name)} \xB7 \uC774 \uC0AC\uC774\uAC00 \uC0B4\uC544\uB098\uB294 \uC790\uB9AC</p>
    ${hand2("\uAC19\uC774 \uD560 \uAC8C \uC815\uD574\uC9C0\uBA74 \uAD00\uACC4\uAC00 \uD3B8\uD574\uC838\uC694")}
    ${block("\uAC19\uC774 \uD558\uBA74 \uC88B\uC740 \uAC83", v2(together))}
    ${block("\uC774\uB807\uAC8C \uB9D0\uD558\uBA74 \uD1B5\uD574\uC694", list(cheats))}
    ${closerPoint ? block("\uB354 \uAC00\uAE4C\uC6CC\uC9C0\uACE0 \uC2F6\uC744 \uB54C", v2(closerPoint) + list(closerCheats)) : ""}
    ${((origin == null ? void 0 : origin.fill) || []).length ? block("\uC11C\uB85C \uCC44\uC6CC\uC8FC\uB294 \uC790\uB9AC", list(origin.fill)) : ""}
    ${block("\uB9CC\uB098\uB294 \uC790\uB9AC", p2(((_a = s2.rem) == null ? void 0 : _a.place) || "") + p2(`\uD53C\uD560 \uAC83 \u2014 ${((_b = s2.rem) == null ? void 0 : _b.avoid) || ""}`, true))}
    ${acts([action("\uC624\uB298\uC758 \uC6B0\uB9AC", "detail", 'data-key="chemi-today"'), action("\uC798 \uB9DE\uB294 \uC810", "detail", 'data-key="chemi-fit"')])}
    ${close}`;
  }
  function chemiToday(app2) {
    const s2 = pair(app2);
    if (!s2) return "";
    const { pair: pr, b: b2, day, golden, rem } = s2;
    const between = (day == null ? void 0 : day.between) || {};
    const state = (day == null ? void 0 : day.state) || {};
    const talk = (day == null ? void 0 : day.talk) || {};
    return `<h2>\uC624\uB298\uC758 \uC6B0\uB9AC</h2>
    <p class="sub">${es5(b2.name)} \xD7 \uB098 \xB7 ${es5(todayLabel(app2.todayDate))} \xB7 ${pr.todayScore}\uC810</p>
    ${hand2(golden ? `\uACE8\uB4E0\uD0C0\uC784 ${golden}` : state.tip || "")}
    ${block("\uC624\uB298 \uB458 \uC0AC\uC774", `<div class="pd-num">${pr.todayScore}<i>\uC810</i></div>` + v2(between.head || "") + p2(between.bonds), "background:#dbeafe")}
    ${block("\uC624\uB298 \uC774 \uC0AC\uB78C \uCEE8\uB514\uC158", p2(state.line) + p2(state.tip, true))}
    ${block("\uC624\uB298 \uC870\uC2EC\uD560 \uAC83", p2(between.advice) + p2(`\uD53C\uD560 \uAC83 \u2014 ${between.avoid || ""}`, true), "background:#fee2e2")}
    ${talk.topic ? block("\uC624\uB298\uC758 \uB300\uD654 \uC8FC\uC81C", q2(talk.topic)) : ""}
    ${block("\uC624\uB298 \uC2E4\uC804 \uCC98\uBC29", list([(rem == null ? void 0 : rem.opener) ? `\uCCAB \uB9C8\uB514 \u2014 ${rem.opener}` : "", (rem == null ? void 0 : rem.action) ? `\uD574\uBCFC \uAC83 \u2014 ${rem.action}` : ""]) + ((rem == null ? void 0 : rem.place) ? p2(`\uC5B4\uC6B8\uB9AC\uB294 \uC790\uB9AC \u2014 ${rem.place}${talk.place && talk.place !== rem.place ? ` / \uB300\uD654\uB294 ${talk.place}` : ""}`, true) : ""))}
    ${pr.todayScore < 60 ? block("\uBC94\uC704\uB97C \uC881\uD600 \uB450\uBA74", p2(CALM.pair, true)) : ""}
    ${acts([action("\uC624\uB298 \uB300\uD654 \uC8FC\uC81C \uB354", "detail", 'data-key="chemi-topics"'), action("\uC0AC\uC8FC \uADFC\uAC70", "open-why", 'data-why="chemi-3"')])}
    ${close}`;
  }
  function chemiAction2(app2) {
    const s2 = pair(app2);
    if (!s2) return "";
    const { b: b2, cheats, action2, together, day, rem, point, fitPoint } = s2;
    const second = action2 || together || "";
    const verdict = (day == null ? void 0 : day.verdict) || "mixed";
    const tone = verdict === "caution" ? "\uC624\uB298\uC740 \uD55C \uBC88 \uB354 \uB450\uACE0 \uD558\uB294 \uCABD\uC774 \uC88B\uC544\uC694." : verdict === "smooth" ? "\uC624\uB298\uC740 \uBC14\uB85C \uD574\uBD10\uB3C4 \uC798 \uBD99\uC5B4\uC694." : "\uC624\uB298\uC740 \uC9E7\uAC8C \uD55C \uBC88\uB9CC \uD574\uBCF4\uC138\uC694.";
    return `<h2>\uCD94\uCC9C \uD589\uB3D9</h2>
    <p class="sub">\uB098 \xD7 ${es5(b2.name)} \xB7 \uC624\uB298 \uB450 \uBC88\uC9F8\uB85C \uD574\uBCFC \uAC83</p>
    ${hand2("\uB9D0\uBCF4\uB2E4 \uD589\uB3D9 \uD558\uB098\uAC00 \uC624\uB298\uC744 \uBC14\uAFD4\uC694")}
    ${block("\uC774 \uD589\uB3D9", v2(second || "\uC9E7\uAC8C \uD55C \uBC88 \uC548\uBD80\uB97C \uB098\uB220 \uBCF4\uC138\uC694"))}
    ${block("\uC65C \uC774 \uD589\uB3D9\uC778\uAC00", p2(fitPoint || point))}
    ${block("\uC624\uB298 \uC774\uB807\uAC8C \uD558\uBA74", p2(`${tone} ${(rem == null ? void 0 : rem.action) ? `\uAC19\uC774 \uD574\uBCFC \uAC83 \u2014 ${rem.action}` : ""}`.trim()))}
    ${block("\uB2E4\uC74C\uC5D0 \uB610 \uC4F8 \uC218 \uC788\uAC8C", p2(`\uC624\uB298 \uBC18\uC751\uC774 \uC5B4\uB560\uB294\uC9C0 \uD55C \uC904\uB9CC \uB0A8\uACA8 \uBCF4\uC138\uC694. ${es5(b2.name)} \uCABD\uC774 \uD3B8\uD574\uD558\uB294 \uC9C0\uC810\uC774 \uBCF4\uC774\uBA74 \uADF8\uAC8C \uC774 \uC0AC\uC774\uC758 \uADDC\uCE59\uC774 \uB3FC\uC694.`), "background:#fef3c7")}
    ${acts([action("\uC798 \uB9DE\uB294 \uC810", "detail", 'data-key="chemi-fit"'), action("\uC624\uB298\uC758 \uC6B0\uB9AC", "detail", 'data-key="chemi-today"')])}
    ${close}`;
  }
  function chemiTopics(app2) {
    var _a, _b, _c, _d;
    const s2 = pair(app2);
    if (!s2) return "";
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    const push = (label, t2) => {
      if (t2 && !seen.has(t2)) {
        seen.add(t2);
        out.push(`<div class="pd-row"><span class="pd-rk">${es5(label)}</span><span class="pd-rv">${es5(t2)}</span></div>`);
      }
    };
    push("\uC624\uB298", ((_b = (_a = s2.day) == null ? void 0 : _a.talk) == null ? void 0 : _b.topic) || "");
    SITUATIONS.forEach((sit) => {
      try {
        const t2 = talkOf(app2.pair, sit.key);
        push(sit.label, (t2 == null ? void 0 : t2.point) || "");
      } catch (e2) {
      }
    });
    return `<h2>\uB300\uD654 \uC8FC\uC81C</h2>
    <p class="sub">\uB098 \xD7 ${es5(s2.b.name)} \xB7 \uC624\uB298 \uAEBC\uB0B4\uAE30 \uC88B\uC740 \uB9D0</p>
    ${hand2("\uC9C8\uBB38 \uD558\uB098\uBA74 \uB300\uD654\uAC00 \uD480\uB824\uC694")}
    ${out.length ? `<div class="pd-rows">${out.join("")}</div>` : block("\uC544\uC9C1 \uC8FC\uC81C\uAC00 \uC5C6\uC5B4\uC694", p2("\uC0AC\uB78C\uC744 \uD55C \uBA85 \uB354 \uB123\uC73C\uBA74 \uB300\uD654 \uC8FC\uC81C\uAC00 \uC5F4\uB824\uC694."))}
    ${block("\uC624\uB298\uC758 \uC774 \uD55C \uB9C8\uB514", q2(((_d = (_c = s2.day) == null ? void 0 : _c.talk) == null ? void 0 : _d.topic) || s2.point || ""))}
    ${acts([action("\uC624\uB298\uC758 \uC6B0\uB9AC", "detail", 'data-key="chemi-today"')])}
    ${close}`;
  }
  function calDay(app2) {
    var _a, _b, _c, _d, _e2;
    const sel = app2.calendarDay;
    if (!sel) return "";
    const red = sel.level === "bad" || sel.level === "caution";
    const check = red ? (DAY_CHECK[sel.level === "bad" ? "bad" : "caution"] || [])[0] : "";
    return `<h2>${sel.month}\uC6D4 ${sel.day}\uC77C</h2>
    <p class="sub">${es5(sel.iljinLabel)} \xB7 ${es5(sel.levelWord)} \xB7 ${sel.score}\uC810</p>
    ${hand2(((_a = sel.decision) == null ? void 0 : _a.label) || "")}
    ${block("\uC774\uB0A0 \uD558\uB8E8", v2(sel.line) + p2(sel.relLine), red ? "background:#fee2e2" : "background:#fef3c7")}
    ${block("\uC774\uB0A0 \uACB0\uC815", v2(`${decMark5((_b = sel.decision) == null ? void 0 : _b.code)} ${((_c = sel.decision) == null ? void 0 : _c.label) || ""}`) + p2(`\uACC4\uC0B0\uC740 \uC77C\uC9C4 ${((_d = sel.iljin) == null ? void 0 : _d.stem) || ""}${((_e2 = sel.iljin) == null ? void 0 : _e2.branch) || ""}\uC77C\uACFC \uB0B4 \uC77C\uC8FC\uAC00 \uB9CC\uB098\uB294 \uBC29\uC2DD\uC73C\uB85C \uD588\uC5B4\uC694.`, true))}
    ${red ? block("\uC774\uB0A0 \uCC59\uAE38 \uAC83", list(DAY_CHECK[sel.level === "bad" ? "bad" : "caution"]) + p2(CALM.calendar, true)) : block("\uC774\uB0A0 \uC4F0\uBA74 \uC88B\uC740 \uAC83", p2("\uC88B\uC740 \uB0A0\uC740 \uBBF8\uB904\uB454 \uC77C\uC744 \uAEBC\uB0B4\uAE30 \uC88B\uC544\uC694. \uD655\uB2F5\uC740 \uADF8\uB0A0 \uC548\uC5D0 \uD558\uB294 \uCABD\uC774 \uC798 \uBD99\uC5B4\uC694."))}
    ${acts([action("12\uB2EC \uBCF4\uAE30", "year-sheet"), action("\uC0AC\uC8FC \uADFC\uAC70", "open-why", 'data-why="today-1"')])}
    ${close}`;
  }
  function calMonth(app2, month) {
    var _a, _b, _c;
    const chips = app2.yearChips || [];
    const mNo = Number(month) || ((_a = app2.calendar) == null ? void 0 : _a.month) || app2.todayDate.getMonth() + 1;
    const c2 = chips.find((x2) => x2.month === mNo);
    const y2 = (_c = (_b = app2.ui.month) == null ? void 0 : _b.y) != null ? _c : app2.todayDate.getFullYear();
    if (!c2) return "";
    return `<h2>${y2}\uB144 ${c2.month}\uC6D4</h2>
    <p class="sub">${es5(c2.pillar)} ${es5(c2.stemGod)} \xB7 ${es5(c2.word)} \xB7 ${c2.score}\uC810</p>
    ${hand2(c2.level === "good" ? "\uBBF8\uB904\uB454 \uAC78 \uAEBC\uB0B4\uAE30 \uC88B\uC740 \uB2EC" : "\uD55C \uBC15\uC790 \uB450\uACE0 \uAC00\uB294 \uB2EC")}
    ${block("\uC774\uB2EC \uC6B4\uC138", v2(`${c2.word} \u2014 ${c2.pillar} ${c2.stemGod}`) + p2(c2.level === "good" ? "\uC0C8\uB85C \uC2DC\uC791\uD558\uB294 \uCABD\uC774 \uC798 \uBD99\uC5B4\uC694. \uC0AC\uB78C \uB9CC\uB098\uB294 \uC790\uB9AC\uB3C4 \uC774 \uB2EC\uC774 \uC88B\uC544\uC694." : "\uD06C\uAC8C \uBC8C\uC774\uAE30\uBCF4\uB2E4 \uC9C0\uD0A4\uB294 \uCABD\uC774 \uD3B8\uD574\uC694. \uD655\uB2F5\uC740 \uD558\uB8E8 \uB450\uACE0 \uD558\uB294 \uAC8C \uC548\uC804\uD574\uC694."))}
    ${block("\uC774\uB2EC \uACC4\uC0B0", rows([["\uB2EC \uAE30\uB465", `${c2.pillar} ${c2.stemGod}`], ["\uC810\uC218", `${c2.score}\uC810`], ["\uD3C9\uAC00", c2.word]]))}
    ${acts([action("\uC774 \uB2EC \uB2EC\uB825 \uC5F4\uAE30", "jump-month", `data-month="${c2.month}"`), action("12\uB2EC \uBCF4\uAE30", "year-sheet")])}
    ${close}`;
  }
  var VIEWS = {
    "today-energy": todayEnergy,
    "today-areas": todayAreas,
    "today-caution": todayCaution,
    "today-lucky": todayLucky,
    "today-quote": todayQuote,
    "today-people": todayPeople,
    "today-work": todayWork,
    "today-body": todayBody,
    "me-ilju": meIlju,
    "me-daystem": meDaystem,
    "me-nickname": meNickname,
    "me-element": meElement,
    "me-strong": meStrong,
    "me-weak": meWeak,
    "me-fit": meFit,
    "me-fill": meFill,
    "me-daeun": meDaeun,
    "me-year": meYear,
    "me-basic": meBasic,
    "chemi-us": chemiUs,
    "chemi-score": chemiScore,
    "chemi-fit": chemiFit,
    "chemi-fight": chemiFight,
    "chemi-talk": chemiTalk,
    "chemi-together": chemiTogether,
    "chemi-today": chemiToday,
    "chemi-action2": chemiAction2,
    "chemi-topics": chemiTopics,
    "cal-month": calMonth
  };
  function paperDetailHtml(app2, key, arg = "") {
    if (key === "cal-day") return calDay(app2, arg);
    const fn = VIEWS[key];
    if (!fn) return "";
    return fn(app2, arg);
  }

  // src/main.js
  var KEY = "chemitalk.v1";
  var PREVIEW_ID = "preview";
  var CHECK_KEY = "chemitalk.checks.v1";
  var THEME_KEY = "chemitalk.theme";
  var EMPTY = { me: null, people: [], lastPair: null };
  function isoOf2(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  }
  function loadChecks() {
    try {
      const saved = JSON.parse(localStorage.getItem(CHECK_KEY));
      if (saved && saved.date === isoOf2(/* @__PURE__ */ new Date()) && saved.done) return saved.done;
    } catch (e2) {
    }
    return {};
  }
  function saveChecks(done) {
    try {
      localStorage.setItem(CHECK_KEY, JSON.stringify({ date: isoOf2(/* @__PURE__ */ new Date()), done }));
    } catch (e2) {
    }
  }
  function loadTheme() {
    try {
      localStorage.removeItem(THEME_KEY);
    } catch (e2) {
    }
    return "light";
  }
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#141310" : "#ffffff");
  }
  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY));
      if (!raw || typeof raw !== "object") return { ...EMPTY };
      const st2 = { ...EMPTY, ...raw, people: Array.isArray(raw.people) ? raw.people : [] };
      if (!st2.lastPair && raw.lastPersonId) st2.lastPair = { aId: "me", bId: raw.lastPersonId };
      if (st2.me && "mbti" in st2.me) delete st2.me.mbti;
      st2.people = st2.people.map((p3) => {
        const c2 = { ...p3 };
        delete c2.mbti;
        return c2;
      });
      return st2;
    } catch (e2) {
      return { ...EMPTY };
    }
  }
  var app = {
    state: loadState(),
    ui: {
      situation: "usual",
      pairMode: "work",
      accOpen: false,
      selectMode: false,
      selected: [],
      groupIds: [],
      pillar: "day",
      theme: loadTheme(),
      month: null,
      selectedDate: null,
      rel: "all",
      pairOpen: false,
      formStep: 1,
      /* 홈 두 패널 — 오른쪽(케미)이 기본, 왼쪽은 내 사주 */
      homePanel: "chemi",
      /* 벤토 카드에서 펼쳐 둔 상세 — 탭마다 하나 (다시 그려도 열린 자리를 지킨다) */
      bentoOpen: {},
      /* 홈에서 아직 저장하지 않은 입력 — 두 패널이 같이 쓴다 */
      draft: null,
      draftPartner: null
    },
    tab: "home",
    checks: loadChecks(),
    checkDate: isoOf2(/* @__PURE__ */ new Date()),
    todayDataUrl: null,
    todayDate: /* @__PURE__ */ new Date(),
    today: computeTodayIljin(/* @__PURE__ */ new Date()),
    me: null,
    /* 예시(김대리·하은)는 저장하지 않는 미리보기 — 내 사람 목록·함께한 수·최적 파트너에서 빠진다 */
    previewPerson: null,
    self: null,
    flow: null,
    sajuDetail: null,
    todayFortune: null,
    todayHub: null,
    people: [],
    scores: {},
    pair: null,
    group: null,
    daily: null,
    invite: null,
    invitePair: null,
    shareDataUrl: null,
    selfDataUrl: null,
    calendar: null,
    calendarDay: null,
    yearChips: [],
    wellbeing: null,
    dailyWellbeing: null,
    bestPartner: null
  };
  var sajuCache = /* @__PURE__ */ new Map();
  function decorate(p3) {
    const solarBirth = solarOf(p3) || p3.birth;
    const key = `${solarBirth}|${p3.time || ""}|${p3.gender || "F"}`;
    let base2 = sajuCache.get(key);
    if (!base2) {
      const saju = computeSaju({ birth: solarBirth, time: p3.time, gender: p3.gender });
      const advanced = computeAdvanced({ birth: solarBirth, time: p3.time, gender: p3.gender });
      base2 = { ...saju, advanced };
      sajuCache.set(key, base2);
    }
    return { ...base2, id: p3.id, name: p3.name, preset: p3.preset || null, raw: p3 };
  }
  var monthCache = /* @__PURE__ */ new Map();
  var yearChipCache = /* @__PURE__ */ new Map();
  function save() {
    localStorage.setItem(KEY, JSON.stringify(app.state));
  }
  function uid() {
    return `p${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  }
  function track(name, params = {}) {
    try {
      if (typeof window !== "undefined" && typeof window.gtag === "function") window.gtag("event", name, params);
    } catch (e2) {
    }
  }
  function readEntryParams() {
    try {
      const q3 = new URLSearchParams(location.search);
      const rawMode = String(q3.get("mode") || "").toLowerCase();
      const rawRel = String(q3.get("rel") || "").trim().toLowerCase();
      const REL_MAP = {
        couple: "\uC5F0\uC778",
        love: "\uC5F0\uC778",
        \uC5F0\uC778: "\uC5F0\uC778",
        work: "\uB3D9\uB8CC",
        coworker: "\uB3D9\uB8CC",
        colleague: "\uB3D9\uB8CC",
        \uB3D9\uB8CC: "\uB3D9\uB8CC",
        friend: "\uCE5C\uAD6C",
        \uCE5C\uAD6C: "\uCE5C\uAD6C"
      };
      return {
        mode: rawMode === "me" ? "me" : rawMode === "chemi" ? "chemi" : "",
        rel: REL_MAP[rawRel] || ""
      };
    } catch (e2) {
      return { mode: "", rel: "" };
    }
  }
  function previewMeRaw(prefix) {
    const el2 = document.getElementById(`${prefix}-birth`);
    if (el2) {
      const p3 = readPerson(prefix);
      if (!p3.birth) return null;
      return { ...p3, name: p3.name || "\uB098" };
    }
    const me2 = app.state.me;
    if (me2 == null ? void 0 : me2.birth) return { ...me2, name: me2.name || "\uB098" };
    return null;
  }
  function previewPartnerRaw() {
    var _a, _b, _c, _d;
    const el2 = document.getElementById("hp-birth");
    if (el2) {
      const p3 = readPerson("hp");
      if (!p3.birth) return null;
      return { ...p3, name: p3.name || "\uC0C1\uB300", relation: p3.relation || ((_a = app.ui.draftPartner) == null ? void 0 : _a.relation) || "\uCE5C\uAD6C" };
    }
    const id = (_b = app.state.lastPair) == null ? void 0 : _b.bId;
    const saved = id && app.state.people.find((x2) => x2.id === id) || app.state.people[app.state.people.length - 1];
    if (saved == null ? void 0 : saved.birth) return { ...saved, name: saved.name || "\uC0C1\uB300", relation: (_d = (_c = app.ui.draftPartner) == null ? void 0 : _c.relation) != null ? _d : saved.relation };
    return null;
  }
  function previewMeInfo(raw) {
    if (!raw || !raw.birth) return null;
    if (raw.cal === "lunar" && !bridge()) return null;
    try {
      const person = decorate({
        id: "preview-me",
        name: raw.name || "\uB098",
        birth: raw.birth,
        time: raw.time || "",
        gender: raw.gender || "F",
        cal: raw.cal === "lunar" ? "lunar" : "solar",
        leap: Boolean(raw.leap),
        raw: { ...raw }
      });
      const self = buildSelfReport(person, app.today);
      const fortune = buildToday(person, app.today, self.balance, app.todayDate);
      const hub = buildTodayHub(person, app.today, self, null, fortune, app.todayDate);
      return { score: hub.score, line: hub.summary.headline || hub.summary.line };
    } catch (e2) {
      return null;
    }
  }
  function previewChemiInfo(meRaw, partnerRaw) {
    var _a, _b, _c;
    if (!meRaw || !partnerRaw || !meRaw.birth || !partnerRaw.birth) return null;
    if ((meRaw.cal === "lunar" || partnerRaw.cal === "lunar") && !bridge()) return null;
    try {
      const a2 = decorate({
        id: "preview-me",
        name: meRaw.name || "\uB098",
        birth: meRaw.birth,
        time: meRaw.time || "",
        gender: meRaw.gender || "F",
        cal: meRaw.cal === "lunar" ? "lunar" : "solar",
        leap: Boolean(meRaw.leap),
        raw: { ...meRaw }
      });
      const b2 = decorate({
        id: "preview-you",
        name: partnerRaw.name || "\uC0C1\uB300",
        birth: partnerRaw.birth,
        time: partnerRaw.time || "",
        gender: partnerRaw.gender || "F",
        cal: partnerRaw.cal === "lunar" ? "lunar" : "solar",
        leap: Boolean(partnerRaw.leap),
        raw: { ...partnerRaw }
      });
      const pair2 = analyzePair(a2, b2, app.today);
      const day = todayPairView(pair2, app.today, pairGolden(pair2, app.today).label);
      return {
        title: `${a2.name} \xD7 ${b2.name}`,
        score: pair2.todayScore,
        line: ((_a = day.between) == null ? void 0 : _a.head) || ((_b = day.between) == null ? void 0 : _b.advice) || ((_c = pair2.todayBand) == null ? void 0 : _c.line) || ""
      };
    } catch (e2) {
      return null;
    }
  }
  function refreshHomePreview() {
    const meBox = document.getElementById("home-pv-me");
    if (meBox) meBox.innerHTML = homePreviewInner("me", previewMeInfo(previewMeRaw("hm")));
    const chBox = document.getElementById("home-pv-chemi");
    if (chBox) chBox.innerHTML = homePreviewInner("chemi", previewChemiInfo(previewMeRaw("hc"), previewPartnerRaw()));
  }
  var previewTimer = 0;
  function scheduleHomePreview() {
    if (!document.getElementById("pt-v-home")) return;
    clearTimeout(previewTimer);
    previewTimer = setTimeout(refreshHomePreview, 180);
  }
  function derive() {
    var _a, _b;
    app.todayDate = /* @__PURE__ */ new Date();
    app.today = computeTodayIljin(app.todayDate);
    app.me = ((_a = app.state.me) == null ? void 0 : _a.birth) ? decorate({ ...app.state.me, id: "me", name: app.state.me.name || "\uB098" }) : null;
    app.self = app.me ? buildSelfReport(app.me, app.today) : null;
    app.flow = app.me ? computeFlow(app.me, app.todayDate) : null;
    app.sajuDetail = app.me && app.flow ? buildSajuDetail(app.me, app.flow, app.me.advanced) : null;
    app.wellbeing = app.me ? buildWellbeing(app.me, app.me.advanced, app.today, app.todayDate) : null;
    app.dailyWellbeing = app.wellbeing;
    app.todayFortune = app.me && app.self ? buildToday(app.me, app.today, app.self.balance, app.todayDate) : null;
    app.people = app.state.people.filter((p3) => p3.birth).map(decorate);
    app.previewPerson = ((_b = app.ui.preview) == null ? void 0 : _b.birth) ? decorate({ ...app.ui.preview, id: PREVIEW_ID }) : null;
    app.scores = {};
    if (app.me) {
      app.people.forEach((p3) => {
        app.scores[p3.id] = { score: analyzePair(app.me, p3, app.today).todayScore };
      });
      if (app.previewPerson) app.scores[PREVIEW_ID] = { score: analyzePair(app.me, app.previewPerson, app.today).todayScore };
      app.daily = dailyMatches(app.me, app.people, app.today);
      app.bestPartner = bestPartner(app.me, app.people, app.today);
    } else {
      app.daily = null;
      app.bestPartner = null;
    }
    if (app.checkDate !== isoOf2(app.todayDate)) {
      app.checkDate = isoOf2(app.todayDate);
      app.checks = loadChecks();
    }
    app.todayHub = app.me && app.self ? buildTodayHub(app.me, app.today, app.self, app.daily, app.todayFortune, app.todayDate) : null;
    if (app.me) {
      if (!app.ui.month) app.ui.month = { y: app.todayDate.getFullYear(), m: app.todayDate.getMonth() + 1 };
      if (!app.ui.selectedDate) app.ui.selectedDate = isoOf2(app.todayDate);
      const { y: y2, m: m2 } = app.ui.month;
      const ck = `${app.me.key}|${y2}-${m2}`;
      if (!monthCache.has(ck)) monthCache.set(ck, buildMonth(app.me, y2, m2));
      app.calendar = monthCache.get(ck);
      const dayIso = app.ui.selectedDate;
      const [sy, sm, sd] = dayIso.split("-").map(Number);
      app.calendarDay = dayOf(app.me, new Date(sy, sm - 1, sd));
      const yk = `${app.me.key}|${y2}`;
      if (!yearChipCache.has(yk)) yearChipCache.set(yk, buildYearChips(app.me, y2));
      app.yearChips = yearChipCache.get(yk);
    } else {
      app.calendar = null;
      app.calendarDay = null;
      app.yearChips = [];
    }
    let lp = app.state.lastPair;
    if (!lp && app.me && app.people[0]) {
      lp = { aId: "me", bId: app.people[0].id };
      app.state.lastPair = lp;
    }
    if (app.me && (lp == null ? void 0 : lp.bId)) {
      const aRaw = lp.aId === "me" ? app.me : app.people.find((p3) => p3.id === lp.aId);
      const bRaw = lp.bId === PREVIEW_ID ? app.previewPerson : app.people.find((p3) => p3.id === lp.bId);
      app.pair = aRaw && bRaw ? analyzePair(aRaw, bRaw, app.today) : null;
    } else {
      app.pair = null;
    }
    if (!app.pair && app.me && app.people[0]) {
      app.state.lastPair = { aId: "me", bId: app.people[0].id };
      app.pair = analyzePair(app.me, app.people[0], app.today);
    }
    if (app.me && app.ui.groupIds.length) {
      const members = app.ui.groupIds.map((id) => app.people.find((p3) => p3.id === id)).filter(Boolean);
      app.group = members.length >= 2 ? analyzeGroup(app.me, members, app.today) : null;
    } else {
      app.group = null;
    }
  }
  var HASH_TABS = ["home", "today", "me", "todaychemi", "chemi"];
  var TAB_ALIAS = { calendar: "today", start: "home" };
  var PAIR_TABS2 = ["todaychemi", "chemi"];
  function normTab(tab) {
    const t2 = TAB_ALIAS[tab] || tab;
    return HASH_TABS.includes(t2) ? t2 : "home";
  }
  var sheetPushed = false;
  var sheetOpen = false;
  var suppressPop = false;
  var pendingAfterPop = null;
  function hashFor(tab, pairId) {
    if (tab === "input") return "#input";
    const t2 = normTab(tab);
    if (PAIR_TABS2.includes(t2) && pairId) return `#${t2}/${pairId}`;
    return `#${t2}`;
  }
  function readHash() {
    const raw = String(location.hash || "").replace(/^#\/?/, "");
    const [path, query] = raw.split("?");
    const seg = String(path || "").split("/").filter(Boolean);
    const qs = new URLSearchParams(query || "");
    return { tab: seg[0] || "", pairId: seg[1] || qs.get("id") || "" };
  }
  function writeHash(hash, replace = false) {
    if (location.hash === hash) return;
    try {
      if (replace) history.replaceState({}, "", hash);
      else history.pushState({}, "", hash);
    } catch (e2) {
    }
  }
  function applyTabState(tab, pairId) {
    var _a, _b;
    const toastEl = document.getElementById("toast");
    if (toastEl) {
      toastEl.textContent = "";
      toastEl.classList.remove("on");
    }
    app.tab = normTab(tab);
    app.ui.groupIds = [];
    app.ui.selectMode = false;
    app.ui.selected = [];
    app.ui.bentoOpen = {};
    if (PAIR_TABS2.includes(app.tab)) {
      const pid = pairId === "people" ? "" : pairId;
      const picked = pid === PREVIEW_ID ? ((_a = app.ui.preview) == null ? void 0 : _a.birth) ? { id: PREVIEW_ID } : null : pid ? app.state.people.find((p3) => p3.id === pid) : null;
      const lastId = (_b = app.state.lastPair) == null ? void 0 : _b.bId;
      const fallback = picked || (lastId ? app.state.people.find((p3) => p3.id === lastId) : null) || app.state.people[0] || null;
      if (fallback) {
        app.state.lastPair = { aId: "me", bId: fallback.id };
        app.ui.pairOpen = true;
        save();
      } else {
        app.ui.pairOpen = false;
      }
    } else {
      app.ui.pairOpen = false;
    }
    if (!(PAIR_TABS2.includes(app.tab) && pairId === PREVIEW_ID)) app.ui.preview = null;
  }
  function navigate(tab, pairId = "", opts = {}) {
    var _a;
    const isInput = tab === "input";
    if (!((_a = app.state.me) == null ? void 0 : _a.birth) && tab !== "home" && !isInput && !app.invite) {
      toast("\uC0DD\uC77C\uC744 \uBA3C\uC800 \uB123\uC5B4\uC8FC\uC138\uC694");
      applyTabState("home");
      writeHash("#home", opts.replace === true);
      render();
      return;
    }
    applyTabState(isInput ? "todaychemi" : tab, pairId);
    if (app.tab === "today") track("view_today", { via: "navigate" });
    else if (app.tab === "me") track("view_me_saju", { via: "navigate" });
    else if (app.tab === "todaychemi") track("view_today_chemi", { via: "navigate" });
    else if (app.tab === "chemi") track("view_chemi", { via: "navigate" });
    if (app.tab === "home") app.ui.homePanel = "chemi";
    if (!app.ui.paperPage) app.ui.paperPage = {};
    if (app.tab === "home") app.ui.paperPage = {};
    else app.ui.paperPage[app.tab] = 0;
    writeHash(hashFor(tab, pairId), opts.replace === true);
    render();
    if (isInput && !app.invite) openSheet(sheetAddPersonHtml(), { push: false });
  }
  function syncFromHash() {
    var _a;
    if (app.invite) return;
    if (!((_a = app.state.me) == null ? void 0 : _a.birth)) {
      applyTabState("home");
      writeHash("#home", true);
      render();
      return;
    }
    const route = readHash();
    const tab = route.tab === "input" ? "todaychemi" : route.tab;
    applyTabState(tab, route.pairId);
    render();
    if (route.tab === "input") openSheet(sheetAddPersonHtml(), { push: false });
  }
  window.addEventListener("popstate", () => {
    if (suppressPop) {
      suppressPop = false;
      const next = pendingAfterPop;
      pendingAfterPop = null;
      if (next) navigate(next.tab, next.pairId, { replace: true });
      return;
    }
    if (sheetPushed || sheetOpen) {
      sheetPushed = false;
      closeSheetDom();
      return;
    }
    syncFromHash();
  });
  function currentView() {
    if (app.invite) return renderInvitePaper(app);
    return renderApp(app);
  }
  function animatePage(pageEl) {
    if (!pageEl) return;
    const reduce = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    pageEl.querySelectorAll("[data-count]").forEach((el2) => {
      if (el2.dataset.done === "1") return;
      el2.dataset.done = "1";
      const target = Number(el2.dataset.count);
      const textNode = el2.childNodes[0];
      if (!Number.isFinite(target) || !textNode || textNode.nodeType !== 3) return;
      if (reduce) {
        textNode.nodeValue = String(target);
        return;
      }
      const t0 = performance.now();
      const tick = (t2) => {
        const p3 = Math.min(1, (t2 - t0) / 540);
        const e2 = 1 - Math.pow(1 - p3, 3);
        textNode.nodeValue = String(Math.round(target * e2));
        if (p3 < 1) requestAnimationFrame(tick);
        else textNode.nodeValue = String(target);
      };
      requestAnimationFrame(tick);
    });
  }
  function bentoRoot(el2) {
    return el2.closest("[data-bento-page]");
  }
  function scrollToBento(box, root) {
    if (!box || !root) return;
    const barTop = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--bar-top")) || 54;
    const top = box.getBoundingClientRect().top - root.getBoundingClientRect().top + root.scrollTop;
    root.scrollTo({ top: Math.max(0, top - barTop - 6), behavior: "smooth" });
  }
  function bentoApply(root, key) {
    if (!root) return;
    const tab = root.dataset.bentoPage || "";
    root.dataset.open = key || "";
    if (!app.ui.bentoOpen) app.ui.bentoOpen = {};
    if (key) app.ui.bentoOpen[tab] = key;
    else delete app.ui.bentoOpen[tab];
    root.querySelectorAll("[data-bento]").forEach((c2) => {
      const on = Boolean(key) && c2.dataset.bento === key;
      c2.classList.toggle("is-open", on);
    });
    root.querySelectorAll("[data-bento-sec]").forEach((box) => {
      box.classList.toggle("is-open", Boolean(key) && box.dataset.bentoSec === key);
    });
    root.classList.toggle("has-detail", Boolean(key));
  }
  function toggleBento(el2) {
    const root = bentoRoot(el2);
    if (!root) return;
    const key = el2.dataset.bento || "";
    const next = root.dataset.open === key ? "" : key;
    bentoApply(root, next);
    if (next) {
      const box = root.querySelector(`[data-bento-sec="${next}"]`);
      if (box) requestAnimationFrame(() => scrollToBento(box, root));
    } else {
      root.scrollTo({ top: 0, behavior: "smooth" });
    }
  }
  function render(opts = {}) {
    derive();
    const root = document.getElementById("app");
    const prev = root.querySelector(".feed");
    const keep = opts.keep === true && prev;
    const active = keep ? prev.querySelector(".page.is-active") : null;
    const keepIdx = active ? Number(active.dataset.idx) : 0;
    const prevBento = root.querySelector(".bento");
    const keepBento = opts.keep === true && prevBento ? { top: prevBento.scrollTop, page: prevBento.dataset.bentoPage || "" } : null;
    root.innerHTML = currentView();
    mountPaper(app);
    if (app.tab === "home" && !app.invite) refreshHomePreview();
    const next = root.querySelector(".feed");
    if (next) {
      const target = keep && keepIdx ? next.querySelector(`[data-idx="${keepIdx}"]`) : null;
      next.scrollTop = target ? target.offsetTop : 0;
    }
    const bento = root.querySelector(".bento");
    if (bento && keepBento && (bento.dataset.bentoPage || "") === keepBento.page) {
      bento.scrollTop = keepBento.top;
    }
    window.scrollTo(0, 0);
  }
  function readPerson(prefix) {
    var _a, _b, _c, _d;
    const name = (((_a = document.getElementById(`${prefix}-name`)) == null ? void 0 : _a.value) || "").trim();
    const birthRaw = ((_b = document.getElementById(`${prefix}-birth`)) == null ? void 0 : _b.value) || "";
    const timeEl = document.getElementById(`${prefix}-time`);
    const timeRaw = timeEl && !timeEl.disabled ? timeEl.value : "";
    const ampmEl = document.getElementById(`${prefix}-ampm`);
    const ampm = (ampmEl == null ? void 0 : ampmEl.value) === "PM" ? "PM" : "AM";
    const genderEl = document.getElementById(`${prefix}-gender`);
    const relationEl = document.getElementById(`${prefix}-relation`);
    const gender = genderEl ? genderEl.value : "F";
    const relation = relationEl ? relationEl.value : "\uCE5C\uAD6C";
    const cal = ((_c = document.getElementById(`${prefix}-cal`)) == null ? void 0 : _c.value) === "lunar" ? "lunar" : "solar";
    const leap = cal === "lunar" && ((_d = document.getElementById(`${prefix}-leap`)) == null ? void 0 : _d.value) === "1";
    return {
      name,
      birth: parseBirth(birthRaw),
      birthRaw,
      time: parseTime(timeRaw, ampm),
      timeRaw,
      ampm,
      hasAmpm: Boolean(ampmEl),
      gender,
      relation,
      cal,
      leap
    };
  }
  function timeConflict(p3) {
    if (!p3.hasAmpm || !p3.timeRaw) return null;
    const digits = String(p3.timeRaw).replace(/\D/g, "");
    let hh = null;
    if (p3.timeRaw.includes(":")) hh = Number(p3.timeRaw.split(":")[0].replace(/\D/g, ""));
    else if (digits.length >= 3) hh = Number(digits.slice(0, digits.length - 2));
    if (!Number.isFinite(hh)) return null;
    if (p3.ampm === "AM" && hh >= 13) return `\uC624\uC804\uC73C\uB85C \uACE0\uB974\uC168\uB294\uB370 ${hh}\uC2DC\uB294 \uC624\uD6C4\uC608\uC694 \xB7 \uC624\uD6C4\uB85C \uBC14\uAFB8\uAC70\uB098 ${hh - 12}\uC2DC\uB85C \uACE0\uCCD0 \uC8FC\uC138\uC694`;
    if (p3.ampm === "PM" && hh === 12) return null;
    return null;
  }
  function isFutureBirth(p3) {
    const solar = p3.cal === "lunar" ? solarOf(p3) || p3.birth : p3.birth;
    if (!solar) return false;
    return solar > isoOf2(/* @__PURE__ */ new Date());
  }
  function validatePerson(p3, { needName = true, needRelation = false, who = "\uB0B4" } = {}) {
    if (needName && !p3.name) return `${who} \uC774\uB984(\uBCC4\uBA85)\uC744 \uB123\uC5B4\uC8FC\uC138\uC694`;
    if (!p3.birth) {
      if (p3.birthRaw) return `${who} \uC0DD\uC77C\uC744 \uB2E4\uC2DC \uD655\uC778\uD574 \uC8FC\uC138\uC694 (\uC608: 1992.05.14)`;
      return `${who} \uC0DD\uC77C\uC744 \uB123\uC5B4\uC8FC\uC138\uC694`;
    }
    const y2 = Number(p3.birth.slice(0, 4));
    if (!(y2 >= 1900 && y2 <= 2099)) return `${who} \uC0DD\uC77C\uC744 \uB2E4\uC2DC \uD655\uC778\uD574 \uC8FC\uC138\uC694 (1900~2099\uB144)`;
    if (p3.cal === "lunar") {
      const err = lunarError(p3);
      if (err) return err;
    }
    if (isFutureBirth(p3)) return "\uBBF8\uB798 \uB0A0\uC9DC\uB294 \uC785\uB825\uD560 \uC218 \uC5C6\uC5B4\uC694";
    if (p3.timeRaw && !p3.time) return `${who} \uC2DC\uAC04\uC744 \uB2E4\uC2DC \uD655\uC778\uD574 \uC8FC\uC138\uC694 (\uC608: 09:30)`;
    const conflict = timeConflict(p3);
    if (conflict) return conflict;
    if (!p3.gender) return `${who} \uC131\uBCC4\uC744 \uACE8\uB77C\uC8FC\uC138\uC694`;
    if (needRelation && !p3.relation) return `${who} \uAD00\uACC4\uB97C \uACE8\uB77C\uC8FC\uC138\uC694`;
    return null;
  }
  async function ensureLunar(p3) {
    if ((p3 == null ? void 0 : p3.cal) !== "lunar" || bridge()) return true;
    try {
      await loadLunar();
      return true;
    } catch (e2) {
      toast("\uC74C\uB825 \uACC4\uC0B0\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694 \xB7 \uC5F0\uACB0\uC744 \uD655\uC778\uD558\uACE0 \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694", { ms: 3e3 });
      return false;
    }
  }
  function updateBirthNote(prefix) {
    var _a, _b, _c;
    const noteEl = document.getElementById(`${prefix}-cal-note`);
    if (!noteEl) return;
    const p3 = {
      birth: parseBirth(((_a = document.getElementById(`${prefix}-birth`)) == null ? void 0 : _a.value) || ""),
      cal: ((_b = document.getElementById(`${prefix}-cal`)) == null ? void 0 : _b.value) === "lunar" ? "lunar" : "solar",
      leap: ((_c = document.getElementById(`${prefix}-leap`)) == null ? void 0 : _c.value) === "1"
    };
    const txt = p3.cal === "lunar" ? lunarNote(p3) : "";
    noteEl.textContent = txt;
    noteEl.classList.toggle("hidden", !txt);
  }
  function setCalendar(prefix, cal, leap) {
    const calEl = document.getElementById(`${prefix}-cal`);
    if (calEl) calEl.value = cal;
    const leapEl = document.getElementById(`${prefix}-leap`);
    if (leapEl) leapEl.value = leap ? "1" : "0";
    const seg = document.querySelector(`[data-seg="${prefix}-cal"]`);
    if (seg) seg.querySelectorAll("button").forEach((b2) => b2.classList.toggle("on", b2.dataset.value === cal));
    const leapSeg = document.querySelector(`[data-leap-seg="${prefix}"]`);
    if (leapSeg) {
      leapSeg.hidden = cal !== "lunar";
      leapSeg.querySelectorAll("button").forEach((b2) => b2.classList.toggle("on", b2.dataset.value === "1" === Boolean(leap)));
    }
    const label = document.querySelector(`[data-birth-field="${prefix}"] [data-cal-label]`);
    if (label) label.textContent = cal === "lunar" ? "\uC74C\uB825 \uC0DD\uB144\uC6D4\uC77C" : "\uC0DD\uB144\uC6D4\uC77C";
    updateBirthNote(prefix);
  }
  var ICON_X = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 2.5 L11.5 11.5 M11.5 2.5 L2.5 11.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  var sheetOpener = null;
  function openSheet(html, opts = {}) {
    const root = document.getElementById("sheet-root");
    sheetOpener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    root.innerHTML = `<div class="sheet-wrap on"><div class="sheet-back" data-act="close-sheet"></div><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title"><button type="button" class="sheet-x" data-act="close-sheet" aria-label="\uB2EB\uAE30">${ICON_X}</button><div class="sheet-grip" aria-hidden="true"></div><div class="sh-kicker" aria-hidden="true">SAJU-CHEMI \xB7 \uC885\uC774 \uD55C \uC7A5</div>${html}</div></div>`;
    const sheet = root.querySelector(".sheet");
    const title = sheet == null ? void 0 : sheet.querySelector("h2");
    if (title) {
      if (!title.id) title.id = "sheet-title";
      title.setAttribute("tabindex", "-1");
    }
    document.body.style.overflow = "hidden";
    sheetOpen = true;
    if (opts.push !== false && !sheetPushed) {
      sheetPushed = true;
      try {
        history.pushState({ sheet: 1 }, "", location.hash || "#today");
      } catch (e2) {
      }
    }
    setTimeout(() => {
      const first = sheet == null ? void 0 : sheet.querySelector('input:not([type="hidden"]):not([disabled]), textarea, select');
      if (first && opts.focusField !== false) first.focus({ preventScroll: true });
      else if (title) title.focus({ preventScroll: true });
    }, 60);
  }
  function closeSheetDom() {
    const root = document.getElementById("sheet-root");
    const hadSheet = Boolean(root.querySelector(".sheet-wrap.on"));
    root.innerHTML = "";
    document.body.style.overflow = "";
    sheetOpen = false;
    if (hadSheet) {
      const back = sheetOpener;
      sheetOpener = null;
      if (back && document.contains(back)) setTimeout(() => {
        try {
          back.focus({ preventScroll: true });
        } catch (e2) {
        }
      }, 20);
    }
  }
  document.addEventListener("keydown", (ev) => {
    if (ev.key !== "Escape") return;
    if (!document.querySelector("#sheet-root .sheet-wrap.on")) return;
    ev.preventDefault();
    closeSheet();
  });
  function closeSheet() {
    if (sheetPushed) {
      sheetPushed = false;
      suppressPop = true;
      try {
        history.back();
      } catch (e2) {
      }
    }
    closeSheetDom();
  }
  function closeSheetTo(tab, pairId = "") {
    if (!sheetPushed) {
      closeSheetDom();
      navigate(tab, pairId, { replace: true });
      return;
    }
    pendingAfterPop = { tab, pairId };
    closeSheet();
  }
  var FORM_PREFIX = { "form-start": "me", "form-add-person": "np", "form-edit-person": "ep", "form-edit-me": "em" };
  function FormStepEl(form) {
    return form ? form.querySelector("[data-fstep]") : null;
  }
  function formStepMax(form) {
    return Math.min(6, Math.max(1, Number(form == null ? void 0 : form.dataset.steps) || 3));
  }
  function stepPrefix(form, step) {
    if (!form) return "";
    if (form.id === "form-start-pair") return Number(step) <= 3 ? "me" : "np";
    return FORM_PREFIX[form.id] || "";
  }
  function setFormStep(form, n2) {
    if (!form || !FormStepEl(form)) return;
    const max = formStepMax(form);
    const step = Math.min(max, Math.max(1, Number(n2) || 1));
    form.dataset.step = String(step);
    form.querySelectorAll("[data-fstep]").forEach((el2) => {
      el2.hidden = Number(el2.dataset.fstep) !== step;
    });
    const sub = (step - 1) % 3 + 1;
    form.querySelectorAll("[data-step-pill]").forEach((el2) => {
      const i2 = Number(el2.dataset.stepPill);
      el2.classList.toggle("on", i2 === sub);
      el2.classList.toggle("done", i2 < sub);
    });
    const parts = Number(form.dataset.parts) || 1;
    const who = form.querySelector("[data-fwho-v]");
    if (who && parts > 1) {
      const per = Math.ceil(max / parts);
      const part = Math.min(parts, Math.ceil(step / per));
      who.textContent = part === 1 ? "\uB0B4 \uC815\uBCF4" : "\uC0C1\uB300 \uC815\uBCF4";
      const num = form.querySelector("[data-fwho-n]");
      if (num) num.textContent = `${part} / ${parts}`;
    }
    const back = form.querySelector('[data-act="step-back"]');
    const next = form.querySelector('[data-act="step-next"]');
    const subBtn = form.querySelector('[type="submit"]');
    if (back) {
      back.disabled = step === 1 && !form.dataset.entry;
      if (form.dataset.entry) back.textContent = step === 1 ? "\uCC98\uC74C\uC73C\uB85C" : "\uC774\uC804";
    }
    if (next) next.hidden = step === max;
    if (subBtn) subBtn.hidden = step !== max;
    app.ui.formStep = step;
    const focusEl = form.querySelector(`[data-fstep="${step}"] input:not([type="hidden"]):not(:disabled)`);
    if (focusEl) setTimeout(() => focusEl.focus({ preventScroll: true }), 40);
  }
  function clearFormError(form) {
    if (!form) return;
    form.querySelectorAll(".field-err").forEach((n2) => n2.remove());
    form.querySelectorAll(".inputwrap.err").forEach((n2) => n2.classList.remove("err"));
  }
  function formError(form, step, msg, anchorSel) {
    if (!form) return;
    const host = form.querySelector(`[data-fstep="${step}"]`) || form;
    clearFormError(form);
    const node = document.createElement("p");
    node.className = "field-err";
    node.setAttribute("role", "alert");
    node.textContent = msg;
    const anchor = anchorSel ? form.querySelector(anchorSel) : null;
    const field = anchor ? anchor.closest(".field") : null;
    (field || host).appendChild(node);
    const wrap = anchor ? anchor.closest(".inputwrap") : null;
    if (wrap) wrap.classList.add("err");
    node.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
  function showFormError(form, prefix, msg) {
    if (!form) {
      toast(msg);
      return;
    }
    let sub = 1;
    if (msg.includes("\uC0DD\uC77C") || msg.includes("\uBBF8\uB798") || msg.includes("\uC74C\uB825") || msg.includes("\uC724\uB2EC")) sub = 2;
    else if (msg.includes("\uC2DC\uAC04") || msg.includes("\uC624\uC804") || msg.includes("\uC624\uD6C4")) sub = 3;
    const step = form.id === "form-start-pair" && prefix === "np" ? sub + 3 : sub;
    const anchorSel = msg.includes("\uC131\uBCC4") ? `#${prefix}-gender` : msg.includes("\uAD00\uACC4") ? `#${prefix}-relation` : sub === 2 ? `#${prefix}-birth` : sub === 3 ? `#${prefix}-time` : `#${prefix}-name`;
    if (FormStepEl(form)) setFormStep(form, step);
    formError(form, step, msg, anchorSel);
  }
  function stepNext(form) {
    var _a, _b, _c;
    const step = Number(form.dataset.step) || 1;
    const prefix = stepPrefix(form, step);
    if (!prefix) return;
    const sub = (step - 1) % 3 + 1;
    const who = prefix === "me" || prefix === "em" || prefix === "hm" || prefix === "hc" || prefix === "iv" ? "\uB0B4" : "\uC0C1\uB300";
    const needsName = form.id === "form-add-person" || form.id === "form-start-pair" && prefix === "np";
    clearFormError(form);
    if (sub === 1) {
      const name = (((_a = document.getElementById(`${prefix}-name`)) == null ? void 0 : _a.value) || "").trim();
      if (needsName && !name) {
        formError(form, step, `${who} \uC774\uB984(\uBCC4\uBA85)\uC744 \uB123\uC5B4\uC8FC\uC138\uC694`, `#${prefix}-name`);
        return;
      }
      if (!((_b = document.getElementById(`${prefix}-gender`)) == null ? void 0 : _b.value)) {
        formError(form, step, `${who} \uC131\uBCC4\uC744 \uACE8\uB77C\uC8FC\uC138\uC694`, `#${prefix}-gender`);
        return;
      }
      if (needsName && !((_c = document.getElementById(`${prefix}-relation`)) == null ? void 0 : _c.value)) {
        formError(form, step, `${who} \uAD00\uACC4\uB97C \uACE8\uB77C\uC8FC\uC138\uC694`, `#${prefix}-relation`);
        return;
      }
    }
    if (sub === 2) {
      const p3 = readPerson(prefix);
      const check = validatePerson({ ...p3, name: p3.name || "\uC774\uB984" }, { needName: false, who });
      if (check) {
        formError(form, step, check, `#${prefix}-birth`);
        return;
      }
    }
    setFormStep(form, step + 1);
  }
  function sheetAddPersonHtml() {
    const invite = inviteLinkForMe();
    return `
    <h2>\uC0C1\uB300 \uCD94\uAC00</h2>
    <p class="sub">\uC774\uB984 \u2192 \uC0DD\uB144\uC6D4\uC77C \u2192 \uC2DC\uAC04 \uC21C\uC11C\uB85C \uB123\uC73C\uBA74 \uB3FC\uC694.</p>
    ${stepFormHtml({ id: "form-add-person", prefix: "np", person: {}, submitLabel: "\uC800\uC7A5\uD558\uACE0 \uCF00\uBBF8 \uBCF4\uAE30", step: 1, withRelation: true })}
    <div class="divider"></div>
    <p class="small muted" style="margin:0 0 10px">\uC0C1\uB300 \uC0DD\uC77C\uC744 \uBAA8\uB974\uBA74? \uB0B4 \uCD08\uB300 \uB9C1\uD06C\uB97C \uBCF4\uB0B4\uBA74 \uC0C1\uB300\uAC00 \uC9C1\uC811 \uB123\uC5B4\uC694.</p>
    <button class="btn ghost" data-act="copy-invite" data-url="${esc(invite)}">\uCD08\uB300 \uB9C1\uD06C \uBCF5\uC0AC</button>`;
  }
  function sheetEditPerson(person) {
    openSheet(`
    <h2>\uC815\uBCF4 \uC218\uC815</h2>
    <p class="sub">${esc(person.name)}</p>
    ${stepFormHtml({ id: "form-edit-person", prefix: "ep", person, submitLabel: "\uC800\uC7A5", step: 1, withRelation: true, attrs: `data-id="${person.id}"` })}
    <div class="row mt16">
      <button type="button" class="btn ghost" data-act="remove-person" data-id="${person.id}" style="flex:0 0 96px">\uC0AD\uC81C</button>
      <button type="button" class="btn ghost" data-act="close-sheet">\uB2EB\uAE30</button>
    </div>
  `);
  }
  function sheetEditMe(opts = {}) {
    const me2 = app.state.me || {};
    openSheet(`
    <h2>\uB0B4 \uC815\uBCF4 \uC218\uC815</h2>
    <p class="sub">\uBC14\uAFB8\uBA74 \uC624\uB298 \uC6B4\uC138\uBD80\uD130 \uCF00\uBBF8\uAE4C\uC9C0 \uB2E4\uC2DC \uACC4\uC0B0\uB3FC\uC694.</p>
    ${stepFormHtml({ id: "form-edit-me", prefix: "em", person: { name: me2.name || "", ...me2 }, submitLabel: "\uC800\uC7A5", step: 1, needName: false })}
    <button type="button" class="btn ghost mt8" data-act="close-sheet">\uB2EB\uAE30</button>
  `);
    if (opts.focusTime) {
      const form = document.getElementById("form-edit-me");
      setFormStep(form, 3);
      const input = document.getElementById("em-time");
      if (input) {
        input.disabled = false;
        input.style.color = "";
        const toggle = document.querySelector('[data-act="time-none"][data-target="em"]');
        if (toggle) toggle.textContent = "\uC2DC\uAC04 \uBAA8\uB984";
        setTimeout(() => {
          input.scrollIntoView({ block: "center", behavior: "smooth" });
          input.focus({ preventScroll: true });
        }, 140);
      }
    }
  }
  function sheetCompare(ids) {
    if (!app.me) return;
    const people = (ids || []).map((id) => app.people.find((p3) => p3.id === id)).filter(Boolean);
    if (people.length < 2) {
      toast("\uB450 \uBA85 \uC774\uC0C1 \uACE8\uB77C \uC8FC\uC138\uC694");
      return;
    }
    const g2 = analyzeGroup(app.me, people, app.today);
    openSheet(`
    <h2>\uC5EC\uB7EC \uBA85 \uBE44\uAD50</h2>
    <p class="sub">${people.length + 1}\uBA85\uC774 \uBAA8\uC774\uBA74 \uC774\uB7F0 \uD310\uC774\uC5D0\uC694 \xB7 \uD3C9\uADE0 ${g2.avg}\uC810</p>
    <div class="rank">
      ${g2.pairs.map((p3, i2) => `<div class="rank-row ${i2 === 0 ? "first" : ""}">
        <span class="nm">${esc(p3.a.name)} \xD7 ${esc(p3.b.name)}</span>
        <span class="sc">${p3.score}</span>
      </div>`).join("")}
    </div>
    <p class="foot-note">\uAC00\uC7A5 \uC798 \uB9DE\uB294 \uC30D\uC740 ${esc(g2.best.a.name)} \xD7 ${esc(g2.best.b.name)} (${g2.best.score}\uC810), \uAC00\uC7A5 \uBD80\uB52A\uD788\uB294 \uC30D\uC740 ${esc(g2.conflict.a.name)} \xD7 ${esc(g2.conflict.b.name)} (${g2.conflict.score}\uC810)\uC774\uC5D0\uC694.</p>
    <button class="btn ghost mt16" data-act="close-sheet">\uB2EB\uAE30</button>
  `);
  }
  function sheetInvite(url, title = "\uCF00\uBBF8 \uCD08\uB300\uC7A5") {
    openSheet(`
    <h2>\uCF00\uBBF8 \uCD08\uB300\uC7A5</h2>
    <p class="sub">\uC0C1\uB300\uAC00 \uB9C1\uD06C\uB97C \uC5F4\uBA74 \uC0DD\uC77C\uB9CC \uB123\uACE0 \uBC14\uB85C \uCF00\uBBF8\uB97C \uBD10\uC694.</p>
    <div class="link-box" style="margin-top:12px"><span>${esc(url)}</span></div>
    <button class="btn primary mt16" data-act="copy-url" data-url="${esc(url)}">\uB9C1\uD06C \uBCF5\uC0AC</button>
    <p class="colophon" style="margin-top:14px">\uB9C1\uD06C\uC5D0\uB294 \uB0B4\uAC00 \uB123\uC740 \uC774\uB984\xB7\uC0DD\uC77C\xB7\uCD9C\uC0DD\uC2DC\uAC04\xB7\uC131\uBCC4\uB9CC \uB2F4\uACA8\uC694. \uACC4\uC815 \uC815\uBCF4\uB294 \uC5C6\uC5B4\uC694.</p>
  `);
  }
  function sheetShare(pair2 = app.pair) {
    if (!pair2) return;
    const prevPair = app.pair;
    app.pair = pair2;
    let data = null;
    try {
      data = chemiLongData(app);
    } finally {
      app.pair = prevPair;
    }
    if (!data) return;
    const v3 = shareVoiceFor(pair2);
    openSheet(`
    <h2>\uC6B0\uB9AC \uCF00\uBBF8 \uC804\uCCB4 \uC800\uC7A5</h2>
    <p class="sub">\uC624\uB298 \uCF00\uBBF8\uBD80\uD130 \uC2E4\uC804 \uCC98\uBC29\uAE4C\uC9C0, \uCF00\uBBF8 \uB2E4\uC12F \uC7A5\uC744 \uD55C \uC7A5\uC758 \uAE34 \uC774\uBBF8\uC9C0\uB85C \uC800\uC7A5\uD574\uC694. \uB0B4\uC6A9\uC774 \uB9CE\uC73C\uBA74 \uC774\uBBF8\uC9C0\uB3C4 \uADF8\uB9CC\uD07C \uAE38\uC5B4\uC838\uC694.</p>
    <form id="form-share" style="position:relative;margin:0">
      <div class="long-preview"><canvas id="share-canvas" style="position:relative"></canvas></div>
      <div class="row">
        <button type="button" class="btn ghost" data-act="close-sheet" style="flex:0 0 88px">\uB2EB\uAE30</button>
        <button type="submit" class="btn primary">\uC804\uCCB4 \uC774\uBBF8\uC9C0 \uC800\uC7A5</button>
      </div>
      <button type="button" class="btn ghost sm mt8" data-act="open-image" style="width:100%">\uC800\uC7A5\uC774 \uC548 \uB418\uBA74 \uAE38\uAC8C \uB20C\uB7EC \uC800\uC7A5</button>
    </form>
    <p class="foot-note">${esc(v3.kicker)} \xB7 ${esc(pair2.how.label)}</p>
  `);
    const canvas = document.getElementById("share-canvas");
    drawChemiLong(canvas, data);
    app.shareDataUrl = canvas.toDataURL("image/png");
    app.shareHeight = canvas.height;
  }
  function sheetSaveCover(id) {
    const person = app.people.find((p3) => p3.id === id);
    if (!person || !app.me) return;
    sheetShare(analyzePair(app.me, person, app.today));
  }
  function sheetSelfShare() {
    const data = selfLongData(app);
    if (!data) return;
    openSheet(`
    <h2>\uB0B4 \uC0AC\uC8FC \uC804\uCCB4 \uC800\uC7A5</h2>
    <p class="sub">\uC624\uB298 \uC6B4\uC138\uBD80\uD130 \uC62C\uD574\xB7\uC774\uB2EC \uC6B4\uC138\uAE4C\uC9C0, \uB0B4 \uC0AC\uC8FC \uB2E4\uC12F \uC7A5\uC744 \uD55C \uC7A5\uC758 \uAE34 \uC774\uBBF8\uC9C0\uB85C \uC800\uC7A5\uD574\uC694. \uB0B4\uC6A9\uC774 \uB9CE\uC73C\uBA74 \uC774\uBBF8\uC9C0\uB3C4 \uADF8\uB9CC\uD07C \uAE38\uC5B4\uC838\uC694.</p>
    <form id="form-share-self" style="position:relative;margin:0">
      <div class="long-preview"><canvas id="self-share-canvas" style="position:relative"></canvas></div>
      <div class="row">
        <button type="button" class="btn ghost" data-act="close-sheet" style="flex:0 0 88px">\uB2EB\uAE30</button>
        <button type="submit" class="btn primary">\uC804\uCCB4 \uC774\uBBF8\uC9C0 \uC800\uC7A5</button>
      </div>
      <button type="button" class="btn ghost sm mt8" data-act="open-image" style="width:100%">\uC800\uC7A5\uC774 \uC548 \uB418\uBA74 \uAE38\uAC8C \uB20C\uB7EC \uC800\uC7A5</button>
    </form>
    <p class="foot-note">\uBBF8\uB9AC\uBCF4\uAE30\uB97C \uC704\uC544\uB798\uB85C \uB118\uACA8 \uC804\uCCB4 \uB0B4\uC6A9\uC744 \uD655\uC778\uD560 \uC218 \uC788\uC5B4\uC694.</p>
  `);
    const canvas = document.getElementById("self-share-canvas");
    drawSelfLong(canvas, data);
    app.selfDataUrl = canvas.toDataURL("image/png");
  }
  function sheetTodayShare() {
    const h2 = app.todayHub;
    if (!h2) return;
    openSheet(`
    <h2>\uC624\uB298\uC758 \uBD80\uC801</h2>
    <p class="sub">\uC2A4\uD1A0\uB9AC\uC5D0 \uADF8\uB300\uB85C \uC62C\uB9AC\uB294 4:5 \uC774\uBBF8\uC9C0\uB85C \uC800\uC7A5\uB3FC\uC694</p>
    <form id="form-share-today" style="position:relative;margin:0">
      <canvas id="today-share-canvas" class="share-preview" style="position:relative"></canvas>
      <div class="row">
        <button type="button" class="btn ghost" data-act="close-sheet" style="flex:0 0 88px">\uB2EB\uAE30</button>
        <button type="submit" class="btn primary">\uC774\uBBF8\uC9C0 \uC800\uC7A5</button>
      </div>
      <button type="button" class="btn ghost sm mt8" data-act="open-image" style="width:100%">\uC800\uC7A5\uC774 \uC548 \uB418\uBA74 \uAE38\uAC8C \uB20C\uB7EC \uC800\uC7A5</button>
    </form>
    <p class="foot-note">\uC624\uB298 \uD558\uB8E8 \uC9C0\uB098\uBA74 \uB2E4\uC2DC \uB9CC\uB4E4\uC5B4\uC57C \uD558\uB294 \uCE74\uB4DC\uC608\uC694. \uC9C0\uAE08 \uC800\uC7A5\uD574\uB450\uBA74 \uB3FC\uC694.</p>
  `);
    const canvas = document.getElementById("today-share-canvas");
    drawTodayCard(canvas, {
      name: h2.share.name,
      dateLabel: h2.dateLabel,
      iljinLabel: h2.iljinLabel,
      score: h2.share.score,
      tierWord: h2.share.tierWord,
      headline: h2.share.headline,
      amulet: h2.share.amulet,
      decision: h2.summary.decision,
      mistake: h2.summary.mistake,
      move: h2.summary.move
    });
    app.todayDataUrl = canvas.toDataURL("image/png");
  }
  function buildSelfCardCanvas() {
    const data = selfLongData(app);
    if (!data) return null;
    const canvas = document.createElement("canvas");
    drawSelfLong(canvas, data);
    return canvas;
  }
  function buildChemiPosterCanvas(pair2 = app.pair) {
    if (!pair2) return null;
    const prevPair = app.pair;
    app.pair = pair2;
    let data = null;
    try {
      data = chemiLongData(app);
    } finally {
      app.pair = prevPair;
    }
    if (!data) return null;
    const canvas = document.createElement("canvas");
    drawChemiLong(canvas, data);
    return canvas;
  }
  function sheetTimeFlow() {
    const h2 = app.todayHub;
    if (!h2) return;
    const day = (h2.chapters || []).find((c2) => c2.key === "day") || {};
    const item2 = (k2) => (day.items || []).find((i2) => i2.key === k2) || {};
    const time = item2("time");
    const golden = item2("golden");
    const tomorrow = item2("tomorrow");
    const rows2 = (time.rows || []).map((r2) => `<div class="brow"><span class="br-k">${esc(r2.k)}</span><span class="br-v">${esc(r2.v)}</span></div>`).join("");
    openSheet(`
    <h2>\uC2DC\uAC04\uB300\uBCC4 \uC6B4\uC138</h2>
    <p class="sub">${esc(h2.dateLabel)} \xB7 ${esc(h2.iljinLabel)}</p>
    <div class="brows why-rows">${rows2}</div>
    <div class="divider"></div>
    <p class="sub" style="font-weight:800">${esc(golden.chip || h2.golden || "")} \u2014 ${esc(golden.body || "")}</p>
    <p class="sub" style="margin-top:10px"><b>${esc(tomorrow.chip || "")}</b> ${esc(tomorrow.body || "")}</p>
    <div class="row mt16">
      <button class="btn ghost" data-act="open-why" data-why="today-3">\uACC4\uC0B0 \uADFC\uAC70</button>
      <button class="btn ghost" data-act="close-sheet">\uB2EB\uAE30</button>
    </div>
  `);
  }
  function go(tab) {
    navigate(tab);
  }
  var HOME_TWIN = { hm: "hc", hc: "hm" };
  function homeRemember(key, value) {
    const [who, field] = String(key || "").split(".");
    if (!who || !field) return;
    if (who === "me") app.ui.draft = { ...app.ui.draft || {}, [field]: value };
    else if (who === "partner") app.ui.draftPartner = { ...app.ui.draftPartner || {}, [field]: value };
  }
  function homeSyncField(el2) {
    const key = el2.dataset.hs;
    if (!key) return;
    homeRemember(key, el2.value);
    if (!key.startsWith("me.")) return;
    document.querySelectorAll(`[data-hs="${key}"]`).forEach((n2) => {
      if (n2 !== el2 && n2.value !== el2.value) n2.value = el2.value;
    });
  }
  function homeSyncPick(target, field, value) {
    homeRemember(`me.${field}`, value);
    const twin = HOME_TWIN[target];
    if (!twin) return;
    if (field === "gender") {
      const hidden = document.getElementById(`${twin}-gender`);
      if (hidden) hidden.value = value;
      document.querySelectorAll(`[data-seg="${twin}"] button`).forEach((b2) => b2.classList.toggle("on", b2.dataset.value === value));
    }
    if (field === "cal") {
      homeRemember("me.leap", false);
      setCalendar(twin, value === "lunar" ? "lunar" : "solar", false);
    }
  }
  function setHomePanel(next, opts = {}) {
    const panel = next === "me" ? "me" : "chemi";
    app.ui.homePanel = panel;
    const main = document.querySelector(".docpage.home");
    if (!main) return;
    if (opts.blur !== false && document.activeElement && main.contains(document.activeElement)) {
      document.activeElement.blur();
    }
    main.dataset.panel = panel;
    main.querySelectorAll(".home-tab").forEach((b2) => {
      const on = b2.dataset.panel === panel;
      b2.classList.toggle("on", on);
      b2.setAttribute("aria-selected", on ? "true" : "false");
    });
    main.querySelectorAll(".home-panel").forEach((p3) => {
      const on = p3.dataset.panel === panel;
      p3.toggleAttribute("inert", !on);
      p3.setAttribute("aria-hidden", on ? "false" : "true");
    });
    const track2 = main.querySelector("[data-home-track]");
    if (track2) {
      track2.style.transition = opts.animate === false ? "none" : "transform .26s cubic-bezier(.22,.61,.36,1)";
      track2.style.transform = `translate3d(${panel === "me" ? "0%" : "-50%"}, 0, 0)`;
    }
  }
  async function submitHomeMe(form) {
    const me2 = readPerson("hm");
    if (!await ensureLunar(me2)) return;
    const err = validatePerson({ ...me2, name: me2.name || "\uB098" }, { needName: false, who: "\uB0B4" });
    if (err) {
      showFormError(form || document.getElementById("form-home-me"), "hm", err);
      return;
    }
    app.state.me = { name: me2.name || "", birth: me2.birth, time: me2.time, gender: me2.gender, cal: me2.cal, leap: me2.leap };
    save();
    app.ui.draft = null;
    app.ui.situation = "usual";
    toast(`${app.state.me.name || "\uB098"} \uC800\uC7A5\uB428 \u2014 \uC624\uB298\uBD80\uD130 \uBCFC\uAC8C\uC694`);
    navigate("today", "", { replace: true });
  }
  async function submitHomeChemi(form) {
    var _a;
    const hasMeInputs = Boolean(document.getElementById("hc-birth"));
    const me2 = hasMeInputs ? readPerson("hc") : null;
    const p3 = readPerson("hp");
    if (me2 && !await ensureLunar(me2)) return;
    if (!await ensureLunar(p3)) return;
    if (me2) {
      const errMe = validatePerson({ ...me2, name: me2.name || "\uB098" }, { needName: false, who: "\uB0B4" });
      if (errMe) {
        showFormError(form || document.getElementById("form-home-chemi"), "hc", errMe);
        return;
      }
    } else if (!((_a = app.state.me) == null ? void 0 : _a.birth)) {
      toast("\uB0B4 \uC0DD\uC77C\uC744 \uBA3C\uC800 \uB123\uC5B4\uC8FC\uC138\uC694");
      return;
    }
    const errP = validatePerson(p3, { needName: false, needRelation: true, who: "\uC0C1\uB300" });
    if (errP) {
      showFormError(form || document.getElementById("form-home-chemi"), "hp", errP);
      return;
    }
    if (me2) app.state.me = { name: me2.name || "", birth: me2.birth, time: me2.time, gender: me2.gender, cal: me2.cal, leap: me2.leap };
    const name = p3.name || "\uC0C1\uB300";
    let person = app.state.people.find((x2) => x2.birth === p3.birth && x2.name === name && !x2.preset);
    if (person) {
      Object.assign(person, { time: p3.time, gender: p3.gender, relation: p3.relation, cal: p3.cal, leap: p3.leap });
    } else {
      person = {
        id: uid(),
        name,
        birth: p3.birth,
        time: p3.time,
        gender: p3.gender,
        relation: p3.relation,
        cal: p3.cal,
        leap: p3.leap,
        preset: null
      };
      app.state.people.push(person);
    }
    app.state.lastPair = { aId: "me", bId: person.id };
    save();
    app.ui.draft = null;
    app.ui.situation = "usual";
    toast(`${app.state.me.name} \xD7 ${person.name} \uCF00\uBBF8\uB97C \uC5F4\uC5C8\uC5B4\uC694`);
    navigate("todaychemi", person.id, { replace: true });
  }
  async function copyChemiSummary() {
    const pair2 = app.pair;
    if (!pair2) return;
    const text = `${pair2.a.name} \xD7 ${pair2.b.name} \uCF00\uBBF8 ${pair2.score}\uC810 \xB7 ${pair2.nickname}
${pair2.band.line}
\uC624\uB298 \uCF00\uBBF8 ${pair2.todayScore}\uC810. \uC6B0\uB9AC \uCF00\uBBF8 \uBCF4\uAE30: ${inviteLinkForMe()}`;
    const ok = await copyText(text);
    track("chemi_summary_copy", { score: pair2.score });
    toast(ok === false ? "\uBCF5\uC0AC\uAC00 \uC548 \uB410\uC5B4\uC694 \xB7 \uAE38\uAC8C \uB20C\uB7EC \uBCF5\uC0AC\uD574 \uC8FC\uC138\uC694" : "\uCF00\uBBF8 \uC694\uC57D\uC744 \uBCF5\uC0AC\uD588\uC5B4\uC694", { ms: 2600 });
  }
  async function copyUrl(url) {
    const ok = await copyText(url);
    if (ok === false) {
      toast("\uBCF5\uC0AC\uAC00 \uC548 \uB410\uC5B4\uC694 \xB7 \uB9C1\uD06C\uB97C \uAE38\uAC8C \uB20C\uB7EC \uBCF5\uC0AC\uD574 \uC8FC\uC138\uC694", { ms: 3e3 });
      return;
    }
    track("invite_link_copy", { source: "invite" });
    toast("\uB9C1\uD06C\uB97C \uBCF5\uC0AC\uD588\uC5B4\uC694 \xB7 \uBD99\uC5EC\uB123\uAE30\uB85C \uBCF4\uB0B4\uBA74 \uB3FC\uC694");
  }
  function showImageOverlay(url) {
    openSheet(`
    <h2>\uC774\uBBF8\uC9C0 \uC800\uC7A5</h2>
    <p class="sub">\uC544\uB798 \uC774\uBBF8\uC9C0\uB97C \uAE38\uAC8C \uB204\uB974\uBA74 '\uC0AC\uC9C4\uC5D0 \uC800\uC7A5'\uC774 \uB098\uC640\uC694</p>
    <img class="share-preview" src="${url}" alt="\uC800\uC7A5\uD560 \uCE74\uB4DC \uC774\uBBF8\uC9C0"/>
    <button class="btn ghost" data-act="close-sheet">\uB2EB\uAE30</button>
  `);
  }
  function inviteLinkForMe() {
    const me2 = app.state.me || {};
    return inviteUrl({ n: me2.name || "", b: me2.birth, t: me2.time || "", g: me2.gender || "F", c: me2.cal || "solar", l: me2.leap ? 1 : 0 });
  }
  function shiftMonth(delta) {
    const base2 = app.ui.month || { y: app.todayDate.getFullYear(), m: app.todayDate.getMonth() + 1 };
    const dt = new Date(base2.y, base2.m - 1 + delta, 1);
    app.ui.month = { y: dt.getFullYear(), m: dt.getMonth() + 1 };
    const [sy, sm] = String(app.ui.selectedDate || "").split("-").map(Number);
    if (sy !== dt.getFullYear() || sm !== dt.getMonth() + 1) {
      app.ui.selectedDate = isoOf2(new Date(dt.getFullYear(), dt.getMonth(), 1));
    }
    render();
  }
  document.addEventListener("keydown", (ev) => {
    if (ev.key !== "Enter" && ev.key !== " ") return;
    const el2 = ev.target.closest('[data-act][role="button"]');
    if (!el2) return;
    ev.preventDefault();
    el2.click();
  });
  document.addEventListener("click", async (ev) => {
    var _a, _b, _c, _d, _e2, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v;
    const el2 = ev.target.closest("[data-act]");
    if (!el2) return;
    const act = el2.dataset.act;
    if (el2.closest(".pt-home")) scheduleHomePreview();
    if (act === "tab") {
      navigate(el2.dataset.tab);
      return;
    }
    if (act === "bento") {
      toggleBento(el2);
      return;
    }
    if (act === "bento-top") {
      const box = el2.closest("[data-bento-page]");
      if (box) box.scrollTo({ top: 0, behavior: "smooth" });
      bentoApply(box, "");
      return;
    }
    if (act === "bento-close") {
      bentoApply(bentoRoot(el2), "");
      return;
    }
    if (act === "start") {
      navigate(app.me ? "today" : "home");
      return;
    }
    if (act === "go-home") {
      navigate("home");
      return;
    }
    if (act === "open-flow-sheet") {
      sheetTimeFlow();
      return;
    }
    if (act === "detail") {
      const html = paperDetailHtml(app, el2.dataset.key || "", el2.dataset.arg || "");
      if (html) openSheet(html);
      return;
    }
    if (act === "topic-shuffle") {
      const list2 = paperTopics(app);
      if (!list2.length) return;
      app.ui.topicIdx = ((app.ui.topicIdx || 0) + 1) % list2.length;
      const box = document.getElementById("pt-topic");
      if (box) box.textContent = `\u201C${list2[app.ui.topicIdx]}\u201D`;
      return;
    }
    if (act === "dl-me") {
      await warmShareFonts();
      const canvas = buildSelfCardCanvas();
      if (!canvas) return;
      app.selfDataUrl = canvas.toDataURL("image/png");
      track("share_image_click", { kind: "me" });
      await downloadCanvas(canvas, `saju_${((_a = app.state.me) == null ? void 0 : _a.name) || "me"}.png`);
      toast("\uB0B4 \uC0AC\uC8FC \uC804\uCCB4 \uC774\uBBF8\uC9C0\uB97C \uC800\uC7A5\uD588\uC5B4\uC694 \xB7 \uC548 \uBCF4\uC774\uBA74 \uAE38\uAC8C \uB20C\uB7EC \uC800\uC7A5", { ms: 3e3 });
      return;
    }
    if (act === "dl-chemi") {
      await warmShareFonts();
      const canvas = buildChemiPosterCanvas();
      if (!canvas) return;
      app.shareDataUrl = canvas.toDataURL("image/png");
      track("share_image_click", { kind: "chemi" });
      await downloadCanvas(canvas, `chemi_${(_b = app.pair) == null ? void 0 : _b.a.name}_${(_c = app.pair) == null ? void 0 : _c.b.name}.png`);
      toast("\uCF00\uBBF8 \uC804\uCCB4 \uC774\uBBF8\uC9C0\uB97C \uC800\uC7A5\uD588\uC5B4\uC694 \xB7 \uC548 \uBCF4\uC774\uBA74 \uAE38\uAC8C \uB20C\uB7EC \uC800\uC7A5", { ms: 3e3 });
      return;
    }
    if (act === "share-image") {
      const kind = el2.dataset.kind === "me" ? "me" : "chemi";
      await warmShareFonts();
      const canvas = kind === "me" ? buildSelfCardCanvas() : buildChemiPosterCanvas();
      if (!canvas) return;
      const url = canvas.toDataURL("image/png");
      if (kind === "me") app.selfDataUrl = url;
      else app.shareDataUrl = url;
      track("share_image_click", { kind });
      const filename = kind === "me" ? `saju_${((_d = app.state.me) == null ? void 0 : _d.name) || "me"}.png` : `chemi_${(_e2 = app.pair) == null ? void 0 : _e2.a.name}_${(_f = app.pair) == null ? void 0 : _f.b.name}.png`;
      let shared = false;
      try {
        if (navigator.canShare && typeof window.File === "function") {
          const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
          const file = blob ? new File([blob], filename, { type: "image/png" }) : null;
          if (file && navigator.canShare({ files: [file] })) {
            await navigator.share({ files: [file], title: kind === "me" ? "\uB0B4 \uC0AC\uC8FC \uC804\uCCB4" : "\uC6B0\uB9AC \uCF00\uBBF8 \uC804\uCCB4" });
            shared = true;
          }
        }
      } catch (e2) {
        if (e2 && e2.name === "AbortError") return;
      }
      if (!shared) await downloadCanvas(canvas, filename);
      toast(shared ? "\uACF5\uC720 \uCC3D\uC744 \uC5F4\uC5C8\uC5B4\uC694" : "\uACB0\uACFC \uC774\uBBF8\uC9C0\uB97C \uC800\uC7A5\uD588\uC5B4\uC694 \xB7 \uC548 \uBCF4\uC774\uBA74 \uAE38\uAC8C \uB20C\uB7EC \uC800\uC7A5", { ms: 3e3 });
      return;
    }
    if (act === "show-self-image") {
      await warmShareFonts();
      const canvas = buildSelfCardCanvas();
      if (canvas) showImageOverlay(canvas.toDataURL("image/png"));
      return;
    }
    if (act === "show-chemi-image") {
      await warmShareFonts();
      const canvas = buildChemiPosterCanvas();
      if (canvas) showImageOverlay(canvas.toDataURL("image/png"));
      return;
    }
    if (act === "arc-page") {
      scrollPaperTo(Number(el2.dataset.no) || 0);
      return;
    }
    if (act === "rel-save") {
      const person = app.state.people.find((x2) => x2.id === el2.dataset.id);
      if (!person) return;
      person.relation = el2.dataset.rel;
      app.ui.draftPartner = { ...app.ui.draftPartner || {}, relation: person.relation };
      save();
      render();
      toast(`${person.name} \xB7 ${person.relation}\uC73C\uB85C \uC800\uC7A5\uD588\uC5B4\uC694`);
      return;
    }
    if (act === "home-panel") {
      const prevPanel = app.ui.homePanel === "me" ? "me" : "chemi";
      const nextPanel = el2.dataset.panel === "me" ? "me" : "chemi";
      app.ui.homePanel = nextPanel;
      if (prevPanel !== nextPanel) track("mode_switch", { from: prevPanel, to: nextPanel });
      render();
      return;
    }
    if (act === "go-me") {
      navigate("me");
      return;
    }
    if (act === "go-today") {
      navigate("today");
      return;
    }
    if (act === "go-chemi") {
      const rel = (_g = app.ui.draftPartner) == null ? void 0 : _g.relation;
      const pid = (_h = app.state.lastPair) == null ? void 0 : _h.bId;
      const person = pid && pid !== PREVIEW_ID ? app.state.people.find((p3) => p3.id === pid) : null;
      if (rel && person && person.relation !== rel) {
        person.relation = rel;
        save();
      }
      navigate("todaychemi");
      return;
    }
    if (act === "go-chemi-fit") {
      navigate("chemi");
      return;
    }
    if (act === "go-calendar") {
      navigate("today");
      return;
    }
    if (act === "close-pair") {
      navigate("home");
      return;
    }
    if (act === "who-me") {
      sheetEditMe();
      return;
    }
    if (act === "page-jump") {
      const feed = document.querySelector(".feed");
      const target = document.querySelector(`.page[data-idx="${el2.dataset.no}"]`);
      if (feed && target) feed.scrollTo({ top: target.offsetTop, behavior: "smooth" });
      return;
    }
    if (act === "step-next") {
      stepNext(el2.closest("form"));
      return;
    }
    if (act === "step-back") {
      const form = el2.closest("form");
      const step = Number(form == null ? void 0 : form.dataset.step) || 1;
      clearFormError(form);
      setFormStep(form, step - 1);
      return;
    }
    if (act === "save-cover") {
      sheetSaveCover(el2.dataset.id);
      return;
    }
    if (act === "next-person") {
      const cur = (_i = app.state.lastPair) == null ? void 0 : _i.bId;
      const idx = app.people.findIndex((p3) => p3.id === cur);
      if (app.people.length < 2) {
        toast("\uB2E4\uB978 \uC0AC\uB78C\uC744 \uBA3C\uC800 \uB4F1\uB85D\uD574 \uC8FC\uC138\uC694");
        return;
      }
      const next = app.people[(idx + 1 + app.people.length) % app.people.length];
      navigate("todaychemi", next.id);
      return;
    }
    if (act === "compare-others") {
      const cur = (_j = app.state.lastPair) == null ? void 0 : _j.bId;
      const others = app.people.filter((p3) => p3.id !== cur).slice(0, 2).map((p3) => p3.id);
      if (!others.length) {
        navigate("input");
        return;
      }
      sheetCompare([cur, ...others]);
      return;
    }
    if (act === "back") {
      app.ui.selectMode = false;
      navigate("home");
      return;
    }
    if (act === "rel") {
      app.ui.rel = el2.dataset.rel || "all";
      render();
      return;
    }
    if (act === "pillar-sheet") {
      const key = el2.dataset.key;
      const sd = app.sajuDetail;
      if (!sd) return;
      app.ui.pillar = key;
      const p3 = (_k = sd.panels) == null ? void 0 : _k[key];
      const salGroup = (_m = (_l = sd.sinsalStory) == null ? void 0 : _l.groups) == null ? void 0 : _m.find((g2) => g2.key === key);
      const salList = salGroup ? [...salGroup.core, ...salGroup.secondary] : [];
      const salBlock = salList.length ? `<div class="divider"></div>
      <div class="tgbox">
        <div class="tgbox-t">\uC774 \uC790\uB9AC\uC758 \uC2E0\uC0B4</div>
        ${salList.map((s2) => `<div class="tgh">
          <div class="tghk">${s2.good ? "\uB3C4\uC6C0" : "\uC870\uC2EC"}</div>
          <div class="tghm"><b>${esc(s2.name)}</b><span>${esc(s2.plain || "")}</span></div>
          <p class="tgdesc">${esc(s2.at || s2.desc || "")}</p>
        </div>`).join("")}
      </div>` : "";
      openSheet(`
      <h2>${esc(p3 ? p3.label : "\uC790\uB9AC")} \uD480\uC774</h2>
      <p class="sub">${esc((p3 == null ? void 0 : p3.stageText) || "")}</p>
      ${tenGodPanelHtml(sd, key)}
      ${salBlock}
      <button class="btn ghost mt16" data-act="close-sheet">\uB2EB\uAE30</button>
    `);
      return;
    }
    if (act === "ilju-detail") {
      const sd = app.sajuDetail;
      if (!sd) return;
      const day = sd.pillars.find((x2) => x2.isDay);
      openSheet(`
      <h2>${day ? `${day.stemHanja}${day.branchHanja}` : "\uC77C\uC8FC"}${day ? ` (${esc(day.stem)}${esc(day.branch)})` : ""} \xB7 \uB124 \uAE30\uB465</h2>
      <p class="sub">${esc(sd.geukguk.name)} \xB7 ${esc(sd.strength.plain)}</p>
      ${tenGodPanelHtml(sd, "day")}
      ${sd.story ? `<div class="divider"></div><p class="tgfoot">${esc(sd.story.summary.headline)}</p>${sd.story.summary.paragraphs.map((t2) => `<p class="card-body">${esc(t2)}</p>`).join("")}` : ""}
      <button class="btn ghost mt16" data-act="close-sheet">\uB2EB\uAE30</button>
    `);
      return;
    }
    if (act === "relation") {
      const target = el2.dataset.target;
      const hidden = document.getElementById(`${target}-relation`);
      if (hidden) hidden.value = el2.dataset.value;
      el2.parentElement.querySelectorAll("button").forEach((b2) => b2.classList.toggle("on", b2 === el2));
      if (target === "hp") homeRemember("partner.relation", el2.dataset.value);
      return;
    }
    if (act === "gender") {
      const target = el2.dataset.target;
      document.getElementById(`${target}-gender`).value = el2.dataset.value;
      el2.parentElement.querySelectorAll("button").forEach((b2) => b2.classList.toggle("on", b2 === el2));
      if (target === "hp") homeRemember("partner.gender", el2.dataset.value);
      else homeSyncPick(target, "gender", el2.dataset.value);
      return;
    }
    if (act === "cal") {
      const target = el2.dataset.target;
      const cal = el2.dataset.value === "lunar" ? "lunar" : "solar";
      setCalendar(target, cal, false);
      if (HOME_TWIN[target]) homeSyncPick(target, "cal", cal);
      else if (target === "hp") {
        homeRemember("partner.cal", cal);
        homeRemember("partner.leap", false);
      }
      if (cal === "lunar") {
        loadLunar().then(() => updateBirthNote(target)).catch(() => {
          toast("\uC74C\uB825 \uACC4\uC0B0\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694 \xB7 \uC5F0\uACB0\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694", { ms: 2800 });
        });
      }
      return;
    }
    if (act === "leap") {
      const target = el2.dataset.target;
      const leap = el2.dataset.value === "1";
      setCalendar(target, "lunar", leap);
      if (HOME_TWIN[target]) setCalendar(HOME_TWIN[target], "lunar", leap);
      if (HOME_TWIN[target]) homeRemember("me.leap", leap);
      else if (target === "hp") homeRemember("partner.leap", leap);
      return;
    }
    if (act === "edit-me-time") {
      sheetEditMe({ focusTime: true });
      return;
    }
    if (act === "add-sample") {
      const s2 = sampleByKey(el2.dataset.key);
      if (!s2) return;
      const relation = s2.role && s2.role.includes("\uB3D9\uB8CC") ? "\uB3D9\uB8CC" : "\uCE5C\uAD6C";
      app.ui.preview = { name: s2.name, birth: s2.birth, time: "", gender: s2.gender, relation, cal: "solar", leap: false, preset: s2.key };
      app.state.lastPair = { aId: "me", bId: PREVIEW_ID };
      navigate("todaychemi", PREVIEW_ID);
      toast(`${s2.name} \uC608\uC2DC\uC608\uC694 \xB7 \uC800\uC7A5\uB418\uC9C0 \uC54A\uC544\uC694`, { ms: 2800 });
      return;
    }
    if (act === "today-jump") {
      const now = app.todayDate || /* @__PURE__ */ new Date();
      app.ui.month = { y: now.getFullYear(), m: now.getMonth() + 1 };
      app.ui.selectedDate = isoOf2(now);
      render();
      toast("\uC624\uB298\uB85C \uB3CC\uC544\uC654\uC5B4\uC694");
      return;
    }
    if (act === "open-image") {
      const canvas = document.querySelector("#sheet-root canvas");
      if (!canvas) return;
      showImageOverlay(canvas.toDataURL("image/png"));
      return;
    }
    if (act === "ampm") {
      const target = el2.dataset.target;
      const seg = document.querySelector(`[data-seg="${target}-ampm"]`);
      if (seg) seg.querySelectorAll("button").forEach((b2) => b2.classList.toggle("on", b2 === el2));
      const hidden = document.getElementById(`${target}-ampm`);
      if (hidden) hidden.value = el2.dataset.value === "PM" ? "PM" : "AM";
      return;
    }
    if (act === "time-none") {
      const target = el2.dataset.target;
      const input = document.getElementById(`${target}-time`);
      input.disabled = !input.disabled;
      if (input.disabled) input.value = "";
      el2.textContent = input.disabled ? "\uC2DC\uAC04 \uC785\uB825" : "\uC2DC\uAC04 \uBAA8\uB984";
      input.style.color = input.disabled ? "var(--ink-4)" : "";
      if (!input.disabled) input.focus();
      return;
    }
    if (act === "month-prev") {
      shiftMonth(-1);
      return;
    }
    if (act === "month-next") {
      shiftMonth(1);
      return;
    }
    if (act === "year-sheet") {
      openSheet(yearSheetHtml(app));
      return;
    }
    if (act === "jump-month") {
      const m2 = Number(el2.dataset.month);
      app.ui.month = { y: (_o = (_n = app.ui.month) == null ? void 0 : _n.y) != null ? _o : app.todayDate.getFullYear(), m: m2 };
      const first = new Date(app.ui.month.y, m2 - 1, 1);
      app.ui.selectedDate = isoOf2(first);
      closeSheet();
      render();
      return;
    }
    if (act === "day") {
      const iso = el2.dataset.date;
      if (!iso || !app.me) return;
      app.ui.selectedDate = iso;
      const [sy, sm, sd] = iso.split("-").map(Number);
      app.calendarDay = dayOf(app.me, new Date(sy, sm - 1, sd));
      document.querySelectorAll(".vcal-cell[data-date]").forEach((c2) => {
        const on = c2.dataset.date === iso;
        c2.classList.toggle("sel", on);
        c2.setAttribute("aria-pressed", on ? "true" : "false");
      });
      const box = document.getElementById("cal-day");
      if (box && box.dataset.paper === "1") {
        box.innerHTML = paperDayInner(app.calendarDay);
        box.classList.remove("pop");
        void box.offsetWidth;
        box.classList.add("pop");
        animatePage(box);
        return;
      }
      if (box && box.classList.contains("bn-day")) {
        box.innerHTML = `${dayCardInner(app.calendarDay)}<span class="bn-tap" aria-hidden="true">\uFF0B</span>`;
        box.classList.remove("pop");
        void box.offsetWidth;
        box.classList.add("pop");
        animatePage(box);
        const dbox = document.querySelector('[data-bento-sec="day"] .bn-fg');
        if (dbox) dbox.innerHTML = calDayCards(app, app.calendarDay);
        const dAside = document.querySelector('[data-bento-sec="day"] [data-fh-aside]');
        if (dAside && app.calendarDay) {
          dAside.textContent = `${app.calendarDay.month}\uC6D4 ${app.calendarDay.day}\uC77C \xB7 ${app.calendarDay.levelWord}`;
        }
      } else if (box) {
        box.innerHTML = dayCardHtml(app, app.calendarDay);
        box.classList.remove("pop");
        void box.offsetWidth;
        box.classList.add("pop");
      }
      return;
    }
    if (act === "open-person") {
      navigate("todaychemi", el2.dataset.id);
      return;
    }
    if (act === "open-pair") {
      const [first, second] = app.ui.selected;
      if (!first || !second) {
        toast("\uB450 \uBA85 \uC774\uC0C1 \uACE8\uB77C \uC8FC\uC138\uC694");
        return;
      }
      navigate("chemi", second);
      return;
    }
    if (act === "toggle-select") {
      app.ui.selectMode = !app.ui.selectMode;
      app.ui.selected = [];
      render({ keep: true });
      return;
    }
    if (act === "select") {
      const id = el2.dataset.id;
      const i2 = app.ui.selected.indexOf(id);
      if (i2 >= 0) app.ui.selected.splice(i2, 1);
      else app.ui.selected.push(id);
      render({ keep: true });
      return;
    }
    if (act === "open-group") {
      const ids = [...app.ui.selected];
      if (ids.length === 1) {
        toast("\uB450 \uBA85 \uC774\uC0C1 \uACE8\uB77C \uC8FC\uC138\uC694");
        return;
      }
      if (!ids.length) return;
      app.ui.groupIds = ids;
      app.ui.selectMode = false;
      if (ids.length === 2) {
        navigate("chemi", ids[1]);
        return;
      }
      sheetCompare(ids);
      return;
    }
    if (act === "situation") {
      app.ui.situation = el2.dataset.key;
      render({ keep: true });
      return;
    }
    if (act === "pair-mode") {
      app.ui.pairMode = el2.dataset.key === "life" ? "life" : "work";
      render({ keep: true });
      return;
    }
    if (act === "copy-chemi") {
      copyChemiSummary();
      return;
    }
    if (act === "copy-first") {
      const text = el2.dataset.text || "";
      if (!text) return;
      const ok = await copyText(text);
      toast(ok === false ? "\uBCF5\uC0AC\uAC00 \uC548 \uB410\uC5B4\uC694 \xB7 \uAE38\uAC8C \uB20C\uB7EC \uBCF5\uC0AC\uD574 \uC8FC\uC138\uC694" : "\uCCAB \uB9C8\uB514\uB97C \uBCF5\uC0AC\uD588\uC5B4\uC694");
      return;
    }
    if (act === "pillar") {
      const key = el2.dataset.key;
      const sd = app.sajuDetail;
      if (!sd || !sd.panels || !sd.panels[key]) return;
      app.ui.pillar = key;
      const section = el2.closest("[data-saju-wonguk]");
      if (section) {
        section.querySelectorAll('[data-act="pillar"]').forEach((b2) => {
          const on = b2.dataset.key === key;
          b2.classList.toggle("on", on);
          b2.setAttribute("aria-pressed", on ? "true" : "false");
        });
        const panel = section.querySelector("[data-tengod-panel]");
        if (panel) panel.outerHTML = tenGodPanelHtml(sd, key);
        const hourCta = section.querySelector("[data-hour-cta]");
        if (hourCta) hourCta.style.display = key === "hour" ? "none" : "";
      }
      return;
    }
    if (act === "toggle-sal") {
      const name = el2.dataset.sal;
      const card2 = el2.closest("[data-saju-sinsal]");
      if (!card2) return;
      const already = el2.classList.contains("on");
      card2.querySelectorAll('[data-act="toggle-sal"]').forEach((b2) => {
        b2.classList.remove("on");
        b2.setAttribute("aria-expanded", "false");
      });
      card2.querySelectorAll("[data-sal-detail-item]").forEach((n2) => {
        n2.hidden = true;
      });
      if (!already) {
        el2.classList.add("on");
        el2.setAttribute("aria-expanded", "true");
        const box = card2.querySelector(`[data-sal-detail-item="${CSS.escape(name)}"]`);
        if (box) box.hidden = false;
      }
      return;
    }
    if (act === "toggle-acc") {
      app.ui.accOpen = !app.ui.accOpen;
      (_p = document.querySelector(".acc")) == null ? void 0 : _p.classList.toggle("open", app.ui.accOpen);
      return;
    }
    if (act === "open-today-share") {
      sheetTodayShare();
      return;
    }
    if (act === "check-item") {
      const key = el2.dataset.check;
      app.checks = { ...app.checks, [key]: !app.checks[key] };
      saveChecks(app.checks);
      const on = Boolean(app.checks[key]);
      el2.classList.toggle("on", on);
      el2.setAttribute("aria-pressed", on ? "true" : "false");
      const wrap = el2.closest("[data-hub-checklist], [data-hub-item]");
      const count = wrap == null ? void 0 : wrap.querySelector("[data-check-count]");
      if (count) {
        const total = wrap.querySelectorAll('[data-act="check-item"]').length;
        const now = wrap.querySelectorAll('[data-act="check-item"].on').length;
        count.textContent = `${now}/${total}`;
        const chapTag = (_q = el2.closest("[data-hub-chapter]")) == null ? void 0 : _q.querySelector("[data-chap-check]");
        if (chapTag) chapTag.textContent = ` \xB7 \uCCB4\uD06C ${now}/${total}`;
      }
      return;
    }
    if (act === "open-add") {
      navigate("input");
      return;
    }
    if (act === "open-why") {
      openSheet(evidenceSheetHtml(app, el2.dataset.why || "today-1"));
      return;
    }
    if (act === "open-prescription") {
      openSheet(prescriptionSheetHtml(app));
      return;
    }
    if (act === "open-self-share") {
      sheetSelfShare();
      return;
    }
    if (act === "open-edit-me") {
      sheetEditMe();
      return;
    }
    if (act === "open-edit-person") {
      if (el2.dataset.id === PREVIEW_ID) {
        toast("\uC608\uC2DC\uB294 \uC800\uC7A5\uB418\uC9C0 \uC54A\uC544\uC694 \xB7 \uC0AC\uB78C \uCD94\uAC00\uB85C \uC9C1\uC811 \uB4F1\uB85D\uD574 \uC8FC\uC138\uC694", { ms: 2800 });
        return;
      }
      const person = app.people.find((p3) => p3.id === el2.dataset.id);
      if (person) sheetEditPerson(person.raw);
      return;
    }
    if (act === "open-share") {
      sheetShare();
      return;
    }
    if (act === "open-invite") {
      sheetInvite(inviteLinkForMe());
      return;
    }
    if (act === "close-sheet") {
      closeSheet();
      return;
    }
    if (act === "copy-url") {
      copyUrl(el2.dataset.url);
      return;
    }
    if (act === "copy-invite") {
      copyUrl(el2.dataset.url || inviteLinkForMe());
      return;
    }
    if (act === "remove-person") {
      const id = el2.dataset.id;
      app.state.people = app.state.people.filter((p3) => p3.id !== id);
      const wasOpen = ((_r = app.state.lastPair) == null ? void 0 : _r.bId) === id;
      if (wasOpen) {
        app.state.lastPair = app.state.people[0] ? { aId: "me", bId: app.state.people[0].id } : null;
      }
      save();
      toast("\uC0AD\uC81C\uD588\uC5B4\uC694");
      if (PAIR_TABS2.includes(app.tab) && app.ui.pairOpen) {
        const nextId = wasOpen ? ((_s = app.state.lastPair) == null ? void 0 : _s.bId) || "" : ((_t = app.state.lastPair) == null ? void 0 : _t.bId) || "";
        closeSheetTo(app.tab, nextId);
        return;
      }
      closeSheet();
      render();
      return;
    }
    if (act === "reset") {
      if (window.confirm("\uC800\uC7A5\uB41C \uB0B4 \uC815\uBCF4\uC640 \uC0AC\uB78C\uB4E4\uC744 \uBAA8\uB450 \uC9C0\uC6B8\uAE4C\uC694? \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694.")) {
        localStorage.removeItem(KEY);
        app.state = { ...EMPTY, people: [] };
        app.ui.selectedDate = null;
        app.ui.month = null;
        app.ui.rel = "all";
        app.ui.pairOpen = false;
        render();
        toast("\uCD08\uAE30\uD654\uD588\uC5B4\uC694");
      }
      return;
    }
    if (act === "open-compare") {
      sheetCompare(app.ui.selected);
      return;
    }
    if (act === "invite-save") {
      if (!app.state.me && ((_u = app.inviteSaved) == null ? void 0 : _u.me)) app.state.me = app.inviteSaved.me;
      const inv = app.invite;
      const invName = String((inv == null ? void 0 : inv.n) || "").trim() || "\uCE5C\uAD6C";
      if (inv && !app.state.people.some((p3) => p3.birth === inv.b && p3.name === invName)) {
        const person = {
          id: uid(),
          name: invName,
          birth: inv.b,
          time: inv.t || "",
          gender: inv.g || "F",
          preset: null,
          relation: "\uCE5C\uAD6C",
          cal: inv.c === "lunar" ? "lunar" : "solar",
          leap: inv.l === 1 || inv.l === true
        };
        app.state.people.push(person);
        app.state.lastPair = { aId: "me", bId: person.id };
      }
      save();
      app.invite = null;
      app.inviteSaved = null;
      app.ui.pairOpen = true;
      navigate("todaychemi", ((_v = app.state.lastPair) == null ? void 0 : _v.bId) || "", { replace: true });
      return;
    }
    if (act === "invite-restart") {
      app.invite = app.inviteSnapshot || readInvite();
      app.invitePair = null;
      render();
      return;
    }
  });
  document.addEventListener("pointerdown", (ev) => {
    const c2 = ev.target.closest(".bn-card, .bn-chip, .bn-mini");
    if (!c2) return;
    c2.classList.add("is-press");
    setTimeout(() => c2.classList.remove("is-press"), 170);
  }, true);
  document.addEventListener("input", (ev) => {
    if (ev.target.id !== "people-search") return;
    const q3 = ev.target.value.trim().toLowerCase();
    document.querySelectorAll(".person").forEach((row) => {
      const name = (row.dataset.name || "").toLowerCase();
      row.style.display = !q3 || name.includes(q3) ? "" : "none";
    });
  });
  document.addEventListener("submit", async (ev) => {
    var _a, _b, _c, _d;
    const form = ev.target;
    ev.preventDefault();
    if (form.id === "form-home-me") {
      await submitHomeMe(form);
      return;
    }
    if (form.id === "form-home-chemi") {
      await submitHomeChemi(form);
      return;
    }
    if (form.id === "form-add-person") {
      const p3 = readPerson("np");
      if (!await ensureLunar(p3)) return;
      const err = validatePerson(p3, { needRelation: true, who: "\uC0C1\uB300" });
      if (err) {
        showFormError(form, "np", err);
        return;
      }
      const person = { id: uid(), ...p3, preset: null };
      app.state.people.push(person);
      app.state.lastPair = { aId: "me", bId: person.id };
      save();
      closeSheetTo("todaychemi", person.id);
      toast(`${p3.name} \uCD94\uAC00\uB428`);
      return;
    }
    if (form.id === "form-edit-person") {
      const id = form.dataset.id;
      const p3 = readPerson("ep");
      if (!await ensureLunar(p3)) return;
      const err = validatePerson(p3, { needRelation: true, who: "\uC0C1\uB300" });
      if (err) {
        showFormError(form, "ep", err);
        return;
      }
      const idx = app.state.people.findIndex((x2) => x2.id === id);
      if (idx >= 0) app.state.people[idx] = { ...app.state.people[idx], ...p3 };
      save();
      closeSheet();
      render();
      toast("\uC218\uC815\uD588\uC5B4\uC694");
      return;
    }
    if (form.id === "form-edit-me") {
      const p3 = readPerson("em");
      if (!await ensureLunar(p3)) return;
      const err = validatePerson({ ...p3, name: p3.name || "\uB098" }, { needName: false, who: "\uB0B4" });
      if (err) {
        showFormError(form, "em", err);
        return;
      }
      app.state.me = { name: p3.name || "", birth: p3.birth, time: p3.time, gender: p3.gender, cal: p3.cal, leap: p3.leap };
      save();
      closeSheet();
      render();
      toast("\uC218\uC815\uD588\uC5B4\uC694");
      return;
    }
    if (form.id === "form-share" || form.id === "form-share-today" || form.id === "form-share-self") {
      const canvasId = form.id === "form-share" ? "share-canvas" : form.id === "form-share-today" ? "today-share-canvas" : "self-share-canvas";
      const canvas = document.getElementById(canvasId);
      const fname = form.id === "form-share" ? `chemi_${(_a = app.pair) == null ? void 0 : _a.a.name}_${(_b = app.pair) == null ? void 0 : _b.b.name}.png` : form.id === "form-share-today" ? `today_${((_c = app.state.me) == null ? void 0 : _c.name) || "me"}.png` : `saju_${((_d = app.state.me) == null ? void 0 : _d.name) || "me"}.png`;
      await downloadCanvas(canvas, fname);
      track("share_image_click", { kind: form.id === "form-share" ? "chemi" : "me" });
      toast("\uC774\uBBF8\uC9C0 \uC800\uC7A5\uC744 \uC2DC\uC791\uD588\uC5B4\uC694 \xB7 \uC548 \uBCF4\uC774\uBA74 \uC544\uB798 \uBC84\uD2BC\uC73C\uB85C \uAE38\uAC8C \uB20C\uB7EC \uC800\uC7A5\uD574 \uC8FC\uC138\uC694", { ms: 3200 });
      return;
    }
    if (form.id === "form-invite") {
      const p3 = readPerson("iv");
      if (!await ensureLunar(p3)) return;
      const err = validatePerson({ ...p3, name: p3.name || "\uB098" }, { needName: false, who: "\uB0B4" });
      if (err) {
        showFormError(form, "iv", err);
        return;
      }
      const inv = app.invite;
      const inviter = decorate({
        id: "inviter",
        name: inv.n,
        birth: inv.b,
        time: inv.t || "",
        gender: inv.g || "F",
        cal: inv.c === "lunar" ? "lunar" : "solar",
        leap: inv.l === 1 || inv.l === true
      });
      const invitee = decorate({ id: "invitee", name: p3.name || "\uB098", birth: p3.birth, time: p3.time, gender: p3.gender, cal: p3.cal, leap: p3.leap });
      app.invitePair = { pair: analyzePair(inviter, invitee, app.today) };
      app.inviteSaved = { me: { name: p3.name || "", birth: p3.birth, time: p3.time, gender: p3.gender, cal: p3.cal, leap: p3.leap } };
      render();
      return;
    }
  });
  document.addEventListener("change", (ev) => {
    const id = ev.target.id || "";
    const m2 = id.match(/^(me|np|ep|em|iv|hm|hc|hp)-birth$/);
    if (!m2) return;
    updateBirthNote(m2[1]);
  });
  document.addEventListener("input", (ev) => {
    const id = ev.target.id || "";
    const m2 = id.match(/^(me|np|ep|em|iv|hm|hc|hp)-birth$/);
    if (!m2) return;
    const formatted = formatBirthTyping(ev.target.value);
    if (ev.target.value !== formatted) ev.target.value = formatted;
    updateBirthNote(m2[1]);
  });
  document.addEventListener("input", (ev) => {
    const el2 = ev.target;
    if (el2 && el2.dataset && el2.dataset.hs) homeSyncField(el2);
    if (el2 && el2.closest && el2.closest(".pt-home")) scheduleHomePreview();
  });
  document.addEventListener("change", (ev) => {
    const el2 = ev.target;
    if (el2 && el2.closest && el2.closest(".pt-home")) scheduleHomePreview();
  });
  document.addEventListener("input", (ev) => {
    const form = ev.target.closest("form");
    if (form) clearFormError(form);
  });
  (async function boot() {
    var _a;
    applyTheme(app.ui.theme);
    const inv = readInvite();
    if (!(inv && inv.b) && hasInviteParam()) {
      toast("\uC798\uBABB\uB41C \uCD08\uB300 \uB9C1\uD06C\uC608\uC694 \xB7 \uB9C1\uD06C\uB97C \uB2E4\uC2DC \uBC1B\uC544 \uC8FC\uC138\uC694", { ms: 3400 });
      try {
        history.replaceState({}, "", `${location.pathname}${location.hash || ""}`);
      } catch (e2) {
      }
    }
    if (needsLunarBridge({ me: app.state.me, people: app.state.people, invite: inv })) {
      try {
        await loadLunar();
      } catch (e2) {
      }
    }
    const route = readHash();
    const entry = readEntryParams();
    let badRoute = false;
    if (inv && inv.b) {
      app.invite = inv;
      app.inviteSnapshot = inv;
      app.tab = "todaychemi";
    } else {
      derive();
      const routeTab = TAB_ALIAS[route.tab] || route.tab;
      const tabOk = route.tab !== "start" && HASH_TABS.includes(routeTab);
      app.tab = app.me && tabOk ? routeTab : "home";
      if (PAIR_TABS2.includes(app.tab)) app.ui.pairOpen = route.pairId !== "people";
    }
    if (!app.state.lastPair && app.state.people[0]) app.state.lastPair = { aId: "me", bId: app.state.people[0].id };
    if (!app.invite) {
      if (entry.mode) app.ui.homePanel = entry.mode;
      if (entry.rel) {
        app.ui.draftPartner = { ...app.ui.draftPartner || {}, relation: entry.rel };
        if (app.me && !route.tab) {
          const same = app.state.people.find((p3) => (p3.relation || "\uCE5C\uAD6C") === entry.rel);
          if (same) app.state.lastPair = { aId: "me", bId: same.id };
        }
      }
      if (entry.mode && app.me && !route.tab) app.tab = entry.mode === "me" ? "today" : "todaychemi";
      if (entry.mode || entry.rel) {
        track("seo_page_view", { surface: "app_landing", mode: entry.mode || "chemi", rel: entry.rel || "", tab: app.tab });
      }
    }
    if (PAIR_TABS2.includes(app.tab) && route.pairId && route.pairId !== "people" && route.pairId !== PREVIEW_ID) {
      const person = app.state.people.find((p3) => p3.id === route.pairId);
      if (person) {
        app.state.lastPair = { aId: "me", bId: person.id };
        app.ui.pairOpen = true;
      } else {
        badRoute = true;
        app.ui.pairOpen = false;
        app.ui.preview = null;
      }
    }
    if (PAIR_TABS2.includes(app.tab) && app.ui.pairOpen && !app.state.people.length) app.ui.pairOpen = false;
    if (badRoute) toast("\uC5C6\uB294 \uCF00\uBBF8 \uC8FC\uC18C\uC608\uC694 \xB7 \uD648\uC73C\uB85C \uC5F4\uC5C8\uC5B4\uC694", { ms: 3e3 });
    const startHash = inv && inv.b ? location.hash : app.me ? hashFor(app.tab, PAIR_TABS2.includes(app.tab) && app.ui.pairOpen ? ((_a = app.state.lastPair) == null ? void 0 : _a.bId) || "" : "") : "#home";
    try {
      history.replaceState({}, "", startHash);
    } catch (e2) {
    }
    render();
  })();
  window.__chemi = {
    app,
    render,
    dataUrl: () => app.shareDataUrl,
    openShare: () => {
      sheetShare();
      return app.shareDataUrl;
    },
    self: () => app.self,
    selfDataUrl: () => app.selfDataUrl,
    hub: () => app.todayHub,
    checks: () => app.checks,
    todayDataUrl: () => app.todayDataUrl,
    openTodayShare: () => {
      sheetTodayShare();
      return app.todayDataUrl;
    },
    openSelfShare: () => {
      sheetSelfShare();
      return app.selfDataUrl;
    },
    setSituation: (k2) => {
      app.ui.situation = k2;
      render();
    },
    setTheme: (t2) => {
      app.ui.theme = t2 === "dark" ? "dark" : "light";
      applyTheme(app.ui.theme);
      render();
    },
    detail: () => app.sajuDetail,
    wellbeingData: () => app.wellbeing,
    dailyWellbeing: () => app.dailyWellbeing,
    wellbeingAt: (iso) => {
      if (!app.me) return null;
      const [y2, m2, day] = String(iso).split("-").map(Number);
      const dt = new Date(y2, m2 - 1, day, 12, 0, 0);
      return buildWellbeing(app.me, app.me.advanced, computeTodayIljin(dt), dt);
    },
    calendarData: () => app.calendar,
    calendarDay: () => app.calendarDay,
    pages: () => Array.from(document.querySelectorAll(".page")).map((p3) => {
      var _a, _b;
      return {
        no: p3.dataset.idx,
        active: p3.classList.contains("is-active"),
        label: p3.dataset.label || "",
        head: ((_a = p3.querySelector(".p-h")) == null ? void 0 : _a.textContent) || "",
        desc: ((_b = p3.querySelector(".p-d")) == null ? void 0 : _b.textContent) || ""
      };
    }),
    /* 벤토 검증용 — 지금 화면의 카드와 열린 상세 */
    bento: () => {
      const root = document.querySelector("[data-bento-page]");
      if (!root) return null;
      return {
        tab: root.dataset.bentoPage,
        open: root.dataset.open || "",
        scroll: { top: root.scrollTop, height: root.scrollHeight, client: root.clientHeight },
        cards: Array.from(root.querySelectorAll(".bn-card")).map((c2) => {
          var _a, _b, _c;
          return {
            key: c2.dataset.bento || "",
            label: ((_a = c2.querySelector(".bn-k")) == null ? void 0 : _a.textContent) || "",
            text: c2.textContent.replace(/\s+/g, " ").trim(),
            open: c2.classList.contains("is-open"),
            area: ((_c = (_b = c2.getAttribute("style")) == null ? void 0 : _b.match(/grid-area:([\w-]+)/)) == null ? void 0 : _c[1]) || "",
            radius: getComputedStyle(c2).borderTopLeftRadius,
            bg: getComputedStyle(c2).backgroundColor
          };
        })
      };
    },
    feedTab: () => app.tab,
    bestPartner: () => app.bestPartner,
    goto: (t2) => go(t2),
    openPerson: (id) => {
      navigate("chemi", id);
    },
    shareFor: (id) => {
      sheetSaveCover(id);
      return app.shareDataUrl;
    },
    /* v12.5 롱 이미지 검증용 — 저장 버튼이 만드는 바로 그 캔버스 */
    longMe: () => {
      const c2 = buildSelfCardCanvas();
      return c2 ? { url: c2.toDataURL("image/png"), w: c2.width, h: c2.height } : null;
    },
    longChemi: (id) => {
      const person = id ? app.people.find((p3) => p3.id === id) : null;
      const pair2 = person && app.me ? analyzePair(app.me, person, app.today) : app.pair;
      const c2 = buildChemiPosterCanvas(pair2);
      return c2 ? { url: c2.toDataURL("image/png"), w: c2.width, h: c2.height } : null;
    },
    /* v12.5.1 검증용 — 롱 이미지에 넘기는 값 묶음 그대로 */
    longMeData: () => selfLongData(app),
    longChemiData: (id) => {
      const person = id ? app.people.find((p3) => p3.id === id) : null;
      const prev = app.pair;
      if (person && app.me) app.pair = analyzePair(app.me, person, app.today);
      try {
        return chemiLongData(app);
      } finally {
        app.pair = prev;
      }
    },
    relate: (id, relation) => {
      const p3 = app.state.people.find((x2) => x2.id === id);
      if (!p3) return null;
      p3.relation = relation;
      save();
      render();
      return p3.relation;
    },
    /* 검증용 — 음력 입력이 양력으로 어떻게 바뀌는지 */
    solarOf: (p3) => solarOf(p3),
    lunarNote: (p3) => lunarNote(p3),
    openEditMeTime: () => {
      sheetEditMe({ focusTime: true });
    },
    version: "13.1.0",
    /* v12 종이 지면 검증용 — 지금 화면의 장·아치 타일·탭 */
    paper: () => {
      const sc = document.querySelector(".pt-sc.on") || document.querySelector(".pt-sc");
      const arc = document.getElementById("pt-arcbar");
      return {
        tab: app.tab,
        homePanel: app.ui.homePanel,
        arcOn: Boolean(arc && arc.classList.contains("on")),
        remain: (document.getElementById("pt-remain") || {}).textContent || "",
        page: sc ? Math.round(sc.scrollTop / Math.max(1, sc.clientHeight)) : 0,
        pages: sc ? Array.from(sc.querySelectorAll(".pt-pg")).map((pg) => ({
          no: Number(pg.dataset.page) || 0,
          label: pg.dataset.label || "",
          h: pg.clientHeight,
          scrollH: pg.scrollHeight,
          over: pg.scrollHeight > pg.clientHeight + 1,
          top: Math.round(pg.getBoundingClientRect().top)
        })) : [],
        tabs: Array.from(document.querySelectorAll("#pt-tabbar button")).map((b2) => ({ k: b2.dataset.tab, on: b2.classList.contains("on") })),
        tiles: Array.from(document.querySelectorAll(".pt-arcmini")).map((t2) => ({ text: t2.textContent, left: t2.style.left, top: t2.style.top, tr: t2.style.transform }))
      };
    },
    paperScroll: (n2) => {
      scrollPaperTo(n2);
      return true;
    },
    homePanel: () => app.ui.homePanel,
    setHomePanel: (next) => {
      setHomePanel(next);
      return app.ui.homePanel;
    },
    draft: () => ({ me: app.ui.draft, partner: app.ui.draftPartner }),
    pairOpen: () => app.ui.pairOpen,
    route: () => ({ hash: location.hash, tab: app.tab, pairOpen: app.ui.pairOpen }),
    navigate: (tab, id) => navigate(tab, id),
    openPrescription: () => {
      openSheet(prescriptionSheetHtml(app));
      return true;
    },
    sheetOpen: () => Boolean(document.querySelector("#sheet-root .sheet-wrap.on"))
  };
})();
