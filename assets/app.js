/* 케미톡 — build 산출물. 원본은 src/ (npm run build로 재생성) */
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
    } catch (e) {
      throw mod = 0, e;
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
        for (let i = 32768; i > 8; i >>= 1) {
          sum += LUNAR_DATA[year - exports.LUNAR_MIN_YEAR] & i ? 1 : 0;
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
      exports.lunarToSolar = lunarToSolar;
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
        const d = new Date(Date.UTC(year, month - 1, day));
        return d.getUTCFullYear() === year && d.getUTCMonth() === month - 1 && d.getUTCDate() === day;
      }
      function lunarToSolar(year, month, day, isLeapMonth) {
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
        for (let y = lunar_data_1.LUNAR_MIN_YEAR; y < year; y++) {
          offset += (0, lunar_data_1.getLunarYearDays)(y);
        }
        for (let m = 1; m < month; m++) {
          offset += (0, lunar_data_1.getLunarMonthDays)(year, m);
          if (leapMonth > 0 && m === leapMonth) {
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
          const base = new Date(lunar_data_1.LUNAR_BASE_UTC_MS);
          const baseStr = `${base.getUTCFullYear()}-${String(base.getUTCMonth() + 1).padStart(2, "0")}-${String(base.getUTCDate()).padStart(2, "0")}`;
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
        for (let m = 1; m <= 12; m++) {
          const monthDays = (0, lunar_data_1.getLunarMonthDays)(lunarYear, m);
          if (offset < monthDays) {
            lunarMonth = m;
            isLeapMonth = false;
            break;
          }
          offset -= monthDays;
          if (leapMonth > 0 && m === leapMonth) {
            const leapDays = (0, lunar_data_1.getLeapMonthDays)(lunarYear);
            if (offset < leapDays) {
              lunarMonth = m;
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
        const d = deg % 360;
        return d < 0 ? d + 360 : d;
      }
      function solarElements(jd) {
        const T = (jd - 2451545) / 36525;
        const L0 = normalizeDegrees(280.46646 + 36000.76983 * T + 3032e-7 * T * T);
        const M = 357.52911 + 35999.05029 * T - 1537e-7 * T * T;
        const e = 0.016708634 - 42037e-9 * T - 1267e-10 * T * T;
        const Mrad = M * DEG2RAD;
        const C = (1.914602 - 4817e-6 * T - 14e-6 * T * T) * Math.sin(Mrad) + (0.019993 - 101e-6 * T) * Math.sin(2 * Mrad) + 289e-6 * Math.sin(3 * Mrad);
        const epsilon0 = 23 + 26 / 60 + 21.448 / 3600 - 46.815 / 3600 * T - 59e-5 / 3600 * T * T + 1813e-6 / 3600 * T * T * T;
        return { L0, M, e, C, epsilon: epsilon0, T };
      }
      function apparentSolarLongitude(ms) {
        const jd = julianDayFromMs(ms);
        const { L0, C, T } = solarElements(jd);
        const trueLong = L0 + C;
        const omega = 125.04 - 1934.136 * T;
        const apparent = trueLong - 569e-5 - 478e-5 * Math.sin(omega * DEG2RAD);
        return normalizeDegrees(apparent);
      }
      function equationOfTimeMinutes(ms) {
        const jd = julianDayFromMs(ms);
        const { L0, M, e, epsilon } = solarElements(jd);
        const epsRad = epsilon * DEG2RAD;
        const y = Math.tan(epsRad / 2) ** 2;
        const L0rad = L0 * DEG2RAD;
        const Mrad = M * DEG2RAD;
        const E = y * Math.sin(2 * L0rad) - 2 * e * Math.sin(Mrad) + 4 * e * y * Math.sin(Mrad) * Math.cos(2 * L0rad) - 0.5 * y * y * Math.sin(4 * L0rad) - 1.25 * e * e * Math.sin(2 * Mrad);
        return E * RAD2DEG * 4;
      }
      function solveSolarLongitudeInstant(targetLongitude, guessMs) {
        let ms = guessMs;
        const degPerDay = 360 / 365.2422;
        for (let i = 0; i < 8; i++) {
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
      function key(y, mo, d, h) {
        return ((y * 12 + (mo - 1)) * 31 + (d - 1)) * 24 + h;
      }
      function standardOffsetMin(y, mo, d) {
        const k = key(y, mo, d, 0);
        let offset = DEFAULT_OFFSET_MIN;
        for (const e of STANDARD_EPOCHS) {
          if (k >= key(e.year, e.month, e.day, 0)) {
            offset = e.offsetMin;
          } else {
            break;
          }
        }
        return offset;
      }
      function isDst(y, mo, d, h) {
        const k = key(y, mo, d, h);
        for (const iv of DST_INTERVALS) {
          if (k >= key(iv.start.y, iv.start.mo, iv.start.d, iv.start.h) && k < key(iv.end.y, iv.end.mo, iv.end.d, iv.end.h)) {
            return true;
          }
        }
        return false;
      }
      function koreaCivilOffsetMin(y, mo, d, h) {
        const base = standardOffsetMin(y, mo, d);
        return base + (isDst(y, mo, d, h) ? 60 : 0);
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
        return Array.from({ length: 24 }, (_, i) => getSolarTerm(year, i));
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
      function mod(n, m) {
        return (n % m + m) % m;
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
        const d = new Date(apparentMs);
        const baseGanji = ganjiIndexForDate(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate());
        const isLateZi = d.getUTCHours() >= 23;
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
        const d = new Date(apparentMs);
        const totalMinutes = d.getUTCHours() * 60 + d.getUTCMinutes();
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
        for (let y = birthYear - 1; y <= birthYear + 1; y++) {
          for (const idx of JEOL_INDICES) {
            result.push((0, solar_terms_1.solarTermInstantMs)(y, idx));
          }
        }
        return result.sort((a, b) => a - b);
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
        for (let i = 0; i < count; i++) {
          const step = i + 1;
          const ganji = forward ? (monthGanji + step) % 60 : ((monthGanji - step) % 60 + 60) % 60;
          const pillar = (0, ganji_1.pillarFromGanji)(ganji);
          pillars.push({
            age: startAge + i * 10,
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
  var pairKey = (a, b) => [a, b].sort().join("");
  var PILLAR_LABEL = { hour: "\uC2DC\uC8FC", day: "\uC77C\uC8FC", month: "\uC6D4\uC8FC", year: "\uC5F0\uC8FC" };
  function inPairs(list, a, b) {
    const k = pairKey(a, b);
    return list.some((p) => pairKey(p[0], p[1]) === k);
  }
  function branchRelation(a, b) {
    if (!a || !b) return "\uBB34\uAD00";
    if (a === b) {
      if (["\uC9C4", "\uC624", "\uC720", "\uD574"].includes(a)) return "\uD615";
      return "\uBB34\uAD00";
    }
    if (inPairs(HAP_PAIRS, a, b)) return "\uC721\uD569";
    if (SAMHAP_GROUPS.some((g) => g.includes(a) && g.includes(b))) return "\uC0BC\uD569";
    if (inPairs(CHUNG_PAIRS, a, b)) return "\uCDA9";
    if (HYEONG_GROUPS.some((g) => g.includes(a) && g.includes(b))) return "\uD615";
    if (inPairs(PA_PAIRS, a, b)) return "\uD30C";
    if (inPairs(HAI_PAIRS, a, b)) return "\uD574";
    return "\uBB34\uAD00";
  }
  function stemRelation(a, b) {
    if (!a || !b) return "\uBB34\uAD00";
    if (inPairs(STEM_HAP, a, b)) return "\uD569";
    if (inPairs(STEM_CHUNG, a, b)) return "\uCDA9";
    return "\uBB34\uAD00";
  }
  function elementRelation(a, b) {
    if (a === b) return { type: "\uBE44", direction: "same" };
    if (GENERATES[a] === b) return { type: "\uC0DD", direction: "mineToTheirs" };
    if (GENERATES[b] === a) return { type: "\uC0DD", direction: "theirsToMine" };
    if (CONTROLS[a] === b) return { type: "\uADF9", direction: "mineToTheirs" };
    if (CONTROLS[b] === a) return { type: "\uADF9", direction: "theirsToMine" };
    return { type: "\uBB34\uAD00", direction: "none" };
  }
  var isYangStem = (stem) => STEMS.indexOf(stem) % 2 === 0;
  function tenGod(myStem, otherStem) {
    if (!myStem || !otherStem) return "\uBE44\uACAC";
    const me = STEM_ELEMENT[STEMS.indexOf(myStem)];
    const you = STEM_ELEMENT[STEMS.indexOf(otherStem)];
    const sameYinYang = isYangStem(myStem) === isYangStem(otherStem);
    if (me === you) return sameYinYang ? "\uBE44\uACAC" : "\uAC81\uC7AC";
    if (GENERATES[me] === you) return sameYinYang ? "\uC2DD\uC2E0" : "\uC0C1\uAD00";
    if (CONTROLS[me] === you) return sameYinYang ? "\uD3B8\uC7AC" : "\uC815\uC7AC";
    if (CONTROLS[you] === me) return sameYinYang ? "\uD3B8\uAD00" : "\uC815\uAD00";
    return sameYinYang ? "\uD3B8\uC778" : "\uC815\uC778";
  }
  function computeSaju({ birth, time, gender = "F", timeUnknown = false }) {
    const [y, m, d] = birth.split("-").map(Number);
    const hasTime = Boolean(time) && !timeUnknown;
    const [hh, mm] = hasTime ? time.split(":").map(Number) : [12, 0];
    const res = (0, import_manseryeok.calculateFourPillars)({
      year: y,
      month: m,
      day: d,
      hour: hh,
      minute: mm,
      gender: gender === "M" ? "male" : "female",
      // 일 경계는 자정 기준(기본). 진태양시 보정은 쓰지 않아 사용자가 아는 시각 그대로 계산한다.
      dayBoundary: "midnight"
    });
    const o = res.toObject();
    const dayStem = o.day[0];
    const dayBranch = o.day[1];
    const stems = [o.year[0], o.month[0], o.day[0], hasTime ? o.hour[0] : null].filter(Boolean);
    const branches = [o.year[1], o.month[1], o.day[1], hasTime ? o.hour[1] : null].filter(Boolean);
    const elementCount = { \uBAA9: 0, \uD654: 0, \uD1A0: 0, \uAE08: 0, \uC218: 0 };
    stems.forEach((s) => {
      elementCount[STEM_ELEMENT[STEMS.indexOf(s)]] += 1;
    });
    branches.forEach((b) => {
      elementCount[BRANCH_ELEMENT[BRANCHES.indexOf(b)]] += 1;
    });
    const sorted = [...ELEMENTS].sort((a, b) => elementCount[b] - elementCount[a]);
    const pillars = { year: o.year, month: o.month, day: o.day, hour: hasTime ? o.hour : null };
    const tenGods = res.tenGods || null;
    const detail = ["hour", "day", "month", "year"].filter((k) => pillars[k]).map((k) => {
      var _a, _b;
      return {
        key: k,
        label: PILLAR_LABEL[k],
        stem: pillars[k][0],
        branch: pillars[k][1],
        stemElement: STEM_ELEMENT[STEMS.indexOf(pillars[k][0])],
        branchElement: BRANCH_ELEMENT[BRANCHES.indexOf(pillars[k][1])],
        stemGod: k === "day" ? null : ((_a = tenGods == null ? void 0 : tenGods[k]) == null ? void 0 : _a.stem) || null,
        branchGod: ((_b = tenGods == null ? void 0 : tenGods[k]) == null ? void 0 : _b.branch) || null
      };
    });
    const godCount = { \uBE44\uAC81: 0, \uC2DD\uC0C1: 0, \uC7AC\uC131: 0, \uAD00\uC131: 0, \uC778\uC131: 0 };
    detail.forEach((p) => {
      if (p.stemGod && TEN_GOD_GROUP[p.stemGod]) godCount[TEN_GOD_GROUP[p.stemGod]] += 1;
      if (p.branchGod && TEN_GOD_GROUP[p.branchGod]) godCount[TEN_GOD_GROUP[p.branchGod]] += 1;
    });
    const godTotal = GOD_GROUPS.reduce((acc, g) => acc + godCount[g], 0) || 1;
    const godSorted = [...GOD_GROUPS].sort((a, b) => godCount[b] - godCount[a]);
    const relations = [];
    for (let i = 0; i < detail.length; i += 1) {
      for (let j = i + 1; j < detail.length; j += 1) {
        const a = detail[i];
        const b = detail[j];
        const br = branchRelation(a.branch, b.branch);
        if (br !== "\uBB34\uAD00") {
          relations.push({ kind: "\uC9C0\uC9C0", a: a.label, b: b.label, type: br });
        }
        const st = stemRelation(a.stem, b.stem);
        if (st !== "\uBB34\uAD00") {
          relations.push({ kind: "\uCC9C\uAC04", a: a.label, b: b.label, type: st });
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
      hourBranch: hasTime ? o.hour[1] : null,
      hourStem: hasTime ? o.hour[0] : null,
      elementCount,
      dominant: sorted[0],
      lacking: sorted[sorted.length - 1],
      tenGods,
      godCount,
      godTotal,
      godDominant: godSorted[0],
      godLacking: godSorted[godSorted.length - 1],
      relations,
      key: `${o.year}${o.month}${o.day}${hasTime ? o.hour : ""}`
    };
  }
  var dayCache = /* @__PURE__ */ new Map();
  function computeTodayIljin(date = /* @__PURE__ */ new Date()) {
    const iso = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    if (dayCache.has(iso)) return dayCache.get(iso);
    const [y, m, d] = iso.split("-").map(Number);
    const res = (0, import_manseryeok.calculateFourPillars)({ year: y, month: m, day: d, hour: 12, minute: 0 });
    const o = res.toObject();
    const info = {
      date: iso,
      pillar: o.day,
      stem: o.day[0],
      branch: o.day[1],
      stemElement: STEM_ELEMENT[STEMS.indexOf(o.day[0])],
      branchElement: BRANCH_ELEMENT[BRANCHES.indexOf(o.day[1])],
      monthPillar: o.month,
      yearPillar: o.year,
      index: (STEMS.indexOf(o.day[0]) - BRANCHES.indexOf(o.day[1]) + 120) % 10
      // 60갑자 내 순번 보조값
    };
    dayCache.set(iso, info);
    return info;
  }
  function iljinAffinity(saju, iljin) {
    const el = elementRelation(iljin.stemElement, saju.dayElement);
    let v = el.type === "\uC0DD" ? 5 : el.type === "\uBE44" ? 2 : -4;
    const br = branchRelation(iljin.branch, saju.dayBranch);
    v += br === "\uC721\uD569" || br === "\uC0BC\uD569" ? 5 : br === "\uCDA9" ? -6 : br === "\uD615" ? -3 : br === "\uD30C" || br === "\uD574" ? -2 : 0;
    return Math.max(-10, Math.min(10, v));
  }
  function computeFlow(saju, date = /* @__PURE__ */ new Date()) {
    const y = date.getFullYear();
    const yearPillar = (0, import_manseryeok.calculateFourPillars)({ year: y, month: 7, day: 1, hour: 12, minute: 0 }).toObject().year;
    const monthPillar = (0, import_manseryeok.calculateFourPillars)({
      year: y,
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
      year: piece(yearPillar, `${y}\uB144 ${yearPillar}\uB144`),
      month: piece(monthPillar, `${date.getMonth() + 1}\uC6D4 ${monthPillar}\uC6D4`)
    };
  }

  // src/core/mbti.js
  var AXES = [
    { key: "EI", letters: ["E", "I"], name: "\uC5D0\uB108\uC9C0", diff: "\uCDA9\uC804 \uBC29\uC2DD\uC774 \uB2E4\uB984" },
    { key: "NS", letters: ["N", "S"], name: "\uAD00\uC2EC\uC0AC", diff: "\uAD00\uC2EC\uC0AC\uC758 \uBC29\uD5A5\uC774 \uB2E4\uB984" },
    { key: "TF", letters: ["T", "F"], name: "\uB9D0\uD22C", diff: "\uB9D0\uD22C\uC758 \uC628\uB3C4\uAC00 \uB2E4\uB984" },
    { key: "JP", letters: ["J", "P"], name: "\uC18D\uB3C4", diff: "\uD558\uB8E8\uB97C \uAD74\uB9AC\uB294 \uC18D\uB3C4\uAC00 \uB2E4\uB984" }
  ];
  function normalizeMbti(v) {
    const s = String(v || "").toUpperCase().replace(/[^A-Z]/g, "");
    return /^[EI][NS][TF][JP]$/.test(s) ? s : null;
  }
  var MBTI_UNKNOWN_LABEL = "MBTI \uBAA8\uB984";
  function mbtiLabel(v) {
    return normalizeMbti(v) || MBTI_UNKNOWN_LABEL;
  }
  function axisDiffs(a, b) {
    return AXES.map((ax, i) => ({
      ...ax,
      a: a[i],
      b: b[i],
      same: a[i] === b[i]
    }));
  }
  function toneKeyOf(ma, mb) {
    const d = axisDiffs(ma, mb);
    const diffCount = d.filter((x) => !x.same).length;
    if (diffCount === 0) return "same";
    if (diffCount >= 3) return "alien";
    if (!d[2].same && !d[3].same) return "alien";
    if (!d[2].same) return "interpreter";
    if (!d[3].same) return "speed";
    if (!d[0].same) return "battery";
    if (!d[1].same) return "interest";
    return "same";
  }

  // src/content/cognitive.js
  var STACKS = {
    ISTJ: ["Si", "Te", "Fi", "Ne"],
    ISFJ: ["Si", "Fe", "Ti", "Ne"],
    INFJ: ["Ni", "Fe", "Ti", "Se"],
    INTJ: ["Ni", "Te", "Fi", "Se"],
    ISTP: ["Ti", "Se", "Ni", "Fe"],
    ISFP: ["Fi", "Se", "Ni", "Te"],
    INFP: ["Fi", "Ne", "Si", "Te"],
    INTP: ["Ti", "Ne", "Si", "Fe"],
    ESTP: ["Se", "Ti", "Fe", "Ni"],
    ESFP: ["Se", "Fi", "Te", "Ni"],
    ENFP: ["Ne", "Fi", "Te", "Si"],
    ENTP: ["Ne", "Ti", "Fe", "Si"],
    ESTJ: ["Te", "Si", "Ne", "Fi"],
    ESFJ: ["Fe", "Si", "Ne", "Ti"],
    ENFJ: ["Fe", "Ni", "Se", "Ti"],
    ENTJ: ["Te", "Ni", "Se", "Fi"]
  };
  var FUNC = {
    Ne: { family: "perception", axis: "N", attitude: "e", plain: "\uAC00\uB2A5\uC131\uBD80\uD130 \uD6D1\uB294" },
    Ni: { family: "perception", axis: "N", attitude: "i", plain: "\uACB0\uB860\uBD80\uD130 \uBCF4\uB294" },
    Se: { family: "perception", axis: "S", attitude: "e", plain: "\uC9C0\uAE08 \uD604\uC7A5\uC744 \uBCF4\uB294" },
    Si: { family: "perception", axis: "S", attitude: "i", plain: "\uD574\uBCF8 \uAC83\uACFC \uBE44\uAD50\uD558\uB294" },
    Te: { family: "judgment", axis: "T", attitude: "e", plain: "\uBC16\uC5D0\uC11C \uC815\uB9AC\uD558\uB294" },
    Ti: { family: "judgment", axis: "T", attitude: "i", plain: "\uC548\uC5D0\uC11C \uB9DE\uCDB0\uBCF4\uB294" },
    Fe: { family: "judgment", axis: "F", attitude: "e", plain: "\uBD84\uC704\uAE30\uBD80\uD130 \uB9DE\uCD94\uB294" },
    Fi: { family: "judgment", axis: "F", attitude: "i", plain: "\uB0B4 \uAE30\uC900\uBD80\uD130 \uBCF4\uB294" }
  };
  var TYPE_PROFILE = {
    ISTJ: {
      headline: "\uD574\uBCF8 \uAC78\uB85C \uC815\uB9AC\uD558\uB294 \uC0AC\uB78C",
      decision: "\uD55C \uBC88 \uD574\uBCF8 \uBC29\uC2DD \uC911\uC5D0 \uC81C\uC77C \uC548\uC804\uD55C \uAC78 \uACE0\uB984. \uC0C8\uB85C\uC6CC\uB3C4 \uAC80\uC99D\uC774 \uC548 \uB418\uBA74 \uC548 \uAC10.",
      conflict: "\uB9D0\uB85C \uAE38\uAC8C \uC548 \uC2F8\uC6C0. \uAE30\uC900\uC744 \uC5B4\uACBC\uC73C\uBA74 \uC870\uC6A9\uD788 \uAC70\uB9AC\uB97C \uB450\uACE0, \uB2E4\uC74C\uBD80\uD130 \uADF8 \uC77C\uC744 \uC548 \uB9E1\uAE40.",
      emotion: "\uC88B\uB2E4\uB294 \uB9D0\uC744 \uC798 \uC548 \uD568. \uB300\uC2E0 \uCC59\uACA8\uB193\uACE0, \uADF8\uAC78 \uBABB \uC54C\uC544\uBCF4\uBA74 \uC11C\uC6B4\uD574\uD568.",
      speed: "\uB290\uB9AC\uAC8C \uC2DC\uC791\uD558\uB294\uB370 \uD55C \uBC88 \uAD74\uB7EC\uAC00\uBA74 \uC548 \uBA48\uCDA4. \uC911\uAC04\uC5D0 \uAC11\uC790\uAE30 \uBC14\uAFB8\uB294 \uAC78 \uC81C\uC77C \uC2EB\uC5B4\uD568.",
      approach: "\uBC14\uAFB8\uC790\uB294 \uB9D0\uBCF4\uB2E4 \uC65C \uBC14\uAFD4\uC57C \uD558\uB294\uC9C0 \uADFC\uAC70\uB97C \uBA3C\uC800 \uC8FC\uAE30. \uD55C \uBC88 \uBBFF\uC73C\uBA74 \uC624\uB798 \uAC10.",
      avoid: "\uC57D\uC18D\uC744 \uB2F9\uC77C\uC5D0 \uBC14\uAFB8\uB294 \uAC83. \uADF8 \uD55C \uBC88\uC73C\uB85C \uB2E4\uC74C \uC57D\uC18D\uC740 \uC548 \uC7A1\uC74C."
    },
    ISFJ: {
      headline: "\uBA3C\uC800 \uCC59\uACA8\uB193\uACE0 \uB9D0\uC740 \uC548 \uD558\uB294 \uC0AC\uB78C",
      decision: "\uC0AC\uB78C\uB4E4\uC774 \uC5B4\uB5BB\uAC8C \uB290\uB084\uC9C0\uB97C \uBA3C\uC800 \uACC4\uC0B0\uD568. \uADF8\uB798\uC11C \uACB0\uC815\uC774 \uB2A6\uACE0, \uB2A6\uC740 \uAC78 \uD2F0 \uC548 \uB0C4.",
      conflict: "\uADF8 \uC790\uB9AC\uC5D0\uC11C \uBABB \uD654\uB0C4. \uC9D1\uC5D0 \uC640\uC11C \uD63C\uC790 \uC815\uB9AC\uD558\uACE0, \uB2E4\uC74C \uB0A0 \uC870\uC6A9\uD788 \uB2EC\uB77C\uC9D0.",
      emotion: "\uC88B\uC73C\uBA74 \uB354 \uCC59\uAE30\uACE0, \uC11C\uC6B4\uD558\uBA74 \uB35C \uCC59\uAE40. \uB9D0\uB85C\uB294 \uB05D\uAE4C\uC9C0 \uC548 \uAEBC\uB0C4.",
      speed: "\uC815\uD574\uC9C4 \uC21C\uC11C\uB300\uB85C \uD574\uC57C \uB9C8\uC74C\uC774 \uB193\uC784. \uC911\uAC04\uC5D0 \uB07C\uC5B4\uB4E4\uBA74 \uB2E4 \uD750\uD2B8\uB7EC\uC9D0.",
      approach: "\uD574\uC900 \uAC78 \uD55C \uBC88 \uAD6C\uCCB4\uC801\uC73C\uB85C \uC9DA\uC5B4\uC8FC\uAE30. \uADF8 \uD55C\uB9C8\uB514\uBA74 \uB2E4\uC74C\uC5D0\uB3C4 \uB354 \uCC59\uAE40.",
      avoid: "\uCC59\uACA8\uC900 \uAC78 \uB2F9\uC5F0\uD558\uAC8C \uB118\uAE30\uB294 \uAC83. \uC138 \uBC88 \uC9C0\uB098\uBA74 \uB9C8\uC74C\uC774 \uB2EB\uD798."
    },
    INFJ: {
      headline: "\uD55C \uBC88\uC5D0 \uACB0\uB860\uBD80\uD130 \uBCF4\uB294 \uC0AC\uB78C",
      decision: "\uC5EC\uB7EC \uC598\uAE30 \uB4E3\uB2E4\uAC00 \uAC11\uC790\uAE30 \uACB0\uB860\uC774 \uC634. \uADFC\uB370 \uADF8 \uACB0\uB860\uC774 \uC5B4\uB514\uC11C \uB098\uC654\uB294\uC9C0\uB294 \uC124\uBA85\uC744 \uBABB \uD568.",
      conflict: "\uC2F8\uC6B0\uBA74 \uC870\uC6A9\uD574\uC9D0. \uADF8 \uC2DC\uAC04\uC5D0 \uAD00\uACC4 \uC804\uCCB4\uB97C \uB2E4\uC2DC \uBD04. \uD55C \uBC88 \uC815\uB9AC\uB418\uBA74 \uC798 \uC548 \uB3CC\uC544\uC634.",
      emotion: "\uC0C1\uB300 \uAE30\uBD84\uC740 \uBE68\uB9AC \uC77D\uB294\uB370, \uB0B4 \uAE30\uBD84\uC740 \uD55C\uCC38 \uB4A4\uC5D0 \uB9D0\uD568.",
      speed: "\uC0DD\uAC01\uC740 \uC624\uB798 \uD558\uB294\uB370 \uACB0\uC815\uC740 \uAC11\uC790\uAE30 \uD568. \uADF8\uB798\uC11C \uC606\uC5D0 \uC788\uB294 \uC0AC\uB78C\uC774 \uB2F9\uD669\uD568.",
      approach: "\uACB0\uB860\uC744 \uCE90\uBB3B\uAE30\uBCF4\uB2E4 \uB124\uAC00 \uBCF8 \uAC78 \uD558\uB098 \uB9D0\uD574\uC8FC\uAE30. \uADF8\uB7EC\uBA74 \uBB38\uC774 \uC5F4\uB9BC.",
      avoid: '"\uC65C \uADF8\uB807\uAC8C\uAE4C\uC9C0 \uC0DD\uAC01\uD574?"\uB77C\uACE0 \uBAB0\uC544\uBD99\uC774\uB294 \uAC83. \uADF8 \uC21C\uAC04 \uC548\uCABD \uBB38\uC774 \uB2EB\uD798.'
    },
    INTJ: {
      headline: "\uD63C\uC790 \uACB0\uB860 \uB0B4\uACE0 \uD63C\uC790 \uBC00\uACE0 \uAC00\uB294 \uC0AC\uB78C",
      decision: "\uC548\uC5D0\uC11C \uC774\uBBF8 \uB2F5\uC774 \uB098\uC640 \uC788\uC74C. \uD68C\uC758\uB294 \uB2F5\uC744 \uACE0\uB974\uB294 \uC790\uB9AC\uAC00 \uC544\uB2C8\uB77C \uD655\uC778\uD558\uB294 \uC790\uB9AC\uC784.",
      conflict: "\uAC10\uC815\uBCF4\uB2E4 \uC815\uB9AC\uBD80\uD130. \uC0C1\uB300\uAC00 \uC704\uB85C\uB97C \uC6D0\uD574\uB3C4 \uACB0\uB860\uBD80\uD130 \uAEBC\uB0B4\uC11C \uCC28\uAC11\uAC8C \uB4E4\uB9BC.",
      emotion: "\uB9D0\uB85C \uC548 \uD568. \uB300\uC2E0 \uD574\uACB0\uD574\uC90C. \uADF8\uAC8C \uB0B4 \uBC29\uC2DD\uC758 \uC560\uC815\uC778\uB370 \uC0C1\uB300\uB294 \uADF8\uAC78 \uBAA8\uB984.",
      speed: "\uC18D\uB3C4\uB294 \uBE60\uB978\uB370 \uACFC\uC815\uC744 \uC548 \uC124\uBA85\uD568. \uADF8\uB798\uC11C \uAC19\uC774 \uD558\uB294 \uC0AC\uB78C\uC774 \uC790\uAFB8 \uB4A4\uCC98\uC9D0.",
      approach: "\uACB0\uB860\uB9CC \uB9D0\uACE0 \uC774\uC720\uB97C \uD55C \uC904 \uBD99\uC5EC\uC8FC\uAE30. \uADF8 \uD55C \uC904\uC774\uBA74 \uD6E8\uC52C \uBD80\uB4DC\uB7EC\uC6CC\uC9D0.",
      avoid: "\uAC10\uC815\uB9CC\uC73C\uB85C \uBC00\uC5B4\uBD99\uC774\uB294 \uAC83. \uC815\uB9AC\uAC00 \uC548 \uB418\uBA74 \uC544\uC608 \uB300\uD654\uB97C \uC548 \uD568."
    },
    ISTP: {
      headline: "\uC77C\uB2E8 \uB9CC\uC838\uBCF4\uACE0 \uACE0\uCE58\uB294 \uC0AC\uB78C",
      decision: "\uC774\uB860\uBCF4\uB2E4 \uC9C1\uC811 \uD574\uBCF4\uACE0 \uC815\uD568. \uC124\uBA85\uC744 \uC694\uAD6C\uD558\uBA74 \uADC0\uCC2E\uC544\uD568.",
      conflict: "\uC2F8\uC6B0\uBA74 \uC790\uB9AC\uB97C \uB738. \uC815\uB9AC\uB420 \uB54C\uAE4C\uC9C0 \uC548 \uB3CC\uC544\uC624\uACE0, \uB3CC\uC544\uC624\uBA74 \uC544\uBB34 \uC77C \uC5C6\uB358 \uAC83\uCC98\uB7FC \uD568.",
      emotion: "\uC88B\uC544\uD558\uB294 \uAC74 \uAC19\uC774 \uD574\uBCF4\uC790\uACE0 \uD568. \uB9D0\uB85C \uD45C\uD604\uD558\uB294 \uAC74 \uC5B4\uC0C9\uD574\uD568.",
      speed: "\uB2F9\uC7A5 \uAE09\uD55C \uAC83\uBD80\uD130 \uCC98\uB9AC\uD568. \uACC4\uD68D\uD45C\uBCF4\uB2E4 \uC190\uC774 \uBA3C\uC800 \uAC10.",
      approach: "\uB9D0\uB85C \uCE90\uBB3B\uC9C0 \uB9D0\uACE0 \uAC19\uC774 \uD574\uBCFC \uC77C\uC744 \uD558\uB098 \uB9CC\uB4E4\uAE30. \uC190\uC774 \uC6C0\uC9C1\uC774\uBA74 \uB9C8\uC74C\uB3C4 \uC6C0\uC9C1\uC784.",
      avoid: "\uAC10\uC815 \uC598\uAE30\uB97C \uAE38\uAC8C \uB044\uB294 \uAC83. \uB2F5\uC774 \uC5C6\uC73C\uBA74 \uC790\uB9AC\uB97C \uB738."
    },
    ISFP: {
      headline: "\uB0B4 \uAE30\uC900\uC5D0 \uC548 \uB9DE\uC73C\uBA74 \uC870\uC6A9\uD788 \uBE60\uC9C0\uB294 \uC0AC\uB78C",
      decision: "\uC88B\uACE0 \uC2EB\uC74C\uC774 \uBA3C\uC800 \uC634. \uC774\uC720\uB97C \uB300\uB77C\uBA74 \uB300\uB294\uB370, \uACB0\uC815\uC740 \uC774\uBBF8 \uB05D\uB098 \uC788\uC74C.",
      conflict: "\uB9D0\uB85C \uC548 \uC2F8\uC6C0. \uADF8\uB0E5 \uC870\uC6A9\uD788 \uBA40\uC5B4\uC9D0. \uC0C1\uB300\uB294 \uC65C\uC778\uC9C0 \uBAA8\uB984.",
      emotion: "\uB9C8\uC74C\uC740 \uAE4A\uC740\uB370 \uB9D0\uB85C\uB294 \uD55C \uB9C8\uB514\uB3C4 \uC548 \uD568. \uD589\uB3D9\uC73C\uB85C\uB9CC \uD45C\uD604\uD568.",
      speed: "\uC9C0\uAE08 \uAE30\uBD84\uC774 \uC6C0\uC9C1\uC5EC\uC57C \uC2DC\uC791\uD568. \uAC15\uC694\uD558\uBA74 \uB354 \uC548 \uD568.",
      approach: "\uC120\uD0DD\uC9C0\uB97C \uB450 \uAC1C\uB9CC \uC8FC\uAE30. \uADF8\uB9AC\uACE0 \uACB0\uACFC\uB97C \uC7AC\uCD09\uD558\uC9C0 \uC54A\uAE30.",
      avoid: "\uD2C0\uC5D0 \uB9DE\uCDB0 \uC7AC\uCD09\uD558\uB294 \uAC83. \uADF8 \uC21C\uAC04 \uB9C8\uC74C\uC774 \uB2EB\uD798."
    },
    INFP: {
      headline: "\uB9C8\uC74C\uC18D\uC5D0\uC11C \uC624\uB798 \uC815\uB9AC\uD558\uB294 \uC0AC\uB78C",
      decision: "\uB0B4\uAC00 \uC633\uB2E4\uACE0 \uB290\uB07C\uB294 \uCABD\uC744 \uACE0\uB984. \uC190\uD574 \uBD10\uB3C4 \uADF8\uCABD.",
      conflict: "\uADF8 \uC790\uB9AC\uC5D0\uC120 \uB9D0 \uBABB \uD558\uACE0, \uBC24\uC0C8 \uC2DC\uB098\uB9AC\uC624 \uC500. \uB2E4\uC74C \uB0A0 \uAC11\uC790\uAE30 \uACB0\uB860\uC744 \uD1B5\uBCF4\uD568.",
      emotion: "\uB9C8\uC74C\uC774 \uD06C\uAC8C \uC6C0\uC9C1\uC774\uB294\uB370, \uB9D0\uB85C \uAEBC\uB0B4\uBA74 \uC774\uC0C1\uD574\uC838\uC11C \uC548 \uAEBC\uB0C4.",
      speed: "\uD558\uACE0 \uC2F6\uC5B4\uC9C0\uBA74 \uBC24\uC0C8 \uD568. \uD558\uAE30 \uC2EB\uC73C\uBA74 \uB9C8\uAC10\uAE4C\uC9C0 \uC548 \uD568.",
      approach: "\uD310\uB2E8\uD558\uC9C0 \uC54A\uACE0 \uB4E4\uC5B4\uC8FC\uAE30. \uB2E4\uC74C \uB0A0 \uB9D0\uD574\uB3C4 \uB2A6\uC9C0 \uC54A\uB2E4\uACE0 \uC54C\uB824\uC8FC\uAE30.",
      avoid: '"\uADF8\uAC8C \uC65C \uBB38\uC81C\uC57C?"\uB77C\uACE0 \uC815\uB9AC\uD574\uBC84\uB9AC\uB294 \uAC83. \uADF8 \uB9D0\uC5D0 \uC548\uCABD\uC73C\uB85C \uB4E4\uC5B4\uAC10.'
    },
    INTP: {
      headline: "\uB05D\uAE4C\uC9C0 \uB530\uC838\uBCF4\uACE0 \uB098\uC11C \uC6C0\uC9C1\uC774\uB294 \uC0AC\uB78C",
      decision: "\uC77C\uB2E8 \uB2E4 \uB530\uC838\uBD04. \uACB0\uB860\uC774 \uC548 \uB098\uBA74 \uACB0\uC815\uC744 \uBBF8\uB8E8\uACE0, \uBBF8\uB8EC \uAC78 \uC778\uC815\uC740 \uC548 \uD568.",
      conflict: "\uB17C\uB9AC\uB85C \uC774\uAE30\uB824 \uD568. \uC774\uAE30\uACE0 \uB098\uC11C \uAD00\uACC4\uAC00 \uC0C1\uD55C \uAC78 \uB098\uC911\uC5D0 \uC54E.",
      emotion: "\uAC10\uC815 \uC598\uAE30\uAC00 \uB098\uC624\uBA74 \uBD84\uC11D\uBD80\uD130 \uD568. \uC704\uB85C\uAC00 \uC544\uB2C8\uB77C \uD574\uC124\uC744 \uC90C.",
      speed: "\uC0DD\uAC01\uC740 \uBE60\uB978\uB370 \uC2E4\uD589\uC740 \uB2A6\uC74C. \uC644\uBCBD\uD574\uC9C8 \uB54C\uAE4C\uC9C0 \uC548 \uAEBC\uB0C4.",
      approach: "\uACB0\uB860\uC744 \uC7AC\uCD09\uD558\uC9C0 \uB9D0\uACE0 \uBCC0\uC218\uB9CC \uD558\uB098 \uB358\uC838\uC8FC\uAE30. \uADF8\uB7EC\uBA74 \uC2A4\uC2A4\uB85C \uAD74\uB9BC.",
      avoid: '"\uADF8\uB9CC \uC0DD\uAC01\uD558\uACE0 \uC815\uD574"\uB77C\uACE0 \uB04A\uB294 \uAC83. \uADF8 \uC21C\uAC04 \uB300\uD654\uAC00 \uB2EB\uD798.'
    },
    ESTP: {
      headline: "\uC77C\uB2E8 \uBD80\uB52A\uD788\uACE0 \uC218\uC2B5\uD558\uB294 \uC0AC\uB78C",
      decision: "\uC9C0\uAE08 \uB208\uC55E\uC5D0 \uC788\uB294 \uAC78\uB85C \uBC14\uB85C \uC815\uD568. \uB098\uC911 \uC77C\uC740 \uB098\uC911\uC5D0 \uC0DD\uAC01\uD568.",
      conflict: "\uADF8 \uC790\uB9AC\uC5D0\uC11C \uBC14\uB85C \uB9D0\uD568. \uB05D\uB098\uBA74 \uAE08\uBC29 \uC78A\uB294\uB370, \uC0C1\uB300\uB294 \uC544\uC9C1 \uAE30\uC5B5\uD568.",
      emotion: "\uC88B\uC73C\uBA74 \uBC14\uB85C \uD589\uB3D9\uC73C\uB85C \uBCF4\uC5EC\uC90C. \uC11C\uC6B4\uD55C \uAC74 \uB9D0 \uC548 \uD558\uACE0 \uB118\uAE40.",
      speed: "\uC2DC\uC791\uC774 \uBE60\uB974\uACE0 \uB9C8\uBB34\uB9AC\uAC00 \uB2A6\uC74C. \uC911\uAC04\uC5D0 \uC7AC\uBC0C\uB294 \uAC8C \uC0DD\uAE30\uBA74 \uADF8\uCABD\uC73C\uB85C \uAC10.",
      approach: "\uAE38\uAC8C \uC124\uBA85\uD558\uC9C0 \uB9D0\uACE0 \uC9C0\uAE08 \uD560 \uC77C \uD558\uB098\uB85C \uB9D0 \uAC78\uAE30. \uBAB8\uC774 \uBA3C\uC800 \uC6C0\uC9C1\uC784.",
      avoid: "\uACC4\uD68D\uD45C\uB97C \uB4E4\uC774\uBBF8\uB294 \uAC83. \uADF8 \uC21C\uAC04 \uD765\uC774 \uAEBC\uC9D0."
    },
    ESFP: {
      headline: "\uC9C0\uAE08 \uC774 \uC21C\uAC04\uC5D0 \uC81C\uC77C \uBA3C\uC800 \uBC18\uC751\uD558\uB294 \uC0AC\uB78C",
      decision: "\uC9C0\uAE08 \uAE30\uBD84\uC774 \uC88B\uC740 \uCABD\uC744 \uACE0\uB984. \uACC4\uD68D\uD45C\uB300\uB85C \uD558\uBA74 \uC624\uD788\uB824 \uC9C0\uCE68.",
      conflict: "\uAC10\uC815\uC774 \uBC14\uB85C \uC62C\uB77C\uC634. \uB2E4 \uC3DF\uC544\uB0B4\uACE0 \uB098\uBA74 \uAE08\uBC29 \uAD1C\uCC2E\uC544\uC9D0.",
      emotion: "\uD2F0\uAC00 \uB2E4 \uB0A8. \uC228\uAE30\uB824 \uD574\uB3C4 \uC5BC\uAD74\uC5D0 \uC368 \uC788\uC74C.",
      speed: "\uC9C0\uAE08 \uC7AC\uBC0C\uC73C\uBA74 \uBC24\uC0C8\uACE0, \uC544\uB2C8\uBA74 \uC548 \uD568. \uAFB8\uC900\uD568\uC774 \uC81C\uC77C \uC5B4\uB824\uC6C0.",
      approach: "\uAC19\uC774 \uC2E0\uB0A0 \uC77C\uC744 \uBA3C\uC800 \uB9CC\uB4E4\uAE30. \uAE30\uBD84\uC774 \uC62C\uB77C\uC624\uBA74 \uBB50\uB4E0 \uD574\uC90C.",
      avoid: "\uBD84\uC704\uAE30 \uC548 \uB9DE\uCD94\uACE0 \uD63C\uC790 \uAC00\uB77C\uC549\uB294 \uAC83. \uADF8 \uC606\uC5D0\uC11C \uAE30\uC6B4\uC744 \uB2E4 \uC500."
    },
    ENFP: {
      headline: "\uAC00\uB2A5\uC131\uBD80\uD130 \uBCF4\uACE0 \uB9C8\uC74C\uC774 \uB530\uB77C\uAC00\uB294 \uC0AC\uB78C",
      decision: "\uC7AC\uBC0C\uC5B4 \uBCF4\uC774\uBA74 \uC77C\uB2E8 \uC2DC\uC791\uD568. \uC815\uB9AC\uB294 \uB098\uC911\uC5D0, \uC548 \uD558\uBA74 \uC548 \uD568.",
      conflict: "\uC2F8\uC6B0\uBA74 \uAC10\uC815\uC774 \uD06C\uAC8C \uC62C\uB77C\uC634. \uADFC\uB370 \uAE08\uBC29 \uD480\uB9AC\uACE0, \uC0C1\uB300\uB294 \uC544\uC9C1 \uC544\uD514.",
      emotion: "\uC88B\uC73C\uBA74 \uB2E4 \uD45C\uD604\uD558\uB294\uB370, \uC11C\uC6B4\uD55C \uAC74 \uC6C3\uC73C\uBA74\uC11C \uB118\uAE30\uACE0 \uD63C\uC790 \uC0AD\uC784.",
      speed: "\uC2DC\uC791\uC740 \uC81C\uC77C \uBE60\uB984. \uB9C8\uBB34\uB9AC\uB294 \uC81C\uC77C \uB2A6\uC74C.",
      approach: "\uC0C8 \uC598\uAE30\uB97C \uD558\uB098 \uB358\uC838\uC8FC\uAE30. \uAD00\uC2EC\uC774 \uC0DD\uAE30\uBA74 \uADF8\uCABD\uC73C\uB85C \uB2EC\uB824\uC634.",
      avoid: '"\uADF8\uAC74 \uC774\uBBF8 \uD574\uBD24\uC5B4"\uB77C\uACE0 \uBBF8\uB9AC \uC790\uB974\uB294 \uAC83. \uADF8 \uD55C\uB9C8\uB514\uC5D0 \uC2DD\uC74C.'
    },
    ENTP: {
      headline: "\uC77C\uB2E8 \uB4A4\uC9D1\uC5B4\uBCF4\uACE0 \uC0DD\uAC01\uD558\uB294 \uC0AC\uB78C",
      decision: "\uBC18\uB300\uD3B8\uC5D0\uC11C \uD55C \uBC88 \uB530\uC838\uBCF4\uACE0 \uC815\uD568. \uADF8\uB798\uC11C \uD655\uC815\uC744 \uC798 \uC548 \uD568.",
      conflict: "\uB9D0\uB85C \uC7AC\uBC0C\uAC8C \uC2F8\uC6C0. \uC0C1\uB300\uAC00 \uC9C4\uC9C0\uD558\uAC8C \uBC1B\uC73C\uBA74 \uADF8\uB54C \uB09C\uCC98\uD574\uC9D0.",
      emotion: "\uB18D\uB2F4\uC73C\uB85C \uB2E4 \uB118\uAE40. \uC9C4\uC9C0\uD558\uAC8C \uBB3C\uC73C\uBA74 \uC624\uD788\uB824 \uB9D0\uC774 \uC5C6\uC5B4\uC9D0.",
      speed: "\uC2DC\uC791\uC740 \uBE60\uB978\uB370 \uB9C8\uBB34\uB9AC\uB294 \uC548 \uD568. \uC0C8 \uC544\uC774\uB514\uC5B4\uAC00 \uC624\uBA74 \uD310\uC744 \uAC08\uC544\uC5CE\uC74C.",
      approach: "\uACB0\uB860\uC744 \uAC15\uC694\uD558\uC9C0 \uB9D0\uACE0 \uBC18\uB300 \uC758\uACAC\uC744 \uD558\uB098 \uB358\uC838\uC8FC\uAE30. \uADF8\uB7EC\uBA74 \uC2A4\uC2A4\uB85C \uC815\uB9AC\uD568.",
      avoid: '"\uC9C4\uC9C0\uD558\uAC8C \uC880 \uD574"\uB77C\uACE0 \uB204\uB974\uB294 \uAC83. \uADF8 \uC21C\uAC04 \uB18D\uB2F4\uC73C\uB85C \uB3C4\uB9DD\uAC10.'
    },
    ESTJ: {
      headline: "\uC815\uD558\uACE0 \uBC00\uC5B4\uBD99\uC774\uB294 \uC0AC\uB78C",
      decision: "\uAE30\uC900\uC5D0 \uB9DE\uB294 \uCABD\uC73C\uB85C \uBC14\uB85C \uC815\uD568. \uD68C\uC758\uB97C \uAE38\uAC8C \uC548 \uD568.",
      conflict: "\uB9DE\uB294 \uB9D0\uC774\uBA74 \uC138\uAC8C \uB9D0\uD568. \uC774\uAE30\uACE0 \uB098\uC11C \uC0C1\uB300 \uAE30\uBD84\uC740 \uB098\uC911\uC5D0 \uBD04.",
      emotion: "\uCE6D\uCC2C\uBCF4\uB2E4 \uC9C0\uC801\uC774 \uBA3C\uC800 \uB098\uAC10. \uC560\uC815\uC740 \uC77C\uC744 \uB9E1\uAE30\uB294 \uBC29\uC2DD\uC73C\uB85C \uD45C\uD604\uD568.",
      speed: "\uBE60\uB974\uAC8C \uC815\uD558\uACE0 \uBE60\uB974\uAC8C \uAD74\uB9BC. \uB2A6\uB294 \uC0AC\uB78C\uC744 \uBABB \uACAC\uB524.",
      approach: "\uACB0\uB860\uC744 \uBA3C\uC800 \uC778\uC815\uD574\uC8FC\uACE0 \uD560 \uB9D0\uC744 \uD558\uAE30. \uC21C\uC11C\uB9CC \uBC14\uAFD4\uB3C4 \uB2E4 \uBC1B\uC544\uB4E4\uC784.",
      avoid: "\uACB0\uB860\uC744 \uC548 \uC815\uD558\uACE0 \uACC4\uC18D \uC598\uAE30\uB9CC \uB298\uC5B4\uB193\uB294 \uAC83. \uADF8 \uC21C\uAC04 \uC2E0\uB8B0\uAC00 \uAE4E\uC784."
    },
    ESFJ: {
      headline: "\uBD84\uC704\uAE30 \uB9DE\uCD94\uB290\uB77C \uC81C\uC77C \uBC14\uC05C \uC0AC\uB78C",
      decision: "\uB2E4\uB4E4 \uC5B4\uB5BB\uAC8C \uB290\uB084\uC9C0\uB97C \uBA3C\uC800 \uBD04. \uADF8\uB798\uC11C \uACB0\uC815\uC774 \uB2A6\uACE0, \uB2A6\uC740 \uAC78 \uC228\uAE40.",
      conflict: "\uADF8 \uC790\uB9AC\uC5D0\uC11C \uB9D0\uC740 \uC548 \uD558\uACE0, \uB300\uC2E0 \uBD84\uC704\uAE30\uB85C \uD2F0 \uB0C4. \uC0C1\uB300\uB294 \uB208\uCE58\uB85C \uC54C\uC544\uC57C \uD568.",
      emotion: "\uB2E4 \uD45C\uD604\uD558\uACE0 \uD655\uC778\uBC1B\uC544\uC57C \uC548\uC2EC\uD568. \uBB34\uBC18\uC751\uC774 \uC81C\uC77C \uBB34\uC11C\uC6C0.",
      speed: "\uC0AC\uB78C \uCC59\uAE30\uB290\uB77C \uB0B4 \uC77C\uC774 \uBC00\uB9BC. \uB9C8\uAC10\uC740 \uC9C0\uD0A4\uB294\uB370 \uCCB4\uB825\uC774 \uBA3C\uC800 \uB0A8.",
      approach: "\uACE0\uB9D9\uB2E4\uACE0 \uB9D0\uB85C \uD655\uC778\uD574\uC8FC\uAE30. \uADF8 \uD55C\uB9C8\uB514\uAC00 \uC5F0\uB8CC\uC784.",
      avoid: "\uBC18\uC751 \uC5C6\uC774 \uB118\uAE30\uB294 \uAC83. \uB2F5\uC774 \uC5C6\uC73C\uBA74 \uD63C\uC790 \uACC4\uC18D \uD574\uC11D\uD568."
    },
    ENFJ: {
      headline: "\uC0AC\uB78C \uBC29\uD5A5\uBD80\uD130 \uC7A1\uC544\uC8FC\uB294 \uC0AC\uB78C",
      decision: "\uC774 \uC0AC\uB78C\uC774 \uC5B4\uB514\uB85C \uAC00\uC57C \uD558\uB294\uC9C0\uB97C \uBA3C\uC800 \uBD04. \uADF8\uB798\uC11C \uB0B4 \uACB0\uC815\uC740 \uB4A4\uB85C \uBC00\uB9BC.",
      conflict: "\uC2F8\uC6B0\uBA74 \uC0C1\uB300 \uAC10\uC815\uBD80\uD130 \uC815\uB9AC\uD574\uC90C. \uB0B4 \uC11C\uC6B4\uD568\uC740 \uB098\uC911\uC5D0 \uD63C\uC790 \uCC98\uB9AC\uD568.",
      emotion: "\uB9D0\uB85C \uC798 \uD45C\uD604\uD558\uB294\uB370, \uC815\uC791 \uB0B4 \uC598\uAE30\uB294 \uC548 \uD568. \uB2E4\uB4E4 \uB0B4\uAC00 \uAD1C\uCC2E\uC740 \uC904 \uC54E.",
      speed: "\uB0A8\uB4E4 \uC77C\uC815 \uB9DE\uCD94\uB290\uB77C \uB0B4 \uC77C\uC774 \uB2A6\uC5B4\uC9D0. \uB300\uC2E0 \uC2DC\uC791\uD558\uBA74 \uB05D\uAE4C\uC9C0 \uB04C\uACE0 \uAC10.",
      approach: "\uB124\uAC00 \uBB58 \uC6D0\uD558\uB294\uC9C0\uB97C \uBA3C\uC800 \uBB3C\uC5B4\uC8FC\uAE30. \uADF8 \uC9C8\uBB38\uC5D0 \uC57D\uD568.",
      avoid: "\uB124\uAC00 \uD574\uC900 \uAC78 \uBABB \uBCF8 \uCC99\uD558\uB294 \uAC83. \uADF8\uB54C \uC870\uC6A9\uD788 \uC0C1\uCC98\uBC1B\uC74C."
    },
    ENTJ: {
      headline: "\uBAA9\uD45C\uBD80\uD130 \uC815\uD558\uACE0 \uC0AC\uB78C\uC744 \uBD99\uC774\uB294 \uC0AC\uB78C",
      decision: "\uBAA9\uD45C\uAC00 \uC815\uD574\uC9C0\uBA74 \uBC29\uBC95\uC740 \uBC14\uB85C \uC815\uD568. \uB17C\uC758\uAC00 \uAE38\uC5B4\uC9C0\uBA74 \uB2F5\uB2F5\uD574\uD568.",
      conflict: "\uC815\uBA74\uC73C\uB85C \uB9D0\uD568. \uAC10\uC815 \uC598\uAE30\uAC00 \uB098\uC624\uBA74 \uC7A0\uAE50 \uBA48\uCE6B\uD568.",
      emotion: "\uB9D0\uBCF4\uB2E4 \uC2E4\uD589\uC73C\uB85C \uBCF4\uC5EC\uC90C. \uC560\uC815 \uD45C\uD604\uC774 \uC5C5\uBB34 \uC9C0\uC2DC\uCC98\uB7FC \uB098\uAC10.",
      speed: "\uBE60\uB984. \uB290\uB9B0 \uC0AC\uB78C\uC744 \uAE30\uB2E4\uB9AC\uB294 \uAC8C \uC81C\uC77C \uC5B4\uB824\uC6C0.",
      approach: "\uACB0\uB860\uACFC \uC774\uC720\uB97C \uAC19\uC774 \uC8FC\uAE30. \uC774\uC720\uAC00 \uC788\uC73C\uBA74 \uBC14\uB85C \uBC1B\uC544\uB4E4\uC784.",
      avoid: "\uACB0\uB860 \uC5C6\uC774 \uAC10\uC815\uB9CC \uAE38\uAC8C \uB9D0\uD558\uB294 \uAC83. \uADF8 \uC21C\uAC04 \uB300\uD654\uB97C \uC815\uB9AC\uD574\uBC84\uB9BC."
    }
  };
  var ELEMENT_CROSS = {
    decision: {
      \uBAA9: "\uC18D\uC73C\uB85C\uB294 \uC774\uBBF8 \uC55E\uC73C\uB85C \uB098\uAC00 \uC788\uACE0, \uACB0\uC815\uC740 \uADF8\uAC78 \uB4A4\uB530\uB77C\uAC00\uB294 \uCABD. \uADF8\uB798\uC11C \uC815\uD558\uACE0 \uB098\uC11C \uC774\uC720\uB97C \uBD99\uC784.",
      \uD654: "\uC18D\uC5D0\uC11C \uBD88\uC774 \uBD99\uC73C\uBA74 \uACB0\uC815\uC774 \uD55C\uC21C\uAC04. \uB300\uC2E0 \uC5F4\uC774 \uC2DD\uC73C\uBA74 \uAC19\uC740 \uACB0\uC815\uC774 \uD754\uB4E4\uB9BC.",
      \uD1A0: "\uC18D\uC73C\uB85C \uD55C \uBC88 \uC815\uD558\uBA74 \uC798 \uC548 \uD754\uB4E4\uB9BC. \uAC89\uC73C\uB85C\uB294 \uACE0\uBBFC\uD558\uB294 \uCC99\uC744 \uC624\uB798 \uD568.",
      \uAE08: "\uC18D\uC5D0 \uAE30\uC900\uC774 \uC774\uBBF8 \uC11C \uC788\uC5B4\uC11C, \uADF8 \uAE30\uC900\uC5D0 \uC548 \uB9DE\uC73C\uBA74 \uC870\uC6A9\uD788 \uBE60\uC9D0.",
      \uC218: "\uC18D\uC73C\uB85C \uC624\uB798 \uC7AC\uACE0, \uD655\uC2E0\uC774 \uC124 \uB54C\uB9CC \uAC89\uC73C\uB85C \uC815\uD568. \uB2A6\uC5B4 \uBCF4\uC774\uC9C0\uB9CC \uD55C \uBC88 \uC815\uD558\uBA74 \uC548 \uBC14\uAFC8."
    },
    conflict: {
      \uBAA9: "\uC2F8\uC6B0\uBA74 \uC77C\uB2E8 \uBC00\uC5B4\uBD99\uC5EC\uC11C \uB05D\uB0B4\uB824 \uD568. \uC0C1\uB300\uB294 \uADF8\uAC78 \uACF5\uACA9\uC73C\uB85C \uBC1B\uC74C.",
      \uD654: "\uC2F8\uC6B0\uBA74 \uC628\uB3C4\uAC00 \uD655 \uC62C\uB77C\uAC10. \uB2E4 \uC3DF\uACE0 \uB098\uBA74 \uAD1C\uCC2E\uC544\uC9C0\uB294\uB370, \uC0C1\uB300\uB294 \uC544\uC9C1 \uC544\uD514.",
      \uD1A0: "\uC2F8\uC6CC\uB3C4 \uB05D\uAE4C\uC9C0 \uC548 \uD754\uB4E4\uB9BC. \uADF8\uB798\uC11C \uD654\uB09C \uAC74\uC9C0 \uC544\uB2CC\uC9C0 \uC0C1\uB300\uAC00 \uBAA8\uB984.",
      \uAE08: "\uC2F8\uC6B0\uBA74 \uB9D0\uC774 \uC9E7\uC544\uC9C0\uACE0 \uC120\uC774 \uD655\uC2E4\uD574\uC9D0. \uADF8\uAC8C \uC81C\uC77C \uBB34\uC12D\uB2E4\uACE0 \uD568.",
      \uC218: "\uC2F8\uC6B0\uBA74 \uC870\uC6A9\uD788 \uBB3C\uB7EC\uB098 \uD63C\uC790 \uC815\uB9AC\uD568. \uB098\uC624\uBA74 \uC774\uBBF8 \uB9C8\uC74C\uC774 \uC815\uD574\uC838 \uC788\uC74C."
    },
    emotion: {
      \uBAA9: "\uC88B\uC73C\uBA74 \uBC14\uB85C \uD45C\uD604\uD558\uACE0, \uC11C\uC6B4\uD55C \uAC74 \uB118\uAE30\uB2E4\uAC00 \uD55C \uBC88\uC5D0 \uD130\uC9D0.",
      \uD654: "\uAE30\uBD84\uC774 \uC5BC\uAD74\uC5D0 \uB2E4 \uC368 \uC788\uC74C. \uC228\uAE30\uB824 \uD574\uB3C4 \uD2F0\uAC00 \uB0A8.",
      \uD1A0: "\uB9D0\uB85C\uB294 \uC798 \uC548 \uAEBC\uB0B4\uACE0 \uD589\uB3D9\uC73C\uB85C\uB9CC \uD45C\uD604\uD568. \uC54C\uC544\uC8FC\uAE38 \uAE30\uB2E4\uB9BC.",
      \uAE08: "\uC88B\uB2E4\uB294 \uB9D0\uC744 \uC544\uB08C. \uB300\uC2E0 \uD560 \uC77C\uC744 \uC815\uD655\uD788 \uD574\uB193\uACE0 \uADF8\uAC78\uB85C \uBCF4\uC5EC\uC90C.",
      \uC218: "\uB9C8\uC74C\uC774 \uAE4A\uC740\uB370 \uAEBC\uB0B4\uB294 \uD0C0\uC774\uBC0D\uC774 \uB2A6\uC74C. \uADF8\uB798\uC11C \uAD00\uC2EC \uC5C6\uB294 \uC904 \uC54C\uAE30\uB3C4 \uD568."
    },
    speed: {
      \uBAA9: "\uC2DC\uC791\uC740 \uBE60\uB978\uB370 \uB9C8\uBB34\uB9AC\uAC00 \uB2A6\uC74C. \uBC8C\uC5EC\uB193\uACE0 \uC815\uB9AC\uB294 \uB098\uC911.",
      \uD654: "\uBE60\uB974\uAC8C \uC2DC\uC791\uD558\uACE0 \uBE60\uB974\uAC8C \uC2DD\uC74C. \uC911\uAC04\uC5D0 \uB2E4\uB978 \uAC8C \uBCF4\uC774\uBA74 \uADF8\uCABD\uC73C\uB85C \uAC10.",
      \uD1A0: "\uB290\uB9AC\uAC8C \uC2DC\uC791\uD558\uACE0 \uB290\uB9AC\uAC8C \uB05D\uB0A8. \uB300\uC2E0 \uC911\uAC04\uC5D0 \uC548 \uD754\uB4E4\uB9BC.",
      \uAE08: "\uBE60\uB974\uAC8C \uC790\uB974\uACE0 \uAE54\uB054\uD558\uAC8C \uB05D\uB0C4. \uC560\uB9E4\uD55C \uCC44\uB85C \uB450\uB294 \uAC78 \uBABB \uACAC\uB524.",
      \uC218: "\uAC89\uC740 \uB290\uB9B0\uB370 \uC18D\uC73C\uB85C\uB294 \uACC4\uC18D \uAD74\uB7EC\uAC10. \uD655\uC2E0\uC774 \uB4E4\uBA74 \uAC11\uC790\uAE30 \uBE68\uB77C\uC9D0."
    }
  };
  var RELATION_TEXT = {
    same: {
      synergy: "\uBCF4\uB294 \uBC29\uC2DD\uC774 \uAC19\uC544\uC11C \uC124\uBA85\uC774 \uD544\uC694 \uC5C6\uC74C. \uB300\uC2E0 \uB458 \uB2E4 \uAC19\uC740 \uACF3\uC744 \uBABB \uBD04.",
      friction: "\uAC19\uC740 \uBC29\uC2DD\uC774\uB77C \uAC19\uC774 \uB193\uCE58\uB294 \uAC8C \uAC19\uC74C. \uADF8 \uBD80\uBD84\uC740 \uB2E4\uB978 \uC0AC\uB78C\uC774 \uD544\uC694\uD568."
    },
    mirror: {
      synergy: "\uAC19\uC740 \uC7AC\uB8CC\uB97C \uBC18\uB300 \uBC29\uD5A5\uC73C\uB85C \uC500 \u2014 \uD55C \uBA85\uC774 \uD3BC\uCE58\uBA74 \uD55C \uBA85\uC774 \uC815\uB9AC\uD574\uC11C \uB9D0\uC774 \uBE68\uB9AC \uB9DE\uC74C.",
      friction: "\uBC29\uD5A5\uC774 \uBC18\uB300\uB77C \uACB0\uB860\uC774 \uC790\uC8FC \uC5C7\uAC08\uB9BC. \uB300\uC2E0 \uADF8\uAC8C \uC11C\uB85C\uC758 \uC0AC\uACE0\uB97C \uB113\uD600\uC90C."
    },
    opposite: {
      synergy: "\uC11C\uB85C \uBABB \uD558\uB294 \uAC78 \uC815\uD655\uD788 \uBC18\uB300\uD3B8\uC5D0\uC11C \uD568 \u2014 \uC774\uD574\uB294 \uB290\uB9B0\uB370 \uD55C \uBC88 \uB9DE\uC73C\uBA74 \uD06C\uAC8C \uBCF4\uC644\uB428.",
      friction: "\uCD9C\uBC1C\uC774 \uC815\uBC18\uB300\uB77C \uAC19\uC740 \uC598\uAE30\uB97C \uD574\uB3C4 \uACB0\uB860\uC774 \uC548 \uB9DE\uC74C."
    },
    compete: {
      synergy: "\uAC19\uC740 \uC790\uB9AC\uB97C \uB9E1\uC73C\uB824 \uD574\uC11C \uCD08\uBC18\uC5D0 \uBD80\uB52A\uD788\uC9C0\uB9CC, \uD55C \uBC88 \uC5ED\uD560\uC774 \uB098\uB258\uBA74 \uC18D\uB3C4\uAC00 \uBD99\uC74C.",
      friction: "\uAC19\uC740 \uC790\uB9AC\uB97C \uB450\uACE0 \uBC29\uC2DD\uB9CC \uB2EC\uB77C\uC11C, \uB204\uAC00 \uC8FC\uB3C4\uD560\uC9C0\uB85C \uBD80\uB52A\uD798."
    },
    cross: {
      synergy: "\uD55C \uBA85\uC740 \uC7AC\uB8CC\uB97C \uBAA8\uC73C\uACE0 \uD55C \uBA85\uC740 \uACB0\uB860\uC744 \uB0B4\uC11C \uC5ED\uD560\uC774 \uACB9\uCE58\uC9C0 \uC54A\uC74C.",
      friction: "\uBCF4\uB294 \uAC83\uACFC \uC815\uD558\uB294 \uAC83\uC774 \uAC08\uB824\uC11C, \uB9D0\uC774 \uD55C \uBC88\uC5D0 \uC548 \uD1B5\uD560 \uB54C\uAC00 \uC788\uC74C."
    }
  };
  var TYPE_TONE = {
    ISTJ: {
      ban: '\uC0C8\uB85C \uD558\uC790\uB294 \uB9D0\uB9CC \uD558\uACE0 \uADFC\uAC70\uB97C \uC548 \uB300\uBA74 "\uADF8\uB798\uC11C \uAC80\uC99D\uC740?"\uC73C\uB85C \uBC1B\uC544\uC11C \uBD84\uC704\uAE30\uAC00 \uAD73\uC74C.',
      cheat: '"\uC804\uC5D0 \uC774\uB807\uAC8C \uD574\uBD24\uB294\uB370" \uD55C \uC904 \uBD99\uC774\uBA74 \uBC14\uB85C \uC774\uD574\uD568.'
    },
    ISFJ: {
      ban: '\uACE0\uC0DD\uD55C \uC598\uAE30\uB97C \uD758\uB9AC\uB4EF \uB118\uAE30\uBA74 "\uB0B4\uAC00 \uD55C \uAC8C \uC5C6\uB294 \uAC74\uAC00"\uB85C \uC870\uC6A9\uD788 \uB0A8\uC74C.',
      cheat: '"\uB124\uAC00 \uC788\uC5B4\uC11C \uD3B8\uD588\uC5B4" \uD55C\uB9C8\uB514\uBA74 \uD45C\uC815\uC774 \uD480\uB9BC.'
    },
    INFJ: {
      ban: '\uACB0\uB860\uC744 \uBAB0\uC544\uBD99\uC774\uBA74 "\uADF8\uB807\uAC8C\uAE4C\uC9C0 \uD574\uC57C \uD574?"\uB85C \uC870\uC6A9\uD574\uC9D0.',
      cheat: "\uB0B4\uAC00 \uBCF8 \uAC78 \uD558\uB098 \uBA3C\uC800 \uAEBC\uB0B4\uBA74 \uC18D\uC5D0 \uC788\uB358 \uACB0\uB860\uC744 \uAEBC\uB0C4."
    },
    INTJ: {
      ban: "\uB3CC\uB824 \uB9D0\uD558\uBA74 \uACB0\uB860\uBD80\uD130 \uBB3C\uC5B4\uC11C \uBD84\uC704\uAE30\uAC00 \uC2F8\uD574\uC9D0.",
      cheat: '"\uACB0\uB860\uC740 \uC774\uAC70, \uC774\uC720\uB294 \uC774\uAC70" \uC21C\uC11C\uB85C \uB9D0\uD558\uBA74 \uBC14\uB85C \uD1B5\uD568.'
    },
    ISTP: {
      ban: '\uC124\uBA85\uC744 \uAE38\uAC8C \uC694\uAD6C\uD558\uBA74 "\uADF8\uB0E5 \uD574\uBCF4\uBA74 \uB418\uC796\uC544"\uB85C \uB9D0\uC774 \uB04A\uAE40.',
      cheat: "\uAC19\uC774 \uD574\uBCFC \uC77C\uC744 \uD558\uB098 \uB358\uC9C0\uBA74 \uADF8 \uC790\uB9AC\uC5D0\uC11C \uC190\uC774 \uC6C0\uC9C1\uC784."
    },
    ISFP: {
      ban: '"\uC65C \uADF8\uB807\uAC8C \uB290\uAF08\uB294\uC9C0 \uB9D0\uD574\uBD10"\uB77C\uACE0 \uCE90\uBB3B\uC73C\uBA74 \uB9D0\uC774 \uB354 \uC904\uC5B4\uB4E6.',
      cheat: "\uC88B\uC558\uB358 \uAC78 \uAC19\uC774 \uD574\uC8FC\uBA74 \uB9D0 \uB300\uC2E0 \uD589\uB3D9\uC73C\uB85C \uB2F5\uD568."
    },
    INFP: {
      ban: '"\uC815\uB9AC\uD574\uC11C \uB9D0\uD574\uBD10"\uB77C\uACE0 \uD558\uBA74 \uD558\uACE0 \uC2F6\uB358 \uB9D0\uC774 \uC0AC\uB77C\uC9D0.',
      cheat: '"\uCC9C\uCC9C\uD788 \uB9D0\uD574\uB3C4 \uB3FC" \uD55C\uB9C8\uB514\uBA74 \uB2E4\uC74C \uB0A0\uC774\uB77C\uB3C4 \uAEBC\uB0C4.'
    },
    INTP: {
      ban: '"\uADF8\uAC74 \uC774\uBBF8 \uC544\uB294 \uC598\uAE30\uC57C"\uB77C\uACE0 \uB04A\uC73C\uBA74 \uADF8 \uC790\uB9AC\uC5D0\uC11C \uB300\uD654\uAC00 \uB2EB\uD798.',
      cheat: "\uBCC0\uC218 \uD558\uB098\uB9CC \uB358\uC838\uC8FC\uBA74 \uC2A4\uC2A4\uB85C \uAD74\uB824\uC11C \uB2F5\uC744 \uAC00\uC838\uC634."
    },
    ESTP: {
      ban: '\uACC4\uD68D\uD45C\uBD80\uD130 \uAEBC\uB0B4\uBA74 "\uADF8\uAC74 \uB098\uC911\uC5D0"\uB85C \uD765\uC774 \uAEBC\uC9D0.',
      cheat: "\uC9C0\uAE08 \uD560 \uC218 \uC788\uB294 \uC77C \uD558\uB098\uB85C \uB9D0 \uAC78\uBA74 \uBC14\uB85C \uC6C0\uC9C1\uC784."
    },
    ESFP: {
      ban: "\uAE30\uBD84 \uC548 \uC88B\uC740 \uAC78 \uAD73\uC774 \uC9DA\uC73C\uBA74 \uADF8 \uAE30\uBD84\uC774 \uB354 \uCEE4\uC9D0.",
      cheat: "\uAC19\uC774 \uC2E0\uB0A0 \uAC78 \uBA3C\uC800 \uB358\uC9C0\uBA74 \uAE08\uBC29 \uD68C\uBCF5\uD568."
    },
    ENFP: {
      ban: '"\uADF8\uAC74 \uC774\uBBF8 \uD574\uBD24\uC5B4"\uB77C\uACE0 \uBBF8\uB9AC \uC790\uB974\uBA74 \uADF8 \uC598\uAE30\uB97C \uC548 \uAEBC\uB0C4.',
      cheat: "\uC0C8 \uC598\uAE30\uB97C \uD558\uB098 \uB358\uC9C0\uBA74 \uB208\uC774 \uCEE4\uC9C0\uACE0 \uB2EC\uB824\uC634."
    },
    ENTP: {
      ban: '"\uC9C4\uC9C0\uD558\uAC8C \uC880 \uD574"\uB77C\uACE0 \uB204\uB974\uBA74 \uB18D\uB2F4\uC73C\uB85C \uB3C4\uB9DD\uAC10.',
      cheat: "\uBC18\uB300 \uC758\uACAC\uC744 \uD558\uB098 \uB358\uC9C0\uBA74 \uC2A4\uC2A4\uB85C \uC815\uB9AC\uD574\uC11C \uB3CC\uC544\uC634."
    },
    ESTJ: {
      ban: '\uACB0\uB860 \uC5C6\uC774 \uC598\uAE30\uAC00 \uAE38\uC5B4\uC9C0\uBA74 "\uADF8\uB798\uC11C \uBB50 \uD558\uC790\uB294 \uAC70\uC57C"\uB85C \uB04A\uC74C.',
      cheat: "\uACB0\uB860\uC744 \uBA3C\uC800 \uC778\uC815\uD558\uACE0 \uD560 \uB9D0\uC744 \uD558\uBA74 \uB2E4 \uBC1B\uC544\uB4E4\uC784."
    },
    ESFJ: {
      ban: "\uBC18\uC751 \uC5C6\uC774 \uB118\uAE30\uBA74 \uD63C\uC790 \uACC4\uC18D \uD574\uC11D\uD568.",
      cheat: '"\uB124 \uB355\uBD84\uC5D0 \uD3B8\uD588\uC5B4" \uD55C\uB9C8\uB514\uBA74 \uC5F0\uB8CC\uAC00 \uB428.'
    },
    ENFJ: {
      ban: '"\uB124 \uC598\uAE30\uB294 \uB410\uACE0"\uB85C \uB118\uAE30\uBA74 \uC870\uC6A9\uD788 \uC0C1\uCC98\uBC1B\uC74C.',
      cheat: '"\uB108\uB294 \uC5B4\uB5BB\uAC8C \uD558\uACE0 \uC2F6\uC5B4?"\uB77C\uACE0 \uBB3C\uC73C\uBA74 \uB9C8\uC74C\uC744 \uC5F6.'
    },
    ENTJ: {
      ban: "\uB3CC\uB824 \uB9D0\uD558\uBA74 \uACB0\uB860\uBD80\uD130 \uBB3C\uC5B4\uC11C \uBD84\uC704\uAE30\uAC00 \uC2F8\uD574\uC9D0.",
      cheat: '"\uBAA9\uD45C\uB294 \uC774\uAC70, \uBC29\uBC95\uC740 \uC774\uAC70" \uC21C\uC11C\uB85C \uB9D0\uD558\uBA74 \uBC14\uB85C \uD1B5\uD568.'
    }
  };

  // src/core/functions.js
  function stackOf(mbti) {
    const s = String(mbti || "").toUpperCase();
    return STACKS[s] ? [...STACKS[s]] : null;
  }
  function functionRelation(a, b) {
    if (!FUNC[a] || !FUNC[b]) return "cross";
    if (a === b) return "same";
    const fa = FUNC[a];
    const fb = FUNC[b];
    if (fa.axis === fb.axis) return "mirror";
    if (fa.family !== fb.family) return "cross";
    if (fa.attitude === fb.attitude) return "compete";
    return "opposite";
  }
  var WEIGHTS = {
    domDom: { same: 4, mirror: 8, opposite: -6, compete: -4, cross: 2 },
    domAux: { same: 3, mirror: 4, opposite: -3, compete: -2, cross: 1 },
    auxAux: { same: 2, mirror: 3, opposite: -3, compete: -2, cross: 1 },
    domTer: { same: 1, mirror: 2, opposite: -1, compete: -1, cross: 0 },
    infInf: { same: -3, mirror: 2, opposite: -2, compete: -1, cross: 1 }
  };
  function headlineOf(bonus, rDom, rAux) {
    if (bonus >= 13) return "\uC11C\uB85C \uC5C6\uB294 \uAC78 \uC815\uD655\uD788 \uCC44\uC6CC\uC8FC\uB294 \uC870\uD569";
    if (rDom === "mirror" && bonus >= 7) return "\uAC19\uC740 \uC7AC\uB8CC\uB97C \uBC18\uB300 \uBC29\uD5A5\uC73C\uB85C \uC4F0\uB294 \uC870\uD569";
    if (rDom === "mirror" || rAux === "mirror") return "\uB9D0\uC774 \uD1B5\uD558\uB294\uB370 \uACB0\uB860\uC774 \uBC18\uB300\uC778 \uC870\uD569";
    if (bonus <= -11) return "\uC4F0\uB294 \uBC29\uC2DD\uC774 \uC815\uBA74\uC73C\uB85C \uACB9\uCE58\uB294 \uC870\uD569";
    if (bonus <= -4) return "\uAC19\uC740 \uC790\uB9AC\uC5D0\uC11C \uC790\uAFB8 \uBD80\uB52A\uD788\uB294 \uC870\uD569";
    if (bonus >= 5) return "\uD55C\uCABD\uC774 \uB2E4\uB978 \uCABD\uC744 \uBC1B\uCCD0\uC8FC\uB294 \uC870\uD569";
    return "\uACB9\uCE58\uB294 \uAC83\uACFC \uB2E4\uB978 \uAC83\uC774 \uBC18\uBC18\uC778 \uC870\uD569";
  }
  function functionInteraction(ma, mb, nameA = "\uB098", nameB = "\uC0C1\uB300") {
    const sa = stackOf(ma);
    const sb = stackOf(mb);
    if (!sa || !sb) return null;
    const [da, aa, ta, ia] = sa;
    const [db, ab, tb, ib] = sb;
    const rDom = functionRelation(da, db);
    const rAux = functionRelation(aa, ab);
    let bonus = WEIGHTS.domDom[rDom] + WEIGHTS.auxAux[rAux];
    bonus += WEIGHTS.domAux[functionRelation(da, ab)] + WEIGHTS.domAux[functionRelation(aa, db)];
    bonus += WEIGHTS.domTer[functionRelation(da, tb)] + WEIGHTS.domTer[functionRelation(aa, tb)];
    bonus += WEIGHTS.infInf[functionRelation(ia, ib)];
    if (aa === db && da === ab) bonus += 3;
    if (da === ib) bonus += 3;
    if (ia === db) bonus += 3;
    const synergy = [];
    const friction = [];
    if (WEIGHTS.domDom[rDom] >= 0) synergy.push(RELATION_TEXT[rDom].synergy);
    else friction.push(RELATION_TEXT[rDom].friction);
    if (ab === da) synergy.push(`${nameA}\uAC00 ${FUNC[da].plain} \uCABD\uC73C\uB85C \uB098\uAC00\uBA74, ${nameB}\uAC00 ${FUNC[ab].plain} \uCABD\uC73C\uB85C \uBC1B\uCCD0\uC90C.`);
    else if (aa === db) synergy.push(`${nameB}\uAC00 ${FUNC[db].plain} \uCABD\uC73C\uB85C \uB098\uAC00\uBA74, ${nameA}\uAC00 ${FUNC[aa].plain} \uCABD\uC73C\uB85C \uBC1B\uCCD0\uC90C.`);
    if (da === ib || ia === db) synergy.push("\uD55C\uCABD\uC774 \uC81C\uC77C \uC57D\uD55C \uC790\uB9AC\uB97C \uB2E4\uB978 \uCABD\uC758 \uC81C\uC77C \uC13C \uC790\uB9AC\uAC00 \uC815\uD655\uD788 \uCC44\uC6CC\uC90C. \uC774\uAC74 \uC624\uB798 \uAC00\uB294 \uC870\uD569\uC758 \uD2B9\uC9D5\uC784.");
    if (rAux === "mirror") synergy.push("\uC18D\uC73C\uB85C \uD310\uB2E8\uD560 \uB54C \uC4F0\uB294 \uC7AC\uB8CC\uB3C4 \uAC19\uC544\uC11C, \uD55C \uBA85\uC774 \uC815\uB9AC\uD55C \uAC78 \uB2E4\uB978 \uD55C \uBA85\uC774 \uAC19\uC740 \uC5B8\uC5B4\uB85C \uBC1B\uC544\uC90C.");
    if (WEIGHTS.auxAux[rAux] < 0) friction.push(`${FUNC[aa].plain} \uCABD\uACFC ${FUNC[ab].plain} \uCABD\uC774 \uC815\uBC18\uB300\uB77C, \uAC19\uC740 \uACB0\uC815\uB3C4 \uC774\uC720\uAC00 \uB2E4\uB984. \uADF8\uB798\uC11C \uD55C \uBA85\uC774 \uB9DE\uB2E4\uACE0 \uD55C \uAC78 \uB2E4\uB978 \uD55C \uBA85\uC774 \uC65C\uC778\uC9C0\uBD80\uD130 \uB530\uC9D0.`);
    if (rDom === "opposite") friction.push(`\uCD9C\uBC1C\uC810\uC774 ${FUNC[da].plain} \uCABD\uACFC ${FUNC[db].plain} \uCABD\uC73C\uB85C \uAC08\uB824\uC11C, \uAC19\uC740 \uC0C1\uD669\uC744 \uB2E4\uB974\uAC8C \uC77D\uC74C. \uC124\uBA85 \uC5C6\uC774 \uACB0\uB860\uB9CC \uC8FC\uACE0\uBC1B\uC73C\uBA74 \uC624\uD574\uAC00 \uB0A8\uC74C.`);
    if (ia === ib) friction.push(`\uB458 \uB2E4 ${FUNC[ia].plain} \uCABD\uC774 \uC81C\uC77C \uC57D\uD574\uC11C, \uADF8\uAC8C \uD544\uC694\uD55C \uC21C\uAC04\uC5D0 \uC544\uBB34\uB3C4 \uC548 \uB098\uC12C.`);
    if (rDom === "compete") friction.push("\uBA3C\uC800 \uB098\uAC00\uB824\uB294 \uCABD\uC774 \uB458\uC774\uB77C \uCD08\uBC18\uC5D0 \uC8FC\uB3C4\uAD8C \uC2F8\uC6C0\uC774 \uC0DD\uAE40. \uC5ED\uD560\uB9CC \uB098\uB204\uBA74 \uBE68\uB77C\uC9D0.");
    const score = Math.max(30, Math.min(97, Math.round(66 + bonus * 1.4)));
    const chipTag = bonus >= 7 ? "\uC11C\uB85C_\uCC44\uC6CC\uC8FC\uB294_\uC0AC\uC774" : bonus <= -5 ? "\uBD80\uB52A\uD788\uB294_\uC0AC\uC774" : "\uBC18\uBC18_\uC11E\uC774\uB294_\uC0AC\uC774";
    const chips = [`#${chipTag}`];
    return {
      bonus,
      score,
      relDom: rDom,
      headline: headlineOf(bonus, rDom, rAux),
      synergy: synergy.slice(0, 3),
      friction: friction.slice(0, 3),
      chips
    };
  }
  function typeProfileOf(mbti) {
    const s = String(mbti || "").toUpperCase();
    return TYPE_PROFILE[s] || null;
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
      factBomb: [
        "\uB458\uC740 \uB9D0 \uC548 \uD574\uB3C4 \uD1B5\uD558\uB294\uB370, \uADF8\uAC8C \uB3C5\uC774 \uB420 \uB54C\uAC00 \uC788\uC74C. \uC11C\uC6B4\uD55C \uAC78 \uCC38\uB294 \uCABD\uC774 \uB298 \uD55C \uBA85\uC774\uB77C \uACB0\uAD6D \uADF8 \uC0AC\uB78C\uC774 \uD130\uC9D0.",
        "\uC774 \uC0AC\uC774\uB294 \uC548 \uC2F8\uC6B0\uB294 \uAC8C \uC544\uB2C8\uB77C \uC548 \uB9D0\uD558\uB294 \uAC70\uC784. \uC870\uC6A9\uD55C \uAC8C \uD3C9\uD654\uAC00 \uC544\uB2D8.",
        "\uC606\uC5D0\uC11C \uBCF4\uBA74 \uC774\uBBF8 \uC624\uB798\uB41C \uCEE4\uD50C \uAC19\uC740\uB370, \uC815\uC791 \uB458\uC740 \uADF8\uAC78 \uC778\uC815 \uC548 \uD568."
      ],
      lens: {
        myLens: ["\uB098\uB294 \uC598\uAC00 \uB0B4 \uB9D0\uC744 \uB2E4 \uC54C\uC544\uB4E3\uB294\uB2E4\uACE0 \uC0DD\uAC01\uD574\uC11C \uC124\uBA85\uC744 \uC0DD\uB7B5\uD568. \uADF8\uB798\uC11C \uAC00\uB054 \uC598\uAC00 \uC5C9\uB6B1\uD55C \uB370\uC11C \uC11C\uC6B4\uD574\uD568."],
        theirLens: ["\uC598\uB294 \uB098\uD55C\uD14C \uD3B8\uD574\uC11C \uC544\uBB34 \uB9D0\uC774\uB098 \uD568. \uADF8\uAC8C \uD3B8\uD55C \uAC74\uC9C0 \uBB34\uC2DC\uC778 \uAC74\uC9C0 \uAC00\uB054 \uD5F7\uAC08\uB824\uD568."],
        translated: ['"\uB9D0 \uC548 \uD574\uB3C4 \uC54C \uAC70\uB77C\uACE0 \uC0DD\uAC01\uD588\uC5B4. \uB2E4\uC74C\uC5D4 \uB0B4\uAC00 \uBA3C\uC800 \uB9D0\uD560\uAC8C."'],
        experiment: ['\uC774\uBC88 \uC8FC\uC5D0 \uD55C \uBC88, \uC544\uBB34 \uC774\uC720 \uC5C6\uC774 "\uB108\uB791 \uC788\uC73C\uBA74 \uD3B8\uD574"\uB77C\uACE0 \uB9D0\uD574\uBCF4\uAE30. \uC774 \uC0AC\uC774\uB294 \uD655\uC778\uC744 \uC548 \uD574\uC11C \uB9C8\uB984.']
      },
      usual: {
        point: [
          "\uB9D0 \uAEBC\uB0B4\uAE30 \uC804\uC5D0 \uC774\uBBF8 \uD1B5\uD558\uB294 \uAC8C \uC788\uC5B4\uC11C \uB458\uC774 \uB9CC\uB098\uBA74 \uCE74\uD1A1 \uB2F5\uC7A5 \uC18D\uB3C4\uAC00 \uC774\uC0C1\uD558\uAC8C \uBE68\uB77C\uC9D0.",
          "\uAC19\uC774 \uC788\uC73C\uBA74\uC11C \uAD73\uC774 \uB300\uD654\uB97C \uC548 \uD574\uB3C4 \uC5B4\uC0C9\uD558\uC9C0 \uC54A\uC74C. \uAC01\uC790 \uD3F0 \uBCF4\uB2E4\uAC00 \uD55C\uB9C8\uB514\uC529 \uB358\uC838\uB3C4 \uC6C3\uAE40."
        ],
        ban: [
          '"\uB108\uB294 \uC6D0\uB798 \uADF8\uB798"\uB77C\uACE0 \uB2E8\uC815\uD558\uB294 \uC21C\uAC04\uBD80\uD130 \uC870\uC6A9\uD574\uC9D0. \uC774 \uC0AC\uC774\uB294 \uC124\uBA85\uBCF4\uB2E4 \uB9AC\uC561\uC158\uC774 \uBA39\uD798.',
          '"\uC694\uC998 \uC65C \uC5F0\uB77D \uC5C6\uC5B4"\uB97C \uC11C\uC6B4\uD55C \uD1A4\uC73C\uB85C \uAEBC\uB0B4\uBA74 \uBD84\uC704\uAE30\uAC00 \uD655 \uAC00\uB77C\uC549\uC74C. \uAD81\uAE08\uD558\uBA74 \uADF8\uB0E5 \uB9DB\uC788\uB294 \uAC70 \uBCF4\uB0B4\uAE30.'
        ],
        cheat: [
          "\uC798\uD558\uACE0 \uC2F6\uC740 \uAC8C \uC5C6\uB2E4\uACE0, \uADF8\uB0E5 \uAC19\uC774 \uC788\uACE0 \uC2F6\uB2E4\uACE0 \uB9D0\uD574\uC8FC\uBA74 3\uCD08 \uB9CC\uC5D0 \uD480\uB9BC.",
          "\uB458\uB9CC \uC544\uB294 \uB18D\uB2F4 \uD558\uB098 \uB358\uC9C0\uBA74 \uB05D. \uC774 \uC0AC\uC774\uB294 \uADF8 \uD55C \uC904\uB85C \uB9AC\uC14B\uB428."
        ],
        doTogether: ["\uC544\uBB34 \uACC4\uD68D \uC5C6\uC774 \uADFC\uCC98 \uCE74\uD398 \uB450 \uACF3\uB9CC \uB3C4\uB294 \uCF54\uC2A4", "\uC0C8\uBCBD\uC5D0 \uBC30\uB2EC \uC2DC\uD0A4\uACE0 \uC544\uBB34 \uC601\uC0C1\uC774\uB098 \uD2C0\uC5B4\uB193\uAE30"],
        fightTogether: ["\uAC19\uC740 \uAC78 \uB3D9\uC2DC\uC5D0 \uC900\uBE44\uD558\uB294 \uC77C(\uC5EC\uD589 \uC9D0 \uC2F8\uAE30, \uC694\uB9AC)\uC740 \uC624\uD788\uB824 \uC190\uBC1C\uC774 \uB9DE\uC544\uC11C \uC548 \uC2F8\uC6C0. \uC9C4\uC9DC \uD2C0\uC5B4\uC9C0\uB294 \uAC74 \uC11C\uB85C \uC544\uB07C\uB2E4\uAC00 \uB9D0\uC744 \uC544\uB084 \uB54C."]
      },
      fight: {
        point: [
          "\uB458 \uB2E4 \uC11C\uC6B4\uD55C \uAC78 \uB9D0 \uC548 \uD558\uACE0 \uCC38\uB294 \uD0C0\uC785\uC774\uB77C \uC2F8\uC6C0\uC774 \uC870\uC6A9\uD788 \uC2DC\uC791\uB418\uACE0 \uAE38\uAC8C \uAC10.",
          "\uC774 \uC0AC\uC774\uB294 \uD654\uB0B4\uB294 \uCABD\uBCF4\uB2E4 \uBA3C\uC800 \uC785 \uB2EB\uB294 \uCABD\uC774 \uB354 \uC704\uD5D8\uD568. \uC870\uC6A9\uD574\uC9C0\uBA74 \uAC70\uC758 \uB05D\uB09C \uAC70\uC784."
        ],
        ban: [
          '"\uB410\uC5B4, \uB0B4\uAC00 \uC798\uBABB\uD588\uC9C0" \uC774 \uD55C\uB9C8\uB514\uAC00 \uC81C\uC77C \uC624\uB798 \uAC10. \uACB0\uB860\uBCF4\uB2E4 \uB0B4\uAC00 \uC11C\uC6B4\uD588\uB358 \uC9C0\uC810\uC744 \uB9D0\uD574\uC57C \uB05D\uB0A8.',
          '"\uB124\uAC00 \uC54C\uC544\uC11C \uD574"\uB294 \uC774 \uC0AC\uC774\uC5D0\uC11C \uC81C\uC77C \uC138\uAC8C \uB54C\uB9AC\uB294 \uB9D0\uC784. \uB9D0\uD22C\uB294 \uB2F4\uBC31\uD55C\uB370 \uC81C\uC77C \uC544\uD514.'
        ],
        cheat: [
          '\uBBF8\uC548\uD558\uB2E4\uB294 \uB9D0 \uB300\uC2E0 "\uC544\uAE4C \uADF8 \uB9D0 \uB54C\uBB38\uC5D0 \uC7A0\uC774 \uC548 \uC654\uC5B4"\uCC98\uB7FC \uAD6C\uCCB4\uC801\uC73C\uB85C \uB9D0\uD558\uBA74 \uBC14\uB85C \uD480\uB9BC.',
          '\uBA3C\uC800 \uC5F0\uB77D\uD560 \uB54C \uC774\uC720\uB97C \uB9CC\uB4E4\uC9C0 \uB9D0\uACE0 "\uADF8\uB0E5 \uBCF4\uACE0 \uC2F6\uC5C8\uC5B4"\uB9CC \uBCF4\uB0B4\uAE30. \uC774 \uC0AC\uC774\uB294 \uD551\uACC4\uAC00 \uC624\uD788\uB824 \uC758\uC2EC\uC744 \uB9CC\uB4E6.'
        ],
        doTogether: ["\uC2F8\uC6B4 \uB0A0\uC5D4 \uAC19\uC774 \uC544\uBB34\uAC83\uB3C4 \uC548 \uD558\uAE30. \uC606\uC5D0 \uC549\uC544\uC11C \uAC01\uC790 \uD3F0 \uBCF4\uB294 \uAC83\uB9CC\uC73C\uB85C \uC815\uB9AC\uB428."],
        fightTogether: ["\uC2F8\uC6C0 \uC9C1\uD6C4\uC5D0 \uADF8 \uC598\uAE30\uB97C \uB610 \uAEBC\uB0B4\uB294 \uAC83. \uC774 \uC0AC\uC774\uB294 \uD55C \uBC88 \uC815\uB9AC\uD55C \uAC78 \uB2E4\uC2DC \uC5F4\uBA74 \uB450 \uBC30\uB85C \uAC10\uC815\uC774 \uB0A8\uC74C."]
      },
      closer: {
        point: [
          "\uC774 \uC0AC\uC774\uB294 \uAC19\uC774 \uBB58 \uD558\uBA74\uC11C \uAC00\uAE4C\uC6CC\uC9C0\uB294 \uAC8C \uC544\uB2C8\uB77C, \uC791\uC740 \uBE44\uBC00 \uD558\uB098\uB97C \uACF5\uC720\uD560 \uB54C \uD655 \uAC00\uAE4C\uC6CC\uC9D0.",
          "\uD3B8\uD55C \uC0AC\uB78C\uC778\uB370 \uC544\uC9C1 \uC548\uCABD\uC740 \uBAA8\uB974\uB294 \uC0AC\uC774. \uADF8 \uC548\uCABD \uBB38\uC774 \uD55C \uBC88 \uC5F4\uB9AC\uBA74 \uC9C4\uC9DC \uCC10\uCE5C\uC774 \uB428."
        ],
        ban: [
          "\uCC98\uC74C\uBD80\uD130 \uAE4A\uC740 \uC598\uAE30 \uAEBC\uB0B4\uBA74 \uBD80\uB2F4\uC2A4\uB7EC\uC6C0. \uC774 \uC0AC\uC774\uB294 \uC7A1\uB2F4\uC73C\uB85C \uBB38\uC744 \uC5F4\uC5B4\uC57C \uD568.",
          '"\uC6B0\uB9AC \uC6D0\uB798 \uC548 \uCE5C\uD588\uC796\uC544" \uAC19\uC740 \uB18D\uB2F4\uC740 \uC6C3\uC73C\uBA74\uC11C\uB3C4 \uB0A8\uC74C. \uC774 \uC0AC\uC774\uC5D4 \uADF8\uB7F0 \uB18D\uB2F4\uC774 \uAE08\uC9C0\uC784.'
        ],
        cheat: [
          '\uC791\uC740 \uBD80\uD0C1 \uD558\uB098\uAC00 \uC81C\uC77C \uBE60\uB984("\uC774\uAC70 \uACE8\uB77C\uC904\uB798?"). \uB3C4\uC6C0\uC744 \uC8FC\uACE0\uBC1B\uC73C\uBA74\uC11C \uD655 \uBD99\uB294 \uC0AC\uC774\uC784.',
          "\uB0B4\uAC00 \uC2E4\uC218\uD55C \uC598\uAE30\uB97C \uBA3C\uC800 \uAEBC\uB0B4\uBA74 \uC0C1\uB300\uB3C4 \uBB38\uC744 \uC5F6. \uC644\uBCBD\uD55C \uC0AC\uB78C\uBCF4\uB2E4 \uC0AC\uB78C \uB0C4\uC0C8 \uB098\uB294 \uCABD\uC774 \uBA39\uD798."
        ],
        doTogether: ["\uAC19\uC774 \uBB50 \uD558\uB098 \uC0AC\uB7EC \uAC00\uB294 \uC9E7\uC740 \uB3D9\uC120(\uBB38\uAD6C\uC810, \uD3B8\uC758\uC810, \uB2E4\uC774\uC18C)\uC774 \uC624\uD788\uB824 \uB300\uD654\uB97C \uB9CC\uB4E6"],
        fightTogether: ["\uCC98\uC74C \uB9CC\uB09C \uC790\uB9AC\uC5D0\uC11C \uACC4\uD68D\uC744 \uBE61\uC138\uAC8C \uC9DC\uB294 \uAC83. \uC774 \uC0AC\uC774\uB294 \uBE48 \uC2DC\uAC04\uC774 \uC788\uC5B4\uC57C \uB9D0\uC774 \uB098\uC634."]
      }
    },
    magnet: {
      key: "magnet",
      nickname: "\uC124\uB818 \uC628\uB3C4\uCC28",
      tag: "\uD55C\uCABD\uC774 \uB298 \uBC18 \uBC1C \uBA3C\uC800",
      factBomb: [
        "\uB458\uC740 \uD55C\uCABD\uC774 \uACC4\uC18D \uBC18 \uBC1C \uBA3C\uC800 \uB098\uAC00 \uC788\uB294 \uC0AC\uC774\uC784. \uBB38\uC81C\uB294 \uBA3C\uC800 \uB098\uAC04 \uCABD\uC774 \uC9C0\uCE5C\uB2E4\uB294 \uAC83.",
        "\uB04C\uB9AC\uB294 \uAC74 \uD655\uC2E4\uD55C\uB370 \uD150\uC158\uC774 \uC548 \uB9DE\uC544\uC11C, \uC88B\uC740 \uB0A0\uC5D4 \uCD5C\uACE0\uACE0 \uC544\uB2CC \uB0A0\uC5D4 \uAC11\uC790\uAE30 \uC11C\uC6B4\uD568.",
        "\uC774 \uC0AC\uC774\uB294 \uC560\uC815\uC774 \uC5C6\uC5B4\uC11C \uD754\uB4E4\uB9AC\uB294 \uAC8C \uC544\uB2C8\uB77C \uC628\uB3C4\uAC00 \uB2EC\uB77C\uC11C \uD754\uB4E4\uB9BC."
      ],
      lens: {
        myLens: ["\uB098\uB294 \uC774\uBBF8 \uD45C\uD604\uC744 \uD558\uACE0 \uC788\uB2E4\uACE0 \uC0DD\uAC01\uD568. \uADFC\uB370 \uC598 \uB208\uC5D4 \uC544\uC9C1 \uBD80\uC871\uD574 \uBCF4\uC774\uB294 \uBAA8\uC591\uC784."],
        theirLens: ["\uC598\uB294 \uC88B\uB2E4\uACE0 \uD558\uBA74\uC11C\uB3C4 \uD55C \uBC1C \uBE7C\uB294 \uAC83 \uAC19\uC544\uC11C, \uB098\uB9CC \uC88B\uC544\uD558\uB294 \uAC74\uAC00 \uC2F6\uC744 \uB54C\uAC00 \uC788\uC74C."],
        translated: ['"\uB124\uAC00 \uC88B\uC544\uD558\uB294 \uB9CC\uD07C\uC740 \uC544\uB2C8\uC5B4\uB3C4, \uB098 \uB098\uB984\uB300\uB85C \uD45C\uD604\uD558\uACE0 \uC788\uC5B4."'],
        experiment: ["\uC774\uBC88 \uC8FC\uC5D0 \uD55C \uBC88\uB9CC, \uC0C1\uB300\uAC00 \uC88B\uC544\uD558\uB294 \uBC29\uC2DD\uC73C\uB85C \uD45C\uD604\uD574\uBCF4\uAE30(\uB9D0/\uC120\uBB3C/\uC2DC\uAC04). \uB0B4 \uBC29\uC2DD\uB9CC \uBC18\uBCF5\uD558\uBA74 \uC628\uB3C4\uCC28\uB294 \uC548 \uC904\uC5B4\uB4E6."]
      },
      usual: {
        point: [
          "\uD55C \uBA85\uC774 \uB9D0 \uAC78\uBA74 \uD55C \uBA85\uC774 \uBC1B\uC544\uC8FC\uB294 \uAD6C\uB3C4\uAC00 \uACC4\uC18D \uBC18\uBCF5\uB428. \uADF8\uB798\uC11C \uB300\uD654\uAC00 \uB04A\uAE30\uC9C4 \uC54A\uB294\uB370 \uB298 \uAC19\uC740 \uC0AC\uB78C\uC774 \uC2DC\uC791\uD568.",
          '\uAC19\uC774 \uC788\uC73C\uBA74 \uC6C3\uC74C\uC774 \uB9CE\uC740\uB370, \uC9D1\uC5D0 \uC624\uBA74 \uD55C\uCABD\uB9CC "\uC624\uB298 \uC880 \uC5B4\uB560\uC5B4?"\uB97C \uD63C\uC790 \uC0DD\uAC01\uD568.'
        ],
        ban: [
          '"\uB098\uB9CC \uC88B\uC544\uD558\uB294 \uAC83 \uAC19\uC544"\uB97C \uD655\uC778\uCC98\uB7FC \uAEBC\uB0B4\uBA74 \uC0C1\uB300\uB294 \uBC29\uC5B4\uBD80\uD130 \uD568. \uC774 \uC0AC\uC774\uB294 \uD655\uC778\uBCF4\uB2E4 \uC5EC\uC720\uAC00 \uBA39\uD798.',
          '"\uB108\uB294 \uD56D\uC0C1 \uB0B4\uAC00 \uBA3C\uC800\uC796\uC544"\uB294 \uC0AC\uC2E4\uC774\uC5B4\uB3C4 \uB9D0\uD558\uB294 \uC21C\uAC04 \uACC4\uC0B0 \uC2F8\uC6C0\uC774 \uB428.'
        ],
        cheat: [
          "\uBA3C\uC800 \uB098\uAC00\uB294 \uCABD\uC774 \uC7A0\uAE50 \uBA48\uCD94\uBA74 \uC0C1\uB300\uAC00 \uBA3C\uC800 \uC634. \uC774 \uC0AC\uC774\uB294 \uD55C \uBC1C \uBE7C\uB294 \uAC8C \uC81C\uC77C \uC13C \uAE30\uC220\uC784.",
          '"\uC624\uB298 \uB124\uAC00 \uBA3C\uC800 \uB9D0 \uAC78\uC5B4\uC11C \uC88B\uC558\uC5B4" \uC774\uB807\uAC8C \uD55C \uC904\uB9CC \uB9D0\uD574\uC8FC\uBA74 \uC0C1\uB300\uB294 \uB2E4\uC74C\uC5D0\uB3C4 \uBA3C\uC800 \uAC78\uC74C.'
        ],
        doTogether: ["\uAC19\uC774 \uBB54\uAC00 \uB9CC\uB4E4\uC5B4\uBCF4\uB294 \uAC83(\uC694\uB9AC, \uB808\uACE0, \uC0AC\uC9C4 \uCC0D\uAE30) \u2014 \uC190\uC774 \uBC14\uBE60\uC57C \uC628\uB3C4\uCC28\uAC00 \uC548 \uBCF4\uC784"],
        fightTogether: ["\uC11C\uB85C \uCDE8\uD5A5 \uB2E4\uB978 \uAC78 \uAC19\uC774 \uACE0\uB974\uB294 \uC77C(\uBA54\uB274, \uC601\uD654). \uC774 \uC0AC\uC774\uB294 \uACE0\uB974\uB294 \uB370\uC11C \uC81C\uC77C \uB9CE\uC774 \uD2C0\uC5B4\uC9D0."]
      },
      fight: {
        point: [
          "\uC2F8\uC6B0\uBA74 \uD55C \uBA85\uC740 \uAE38\uAC8C \uB9D0\uD558\uACE0 \uD55C \uBA85\uC740 \uC9E7\uAC8C \uB04A\uC74C. \uADF8\uB798\uC11C \uB9D0\uC774 \uC624\uAC04 \uAC83 \uAC19\uC740\uB370 \uC544\uBB34\uAC83\uB3C4 \uC548 \uC815\uB9AC\uB428.",
          '\uC774 \uC0AC\uC774\uC758 \uC2F8\uC6C0\uC740 \uC560\uC815 \uC2F8\uC6C0\uC774\uB77C, \uC0AC\uC2E4 \uACB0\uB860\uC740 "\uADF8\uB798\uB3C4 \uC88B\uC544\uD55C\uB2E4"\uC778\uB370 \uADF8 \uB9D0\uC744 \uC544\uBB34\uB3C4 \uC548 \uD568.'
        ],
        ban: [
          '"\uADF8\uB7FC \uC6B0\uB9AC \uADF8\uB9CC\uD558\uC790"\uB97C \uC2B5\uAD00\uCC98\uB7FC \uAEBC\uB0B4\uBA74 \uC9C4\uC9DC\uB85C \uADF8\uB807\uAC8C \uB428. \uC774 \uC0AC\uC774\uB294 \uBC00\uB2F9\uC778 \uCC99\uD558\uB294 \uD611\uBC15\uC774 \uC81C\uC77C \uC704\uD5D8\uD568.',
          '"\uB124\uAC00 \uBB58 \uC88B\uC544\uD558\uB294\uC9C0 \uB098\uB294 \uBAA8\uB974\uACA0\uC5B4"\uB294 \uC0C1\uB300\uB97C \uB2E4\uADF8\uCE58\uB294 \uB9D0\uB85C \uB4E4\uB9BC.'
        ],
        cheat: [
          '\uC2F8\uC6C0 \uC911\uAC04\uC5D0 "\uB098 \uC9C0\uAE08 \uD654\uB09C \uAC8C \uC544\uB2C8\uB77C \uC11C\uC6B4\uD55C \uAC70\uC57C"\uB77C\uACE0 \uD55C \uBC88\uB9CC \uC815\uB9AC\uD574\uC8FC\uBA74 \uD310\uC774 \uBC14\uB01C.',
          '\uBA3C\uC800 \uC5F0\uB77D\uD560 \uB54C \uC544\uBB34 \uC77C \uC5C6\uB358 \uAC83\uCC98\uB7FC \uD558\uC9C0 \uB9D0\uACE0 "\uC544\uAE4C\uB294 \uB0B4\uAC00 \uC2EC\uD588\uC5B4"\uB97C \uBA3C\uC800 \uAEBC\uB0B4\uAE30. \uC0C1\uB300\uB294 \uADF8 \uB9D0\uB9CC \uAE30\uB2E4\uB9BC.'
        ],
        doTogether: ["\uC2F8\uC6B4 \uB2E4\uC74C \uB0A0 \uC544\uBB34 \uACC4\uD68D \uC5C6\uC774 \uB9CC\uB098\uC11C \uAC77\uAE30. \uC774 \uC0AC\uC774\uB294 \uB9D0\uBCF4\uB2E4 \uAC19\uC774 \uC788\uB294 \uC2DC\uAC04\uC774 \uC815\uB9AC\uD574\uC90C."],
        fightTogether: ["\uCE74\uD1A1\uC73C\uB85C \uAE38\uAC8C \uC2F8\uC6B0\uB294 \uAC83. \uC774 \uC0AC\uC774\uB294 \uAE00\uC790\uB85C \uD558\uBA74 \uC624\uD574\uAC00 \uB450 \uBC30\uB85C \uB298\uC5B4\uB0A8."]
      },
      closer: {
        point: [
          "\uC774\uBBF8 \uB04C\uB9BC\uC740 \uC788\uB294\uB370 \uC11C\uB85C \uD655\uC2E0\uC774 \uC5C6\uC5B4\uC11C \uD55C \uBC1C\uC529 \uC7AC\uB294 \uC0AC\uC774. \uD55C \uBA85\uC774 \uD655\uC2E4\uD574\uC9C0\uBA74 \uBC14\uB85C \uBD99\uC74C.",
          "\uB300\uD654\uAC00 \uC7AC\uBC0C\uB294\uB370 \uC544\uC9C1 \uC11C\uB85C\uC758 \uC77C\uC0C1\uC744 \uBAA8\uB984. \uADF8\uB798\uC11C \uB9CC\uB0A0 \uB54C\uB9CC \uBC18\uC9DD\uD558\uACE0 \uB05D\uB0A8."
        ],
        ban: [
          "\uB108\uBB34 \uC624\uB798 \uC7AC\uAE30\uB9CC \uD558\uBA74 \uC0C1\uB300\uAC00 \uBA3C\uC800 \uC815\uB9AC\uD568. \uC774 \uC0AC\uC774\uB294 \uD0C0\uC774\uBC0D\uC774 \uB2E4\uC784.",
          '"\uC6B0\uB9AC \uBB50\uC57C?"\uB97C \uCD08\uBC18\uC5D0 \uAEBC\uB0B4\uBA74 \uD655\uC2E4\uD788 \uBA40\uC5B4\uC9D0. \uBA3C\uC800 \uC77C\uC0C1\uC5D0 \uB07C\uC5B4\uB4DC\uB294 \uAC8C \uC21C\uC11C\uC784.'
        ],
        cheat: [
          '\uB0B4 \uC77C\uC0C1 \uC598\uAE30\uB97C \uBA3C\uC800 \uAEBC\uB0B4\uAE30("\uC624\uB298 \uD68C\uC0AC\uC5D0\uC11C \uC774\uB7F0 \uC77C \uC788\uC5C8\uC5B4"). \uC774 \uC0AC\uC774\uB294 \uC815\uBCF4\uB97C \uC8FC\uB294 \uCABD\uC774 \uAC00\uAE4C\uC6CC\uC9D0.',
          '\uB9CC\uB0A8\uC744 \uB2E4\uC74C\uC73C\uB85C \uC787\uB294 \uD55C\uB9C8\uB514 \u2014 "\uB2E4\uC74C\uC5D4 \uC774\uAC70 \uAC19\uC774 \uD558\uC790"\uAC00 \uC774 \uC0AC\uC774\uB97C \uAD74\uB7EC\uAC00\uAC8C \uD568.'
        ],
        doTogether: ["\uAC19\uC774 \uC624\uB798 \uAC78\uC5B4\uC57C \uD558\uB294 \uACF3(\uC804\uC2DC, \uC0B0\uCC45 \uCF54\uC2A4). \uC774 \uC0AC\uC774\uB294 \uC2DC\uAC04\uC774 \uAE38\uC5B4\uC57C \uB9D0\uC774 \uB098\uC634"],
        fightTogether: ["\uB458\uC774 \uC870\uC6A9\uD55C \uACF3\uC5D0\uC11C \uB9C8\uC8FC \uC549\uB294 \uAC83. \uC5B4\uC0C9\uD568\uC774 \uAE38\uC5B4\uC9C0\uBA74 \uD150\uC158\uC774 \uAEBE\uC784."]
      }
    },
    spark: {
      key: "spark",
      nickname: "\uC790\uC11D \uAC19\uC740 \uC0AC\uC774",
      tag: "\uB04C\uB9AC\uB294\uB370 \uBD80\uB52A\uD788\uB294",
      factBomb: [
        "\uB458\uC740 \uD655 \uB04C\uB9AC\uB294\uB370 \uB300\uD654\uAC00 \uC790\uAFB8 \uC5B4\uAE0B\uB0A8. \uC88B\uC544\uC11C \uB9CC\uB098\uB294\uB370 \uB9CC\uB098\uBA74 \uD55C \uBC88\uC529 \uB2E4\uD23C.",
        "\uC774 \uC0AC\uC774\uB294 \uD3B8\uD574\uC11C \uB9CC\uB098\uB294 \uAC8C \uC544\uB2C8\uB77C \uC790\uADF9\uC774 \uC788\uC5B4\uC11C \uB9CC\uB0A8. \uADF8\uB798\uC11C \uC870\uC6A9\uD55C \uB0A0\uC774 \uC81C\uC77C \uC2EC\uC2EC\uD568.",
        "\uC11C\uB85C\uAC00 \uC11C\uB85C\uB97C \uC790\uADF9\uD558\uB294\uB370, \uADF8 \uC790\uADF9\uC774 \uC560\uC815\uC778\uC9C0 \uACBD\uC7C1\uC778\uC9C0 \uC544\uBB34\uB3C4 \uBAA8\uB984."
      ],
      lens: {
        myLens: ["\uB098\uB294 \uC598\uB791 \uB9D0\uC774 \uD1B5\uD55C\uB2E4\uACE0 \uB290\uB07C\uB294\uB370, \uC598\uB294 \uC790\uAFB8 \uB2E4\uB978 \uBC29\uD5A5\uC5D0\uC11C \uBC1B\uC544\uC11C \uB2F9\uD669\uC2A4\uB7EC\uC6C0."],
        theirLens: ["\uC598\uB294 \uB098\uB97C \uD3B8\uD558\uAC8C \uB300\uD558\uB294 \uAC83 \uAC19\uC740\uB370, \uAC00\uB054 \uD1A1 \uC3D8\uB294 \uB9D0\uC5D0 \uD63C\uC790 \uC0C1\uCC98\uBC1B\uC74C."],
        translated: ['"\uB098 \uC9C0\uAE08 \uC7A5\uB09C\uCE5C \uAC70\uC57C. \uAE30\uBD84 \uC0C1\uD588\uC73C\uBA74 \uB9D0\uD574\uC918, \uB098\uB294 \uB208\uCE58\uB85C \uBABB \uC7A1\uC544."'],
        experiment: ["\uC774\uBC88 \uC8FC\uC5D0 \uD55C \uBC88, \uC0C1\uB300 \uB9D0\uC5D0 \uBC18\uBC15\uD558\uAE30 \uC804\uC5D0 3\uCD08 \uC138\uAE30. \uC774 \uC0AC\uC774\uB294 \uBC18\uBC15 \uC18D\uB3C4\uAC00 \uBB38\uC81C\uC784."]
      },
      usual: {
        point: [
          "\uB458\uC774 \uC788\uC73C\uBA74 \uD150\uC158\uC774 \uC62C\uB77C\uAC00\uC11C \uC2DC\uAC04\uC774 \uBE68\uB9AC \uAC10. \uC6C3\uAE34 \uC598\uAE30, \uC2F8\uC6B0\uB294 \uCC99\uD558\uB294 \uC598\uAE30\uAC00 \uACC4\uC18D \uB098\uC634.",
          "\uCDE8\uD5A5\uC774 \uBE44\uC2B7\uD55C \uB370\uAC00 \uC788\uC5B4\uC11C \uAC19\uC774 \uBB58 \uACE0\uB974\uBA74 \uBE68\uB9AC \uC815\uD574\uC9D0. \uB300\uC2E0 \uADF8 \uACFC\uC815\uC5D0\uC11C \uAF2D \uD55C \uBC88 \uBD80\uB52A\uD798."
        ],
        ban: [
          '"\uADF8\uAC74 \uC880 \uC544\uB2CC \uAC83 \uAC19\uC740\uB370"\uB97C \uD1A4 \uC5C6\uC774 \uB358\uC9C0\uBA74 \uBC14\uB85C \uC804\uD22C \uBAA8\uB4DC\uC784. \uC774 \uC0AC\uC774\uB294 \uBC18\uB300 \uC758\uACAC\uC5D0 \uD3EC\uC7A5\uC774 \uD544\uC694\uD568.',
          "\uB180\uB9AC\uB2E4\uAC00 \uC9C4\uC9DC \uC544\uD508 \uB370\uB97C \uCC0C\uB974\uBA74 \uD68C\uBCF5\uC774 \uC624\uB798 \uAC78\uB9BC. \uC774 \uC0AC\uC774\uB294 \uC6C3\uAE34 \uB180\uB9BC\uACFC \uC0C1\uCC98\uAC00 \uD55C \uB057 \uCC28\uC774\uC784."
        ],
        cheat: [
          '\uC0C1\uB300 \uC544\uC774\uB514\uC5B4\uC5D0 "\uC624, \uADF8\uAC70 \uC88B\uC740\uB370?"\uB97C \uBA3C\uC800 \uBD99\uC774\uACE0 \uB0B4 \uC758\uACAC\uC744 \uB4A4\uC5D0 \uBD99\uC774\uBA74 \uD310\uC774 \uC644\uC804\uD788 \uB2EC\uB77C\uC9D0.',
          "\uAC19\uC774 \uC6C3\uC744 \uC218 \uC788\uB294 \uC598\uAE30\uB97C \uD558\uB098 \uB9CC\uB4E4\uC5B4\uB450\uBA74, \uC5B4\uAE0B\uB098\uB294 \uC21C\uAC04\uC5D0\uB3C4 \uADF8\uAC78\uB85C \uAE08\uBC29 \uB3CC\uC544\uC634."
        ],
        doTogether: ["\uAC19\uC774 \uBB54\uAC00 \uB300\uACB0\uD558\uB294 \uAC83(\uBCF4\uB4DC\uAC8C\uC784, \uC624\uB77D\uC2E4, \uB178\uB798\uBC29 \uC810\uC218) \u2014 \uC774 \uC0AC\uC774\uB294 \uACBD\uC7C1\uC774 \uC560\uC815\uC784"],
        fightTogether: ["\uAC19\uC774 \uC624\uB798 \uAE30\uB2E4\uB824\uC57C \uD558\uB294 \uC77C(\uC6E8\uC774\uD305, \uAD50\uD1B5\uCCB4\uC99D). \uC774 \uC0AC\uC774\uB294 \uAE30\uB2E4\uB9AC\uB294 \uB3D9\uC548 \uC81C\uC77C \uB9CE\uC774 \uD2C0\uC5B4\uC9D0."]
      },
      fight: {
        point: [
          "\uC2F8\uC6B0\uBA74 \uB9D0\uC774 \uBE68\uB77C\uC9C0\uACE0 \uBAA9\uC18C\uB9AC\uAC00 \uCEE4\uC9D0. \uB458 \uB2E4 \uC774\uAE30\uB294 \uAC8C \uBAA9\uC801\uC774 \uB418\uBA74 \uADF8\uB0A0\uC740 \uB05D\uAE4C\uC9C0 \uC548 \uD480\uB9BC.",
          "\uC774 \uC0AC\uC774\uB294 \uAC10\uC815\uC774 \uBA3C\uC800 \uC62C\uB77C\uC624\uACE0 \uB098\uC11C\uC57C \uC0C1\uB300 \uB9D0\uC774 \uB4E4\uB9BC. \uADF8\uB798\uC11C \uC2F8\uC6C0\uC774 \uB298 \uACFC\uC5F4\uB428."
        ],
        ban: [
          '"\uB108\uB791 \uB9D0\uD574\uB3C4 \uB611\uAC19\uC544" \uC774 \uB9D0\uC740 \uC774 \uC0AC\uC774\uC5D0\uC11C \uACB0\uC815\uD0C0\uC784. \uB9D0\uC774 \uC548 \uD1B5\uD55C\uB2E4\uB294 \uB9D0\uC740 \uC81C\uC77C \uC138\uAC8C \uB54C\uB9BC.',
          "\uC2F8\uC6B0\uB2E4\uAC00 \uB2E4\uB978 \uC0AC\uB78C \uC598\uAE30\uB97C \uAEBC\uB0B4\uBA74 \uD68C\uBCF5 \uBD88\uAC00. \uC774 \uC0AC\uC774\uB294 \uBE44\uAD50\uD558\uB294 \uC21C\uAC04 \uC120\uC774 \uB118\uC5B4\uAC10."
        ],
        cheat: [
          '\uC2F8\uC6B0\uB2E4\uAC00 "\uB098 \uC9C0\uAE08 \uD654\uB098\uC11C \uB9D0\uC774 \uC138\uAC8C \uB098\uAC00"\uB77C\uACE0 \uBA3C\uC800 \uB9D0\uD558\uBA74 \uC0C1\uB300\uB3C4 \uD1A4\uC744 \uB0AE\uCDA4.',
          '\uACB0\uB860\uC744 \uB0B4\uB824\uACE0 \uD558\uC9C0 \uB9D0\uACE0 "\uC77C\uB2E8 \uBB3C \uD55C \uC794 \uB9C8\uC2DC\uACE0 \uB2E4\uC2DC \uB9D0\uD558\uC790"\uB85C \uB04A\uAE30. \uC774 \uC0AC\uC774\uB294 \uB04A\uB294 \uAE30\uC220\uC774 \uC81C\uC77C \uC911\uC694\uD568.'
        ],
        doTogether: ["\uC2F8\uC6B4 \uB0A0\uC5D4 \uAC19\uC774 \uBAB8\uC744 \uC4F0\uB294 \uAC78 \uD558\uAE30(\uC0B0\uCC45, \uBCFC\uB9C1, \uCCAD\uC18C). \uB9D0\uB85C \uD478\uB294 \uAC83\uBCF4\uB2E4 \uD6E8\uC52C \uBE68\uB9AC \uD480\uB9BC."],
        fightTogether: ["\uC2F8\uC6B4 \uC0C1\uD0DC\uB85C \uAC19\uC740 \uACF5\uAC04\uC5D0\uC11C \uC870\uC6A9\uD788 \uC788\uB294 \uAC83. \uC774 \uC0AC\uC774\uB294 \uCE68\uBB35\uC774 \uC81C\uC77C \uD070 \uC790\uADF9\uC784."]
      },
      closer: {
        point: [
          "\uC774\uBBF8 \uB208\uC740 \uB9C8\uC8FC\uCE58\uB294\uB370 \uC11C\uB85C \uC120\uC744 \uAE0B\uACE0 \uC788\uB294 \uC0AC\uC774. \uD55C \uBC88 \uC6C3\uC73C\uBA74 \uBC14\uB85C \uB118\uC5B4\uAC10.",
          "\uB300\uD654\uAC00 \uC7AC\uBC0C\uB294\uB370 \uC11C\uB85C \uD638\uAC10\uC778\uC9C0 \uACBD\uC7C1\uC778\uC9C0 \uD655\uC778\uC774 \uC548 \uB41C \uC0C1\uD0DC. \uC774\uAC8C \uC81C\uC77C \uC7AC\uBC0C\uB294 \uAD6C\uAC04\uC784."
        ],
        ban: [
          "\uD55C \uBC88\uC5D0 \uB108\uBB34 \uAE4A\uAC8C \uB4E4\uC5B4\uAC00\uBA74 \uC0C1\uB300\uAC00 \uBB3C\uB7EC\uB0A8. \uC774 \uC0AC\uC774\uB294 \uD150\uC158 \uC720\uC9C0\uAC00 \uBA3C\uC800\uC784.",
          '"\uB108 \uB098 \uC2EB\uC5B4\uD558\uC9C0?"\uB97C \uB18D\uB2F4\uCC98\uB7FC \uAEBC\uB0B4\uBA74 \uC9C4\uC9DC\uB85C \uC11C\uC6B4\uD574\uD568. \uC774 \uC0AC\uC774\uB294 \uD655\uC778 \uC9C8\uBB38\uC5D0 \uC57D\uD568.'
        ],
        cheat: [
          "\uC0C1\uB300\uAC00 \uC798\uD55C \uAC78 \uCF55 \uC9D1\uC5B4\uC11C \uCE6D\uCC2C\uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uBC14\uB85C \uB179\uC74C. \uCD94\uC0C1\uC801\uC778 \uCE6D\uCC2C\uC740 \uC548 \uBA39\uD798.",
          '"\uB108\uB791 \uC788\uC73C\uBA74 \uC7AC\uBC0C\uC5B4"\uB97C \uC544\uBB34 \uB9E5\uB77D \uC5C6\uC774 \uD55C \uBC88 \uB358\uC9C0\uAE30. \uC774 \uC0AC\uC774\uB294 \uC774 \uD55C\uB9C8\uB514\uB85C \uBC29\uD5A5\uC774 \uC815\uD574\uC9D0.'
        ],
        doTogether: ["\uAC19\uC774 \uCC98\uC74C \uD574\uBCF4\uB294 \uAC78 \uD558\uAE30(\uD074\uB77C\uC774\uBC0D, \uBC29\uD0C8\uCD9C, \uC0C8 \uBA54\uB274). \uC774 \uC0AC\uC774\uB294 \uC0C8\uB85C\uC6C0\uC774 \uC5F0\uB8CC\uC784"],
        fightTogether: ["\uC870\uC6A9\uD55C \uCE74\uD398\uC5D0\uC11C \uB9C8\uC8FC \uC549\uC544 \uC788\uB294 \uAC83. \uC774 \uC0AC\uC774\uB294 \uC870\uC6A9\uD558\uBA74 \uAE08\uBC29 \uC5B4\uC0C9\uD574\uC9D0."]
      }
    },
    mirror: {
      key: "mirror",
      nickname: "\uAC70\uC6B8 \uBCF4\uB294 \uC0AC\uC774",
      tag: "\uB2EE\uC544\uC11C \uD3B8\uD558\uACE0 \uB2EE\uC544\uC11C \uC544\uD514",
      factBomb: [
        "\uB458\uC740 \uB108\uBB34 \uB2EE\uC544\uC11C \uC0C1\uB300\uAC00 \uC2EB\uC740 \uAC8C \uB0B4\uAC00 \uC2EB\uC740 \uAC70\uB791 \uAC19\uC74C. \uADF8\uB798\uC11C \uC0C1\uB300\uB97C \uBABB \uB193\uC74C.",
        '\uC774 \uC0AC\uC774\uB294 \uC774\uD574\uAC00 \uBE68\uB77C\uC11C \uC88B\uC740\uB370, \uC704\uB85C\uAC00 \uD544\uC694\uD560 \uB54C "\uB098\uB3C4 \uADF8\uB798"\uB9CC \uB098\uC640\uC11C \uC11C\uC6B4\uD574\uC9D0.',
        "\uB458\uC774 \uB2EE\uC544\uC11C \uAC19\uC774 \uC788\uC73C\uBA74 \uD3B8\uD55C\uB370, \uAC19\uC774 \uC788\uC73C\uBA74 \uC544\uBB34\uAC83\uB3C4 \uC548 \uD558\uAC8C \uB428."
      ],
      lens: {
        myLens: ["\uB098\uB294 \uC598\uB97C \uB0B4 \uAC70\uC6B8\uC774\uB77C\uACE0 \uC0DD\uAC01\uD568. \uADF8\uB798\uC11C \uC598\uAC00 \uC090\uCE58\uBA74 \uB0B4\uAC00 \uBB58 \uC798\uBABB\uD55C \uAE30\uBD84\uC784."],
        theirLens: ["\uC598\uB294 \uB098\uB97C \uB2E4 \uC548\uB2E4\uACE0 \uC0DD\uAC01\uD558\uB294\uB370, \uB098\uB294 \uC544\uC9C1 \uC548 \uB9D0\uD55C \uAC8C \uC788\uC74C."],
        translated: ['"\uB124\uAC00 \uB098 \uAC19\uB2E4\uACE0 \uC0DD\uAC01\uD558\uC9C0 \uB9D0\uACE0, \uC774\uBC88\uC5D4 \uB0B4 \uC598\uAE30\uB9CC \uB4E4\uC5B4\uC904\uB798."'],
        experiment: ['\uC774\uBC88 \uC8FC\uC5D0 \uD55C \uBC88\uC740 \uC704\uB85C\uB97C \uC548 \uD558\uACE0 \uC9C8\uBB38\uB9CC \uD574\uBCF4\uAE30("\uADF8\uB798\uC11C \uC5B4\uB5BB\uAC8C \uD558\uACE0 \uC2F6\uC5B4?"). \uC11C\uB85C \uC704\uB85C\uB9CC \uD558\uBA74 \uC544\uBB34\uAC83\uB3C4 \uC548 \uC6C0\uC9C1\uC784.']
      },
      usual: {
        point: [
          "\uCDE8\uD5A5, \uB9D0\uD22C, \uD654\uB098\uB294 \uC9C0\uC810\uAE4C\uC9C0 \uBE44\uC2B7\uD574\uC11C \uB9D0\uC774 \uC544\uC8FC \uBE60\uB984. \uB458\uC774 \uC788\uC73C\uBA74 \uC815\uBCF4 \uAD50\uD658 \uC18D\uB3C4\uAC00 \uB0A8\uB4E4\uBCF4\uB2E4 \uBE60\uB984.",
          "\uAC19\uC774 \uC788\uC73C\uBA74 \uC11C\uB85C\uC758 \uC598\uAE30\uB97C \uACC4\uC18D \uC774\uC5B4\uBC1B\uC544\uC11C \uB300\uD654\uAC00 \uB04A\uAE30\uC9C0 \uC54A\uC74C. \uC606\uC5D0\uC11C \uB4E4\uC73C\uBA74 \uD63C\uC7A3\uB9D0 \uAC19\uC74C."
        ],
        ban: [
          '"\uB098\uB3C4 \uADF8\uAC70 \uC54C\uC544"\uB85C \uC2DC\uC791\uD558\uB294 \uB9D0\uC740 \uC704\uB85C\uAC00 \uC544\uB2D8. \uC774 \uC0AC\uC774\uB294 \uACF5\uAC10\uACFC \uC790\uAE30 \uC598\uAE30\uAC00 \uC790\uC8FC \uB4A4\uC11E\uC784.',
          "\uB458 \uB2E4 \uC544\uB294 \uC0AC\uB78C \uC598\uAE30\uB97C \uD558\uBA74 \uC21C\uC2DD\uAC04\uC5D0 \uBD84\uC704\uAE30\uAC00 \uB0B4\uB824\uAC10. \uC774 \uC0AC\uC774\uB294 \uACF5\uD1B5 \uAD00\uC2EC\uC0AC\uAC00 \uB3C5\uC774 \uB420 \uB54C\uAC00 \uC788\uC74C."
        ],
        cheat: [
          '\uB0B4 \uC598\uAE30\uB97C \uC7A0\uAE50 \uC811\uACE0 "\uADF8\uB798\uC11C \uB108\uB294 \uC9C0\uAE08 \uC5B4\uB5A4 \uAE30\uBD84\uC774\uC57C?"\uB77C\uACE0 \uBB3C\uC73C\uBA74 \uC774 \uC0AC\uC774\uB294 \uD655 \uAE4A\uC5B4\uC9D0.',
          "\uAC19\uC774 \uBB54\uAC00 \uACB0\uB860\uC744 \uB0B4\uC8FC\uB294 \uAC8C \uC81C\uC77C \uB3C4\uC6C0. \uC774 \uC0AC\uC774\uB294 \uAC10\uC815 \uC815\uB9AC\uBCF4\uB2E4 \uAC19\uC774 \uC815\uB9AC\uD574\uC8FC\uB294 \uAC78 \uC88B\uC544\uD568."
        ],
        doTogether: ["\uAC19\uC774 \uACC4\uD68D \uC138\uC6CC\uC11C \uBB50 \uD558\uB098 \uB05D\uB0B4\uAE30(\uC815\uB9AC, \uC6B4\uB3D9 \uC778\uC99D, \uB2E4\uC774\uC5B4\uD2B8) \u2014 \uC11C\uB85C \uCCB4\uD06C\uD574\uC8FC\uBA74 \uC798 \uAC10"],
        fightTogether: ["\uAC19\uC774 \uC1FC\uD551\uD558\uB294 \uAC83. \uCDE8\uD5A5\uC774 \uAC19\uC544\uC11C \uBB3C\uAC74\uC740 \uC798 \uACE0\uB974\uB294\uB370 \uC2DC\uAC04\uC774 \uB450 \uBC30\uB85C \uAC78\uB9BC."]
      },
      fight: {
        point: [
          "\uC2F8\uC6B0\uBA74 \uB458 \uB2E4 \uC544\uB294 \uBC29\uC2DD\uC73C\uB85C \uB54C\uB9BC. \uADF8\uB798\uC11C \uB9D0\uC774 \uC815\uD655\uD558\uAC8C \uC544\uD508 \uB370\uB85C \uAC10.",
          "\uC774 \uC0AC\uC774\uB294 \uC2F8\uC6C0\uBCF4\uB2E4 \uC11C\uB85C \uC870\uC6A9\uD788 \uC9C0\uCE58\uB294 \uCABD\uC774 \uBB38\uC81C\uC784. \uB2EE\uC544\uC11C \uC0C1\uB300\uAC00 \uC548 \uBCC0\uD558\uBA74 \uB098\uB3C4 \uBABB \uBCC0\uD568."
        ],
        ban: [
          '"\uB108\uB294 \uD56D\uC0C1 \uC774\uB798"\uB294 \uC774 \uC0AC\uC774\uC5D0\uC11C \uC81C\uC77C \uC544\uD508 \uB9D0\uC784. \uC11C\uB85C \uC81C\uC77C \uC798 \uC54C\uAE30 \uB54C\uBB38\uC5D0 \uC815\uD655\uD788 \uCC0C\uB984.',
          '"\uB098\uB3C4 \uD798\uB4E4\uC5B4"\uB97C \uC0C1\uB300 \uC598\uAE30 \uC911\uAC04\uC5D0 \uAEBC\uB0B4\uBA74 \uC704\uB85C\uAC00 \uC0AC\uB77C\uC9D0. \uC774 \uC0AC\uC774\uB294 \uC21C\uC11C\uAC00 \uC608\uBBFC\uD568.'
        ],
        cheat: [
          '"\uB0B4\uAC00 \uC544\uAE4C \uB108\uD55C\uD14C \uD55C \uB9D0\uC774 \uB098\uB3C4 \uC544\uD320\uC5B4" \uC774\uB807\uAC8C \uB9D0\uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uBC14\uB85C \uD480\uB9BC.',
          '\uC0C1\uB300\uAC00 \uB098\uB791 \uAC19\uC740 \uBC29\uC2DD\uC73C\uB85C \uD654\uB0B4\uB294 \uAC78 \uC54C\uC544\uCC44\uACE0 "\uB108 \uC9C0\uAE08 \uB098\uB791 \uB611\uAC19\uC740 \uAC70 \uC54C\uC544?"\uB77C\uACE0 \uC6C3\uC73C\uBA74 \uC815\uB9AC\uB428.'
        ],
        doTogether: ["\uC2F8\uC6B4 \uB4A4\uC5D0 \uAC19\uC774 \uADF8 \uC598\uAE30\uB97C \uC815\uB9AC\uD574\uC11C \uC801\uC5B4\uBCF4\uAE30. \uB9D0\uB85C \uD558\uBA74 \uAC10\uC815\uC774 \uB07C\uB294\uB370 \uAE00\uB85C \uD558\uBA74 \uC815\uB9AC\uB428."],
        fightTogether: ["\uB204\uAC00 \uB354 \uD798\uB4E0\uC9C0 \uBE44\uAD50\uD558\uB294 \uAC83. \uC774 \uC0AC\uC774\uB294 \uBE44\uAD50\uAC00 \uC2DC\uC791\uB418\uBA74 \uC704\uB85C\uAC00 \uB05D\uB0A8."]
      },
      closer: {
        point: [
          "\uBE44\uC2B7\uD55C \uAC78 \uC88B\uC544\uD574\uC11C \uB9D0 \uBD99\uC774\uAE30 \uC26C\uC6B4 \uC0AC\uC774. \uCCAB \uB300\uD654\uAC00 \uAC00\uC7A5 \uD3B8\uD55C \uC720\uD615\uC784.",
          "\uAC19\uC774 \uC788\uC73C\uBA74 \uAE08\uBC29 \uCE5C\uD574\uC9C0\uB294\uB370 \uAE4A\uC5B4\uC9C0\uB294 \uB370\uB294 \uC2DC\uAC04\uC774 \uAC78\uB9BC. \uC544\uB294 \uAC8C \uB9CE\uC544\uB3C4 \uBE44\uBC00\uC774 \uC5C6\uC5B4\uC11C\uC784."
        ],
        ban: [
          "\uACF5\uD1B5\uC810\uB9CC \uC598\uAE30\uD558\uBA74 \uAE08\uBC29 \uC9C0\uB8E8\uD574\uC9D0. \uC774 \uC0AC\uC774\uB294 \uC11C\uB85C \uB2E4\uB978 \uC810\uC744 \uAEBC\uB0B4\uC57C \uAE4A\uC5B4\uC9D0.",
          "\uC0C1\uB300\uB97C \uB098\uCC98\uB7FC \uB300\uD558\uBA74 \uC120\uC744 \uB118\uC744 \uC218 \uC788\uC74C. \uC774 \uC0AC\uC774\uB294 \uD3B8\uD558\uB2E4\uB294 \uC774\uC720\uB85C \uC120\uC744 \uB118\uAE30 \uC26C\uC6C0."
        ],
        cheat: [
          "\uB0B4\uAC00 \uB098\uB97C \uC5B4\uB5BB\uAC8C \uBCF4\uB294\uC9C0 \uC194\uC9C1\uD558\uAC8C \uC598\uAE30\uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uD655 \uAC00\uAE4C\uC6CC\uC9D0. \uB2EE\uC740 \uC0AC\uB78C\uB07C\uB9AC\uB294 \uADF8 \uC598\uAE30\uAC00 \uC798 \uD1B5\uD568.",
          '\uC11C\uB85C \uB2E4\uB978 \uC810 \uD558\uB098\uB97C \uBB3C\uC5B4\uBCF4\uAE30("\uB098\uB294 \uC774\uAC8C \uC548 \uB418\uB294\uB370 \uB108\uB294 \uC5B4\uB54C?"). \uC774 \uC0AC\uC774\uB294 \uCC28\uC774\uC5D0\uC11C \uB300\uD654\uAC00 \uC0DD\uAE40.'
        ],
        doTogether: ["\uAC19\uC774 \uC88B\uC544\uD558\uB294 \uAC78 \uAE4A\uAC8C \uD30C\uAE30(\uD55C \uC7A5\uB974, \uD55C \uCDE8\uBBF8) \u2014 \uC774 \uC0AC\uC774\uB294 \uCDE8\uD5A5 \uB300\uD654\uB85C \uBD99\uC74C"],
        fightTogether: ["\uCC98\uC74C\uBD80\uD130 \uC624\uB798\uB41C \uCE5C\uAD6C\uCC98\uB7FC \uB300\uD558\uB294 \uAC83. \uC774 \uC0AC\uC774\uB294 \uC18D\uB3C4\uAC00 \uBE60\uB974\uBA74 \uC624\uD788\uB824 \uBD80\uB2F4\uC784."]
      }
    },
    comfy: {
      key: "comfy",
      nickname: "\uCC10\uCE5C \uADF8 \uC790\uCCB4",
      tag: "\uD3B8\uD55C\uB370 \uC2EC\uC2EC\uD560 \uB54C \uC788\uC74C",
      factBomb: [
        "\uB458\uC740 \uD3B8\uD574\uC11C \uC624\uB798 \uAC00\uB294\uB370, \uD3B8\uD55C \uAC8C \uC124\uB818\uC744 \uB300\uC2E0\uD558\uC9C0\uB294 \uC54A\uC74C. \uADF8\uB798\uC11C \uAC00\uB054 \uB458 \uB2E4 \uC2EC\uC2EC\uD568.",
        "\uC774 \uC0AC\uC774\uB294 \uC2F8\uC6B8 \uC77C\uC774 \uBCC4\uB85C \uC5C6\uC74C. \uB300\uC2E0 \uC11C\uB85C\uC5D0\uAC8C \uAE30\uB300\uB294 \uAC78 \uC78A\uC5B4\uC11C \uAD00\uACC4\uAC00 \uB290\uC2A8\uD574\uC9D0.",
        "\uC606\uC5D0\uC11C \uBCF4\uBA74 \uC81C\uC77C \uC548\uC815\uC801\uC778\uB370, \uB2F9\uC0AC\uC790\uB4E4\uC740 \uC774\uAC8C \uC560\uC815\uC778\uC9C0 \uC2B5\uAD00\uC778\uC9C0 \uAC00\uB054 \uD5F7\uAC08\uB9BC."
      ],
      lens: {
        myLens: ["\uB098\uB294 \uC598\uB791 \uC788\uC73C\uBA74 \uD3B8\uD574\uC11C \uB178\uB825 \uC548 \uD568. \uADF8\uAC8C \uC598\uD55C\uD14C\uB294 \uAD00\uC2EC \uC5C6\uC5B4 \uBCF4\uC774\uB294 \uBAA8\uC591\uC784."],
        theirLens: ["\uC598\uB294 \uB098\uD55C\uD14C \uB108\uBB34 \uD3B8\uD574\uC11C, \uC88B\uC544\uD558\uB294 \uAC74\uC9C0 \uADF8\uB0E5 \uC775\uC219\uD55C \uAC74\uC9C0 \uBAA8\uB974\uACA0\uB300."],
        translated: ['"\uD3B8\uD55C \uAC8C \uC88B\uC544\uC11C \uADF8\uB7EC\uB294 \uAC70\uC57C. \uADFC\uB370 \uC2EC\uC2EC\uD558\uBA74 \uB9D0\uD574\uC918, \uB098\uB3C4 \uB178\uB825\uD560\uAC8C."'],
        experiment: ["\uC774\uBC88 \uC8FC\uC5D0 \uD55C \uBC88, \uD3C9\uC18C \uC548 \uD558\uB358 \uAC78 \uC81C\uC548\uD574\uBCF4\uAE30. \uC774 \uC0AC\uC774\uB294 \uC0C8\uB85C\uC6C0\uC774 \uAD00\uACC4\uB97C \uC0B4\uB9BC."]
      },
      usual: {
        point: [
          "\uB458\uC774 \uC788\uC73C\uBA74 \uC544\uBB34\uAC83\uB3C4 \uC548 \uD574\uB3C4 \uC2DC\uAC04\uC774 \uC798 \uAC10. \uADFC\uB370 \uB9C9\uC0C1 \uBB58 \uD588\uB294\uC9C0 \uAE30\uC5B5\uC774 \uC548 \uB0A8.",
          "\uC11C\uB85C\uC758 \uB9AC\uB4EC\uC744 \uC54C\uC544\uC11C \uAE30\uB2E4\uB824\uC90C. \uADF8\uB798\uC11C \uC57D\uC18D \uC2DC\uAC04\uB3C4 \uC798 \uC548 \uD2C0\uC5B4\uC9C0\uACE0 \uB2E4\uD23C\uB3C4 \uC801\uC74C."
        ],
        ban: [
          '"\uC6B0\uB9AC \uADF8\uB0E5 \uC774\uB807\uAC8C \uC9C0\uB0B4\uC790"\uB294 \uD3B8\uD55C \uB9D0\uC778\uB370, \uC0C1\uB300\uB294 \uD3EC\uAE30\uB85C \uB4E4\uC744 \uC218\uB3C4 \uC788\uC74C.',
          "\uC544\uBB34 \uB9D0 \uC548 \uD558\uACE0 \uD3F0\uB9CC \uBCF4\uB294 \uC2DC\uAC04\uC774 \uAE38\uC5B4\uC9C0\uBA74 \uC774 \uC0AC\uC774\uB294 \uC870\uC6A9\uD788 \uBA40\uC5B4\uC9D0. \uD3B8\uD568\uACFC \uBB34\uAD00\uC2EC\uC740 \uC885\uC774 \uD55C \uC7A5 \uCC28\uC774\uC784."
        ],
        cheat: [
          '"\uB108\uB791 \uC788\uC5B4\uC11C \uC88B\uC558\uC5B4"\uB97C \uC544\uBB34 \uB9E5\uB77D \uC5C6\uC774 \uB9D0\uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uC624\uB798 \uAE30\uC5B5\uD568.',
          "\uC0C1\uB300\uAC00 \uC88B\uC544\uD558\uB294 \uAC78 \uB0B4\uAC00 \uBA3C\uC800 \uCC3E\uC544\uC11C \uC900\uBE44\uD574\uC8FC\uBA74 \uC774 \uC0AC\uC774\uB294 \uD655 \uBD99\uC74C. \uD3B8\uD55C \uC0AC\uC774\uC5D0\uC120 \uC791\uC740 \uC900\uBE44\uAC00 \uC81C\uC77C \uD07C."
        ],
        doTogether: ["\uAC19\uC774 \uB8E8\uD2F4 \uB9CC\uB4E4\uAE30(\uC8FC\uB9D0 \uC0B0\uCC45, \uAC19\uC740 \uC2DC\uAC04\uC5D0 \uCE74\uD398) \u2014 \uC774 \uC0AC\uC774\uB294 \uBC18\uBCF5\uC774 \uC560\uC815\uC784"],
        fightTogether: ["\uC544\uBB34 \uACC4\uD68D \uC5C6\uC774 \uD558\uB8E8 \uC885\uC77C \uC788\uB294 \uAC83. \uAC00\uB054\uC740 \uC774\uAC8C \uAD00\uACC4\uB97C \uC2EC\uC2EC\uD558\uAC8C \uB9CC\uB4E6."]
      },
      fight: {
        point: [
          "\uC774 \uC0AC\uC774\uB294 \uC798 \uC548 \uC2F8\uC6B0\uB294\uB370, \uC2F8\uC6B0\uBA74 \uC11C\uB85C \uC5B4\uC0C9\uD574\uC11C \uBE68\uB9AC \uB36E\uC74C. \uADF8\uB798\uC11C \uAC19\uC740 \uAC8C \uACC4\uC18D \uC313\uC784.",
          "\uD654\uB97C \uC548 \uB0B4\uB294 \uB300\uC2E0 \uC11C\uB85C \uAC70\uB9AC\uB97C \uB460. \uC774 \uC0AC\uC774\uB294 \uC2F8\uC6C0\uBCF4\uB2E4 \uAC11\uC790\uAE30 \uC870\uC6A9\uD574\uC9C0\uB294 \uAC8C \uC2E0\uD638\uC784."
        ],
        ban: [
          '"\uBCC4\uAC70 \uC544\uB2C8\uC57C"\uB85C \uB36E\uC73C\uBA74 \uC774 \uC0AC\uC774\uB294 \uB450 \uBC88 \uB2E4\uC2DC \uC548 \uAEBC\uB0C4. \uADF8\uAC8C \uC81C\uC77C \uC624\uB798 \uAC10.',
          '\uC2F8\uC6B0\uB2E4\uAC00 "\uC6B0\uB9AC \uC6D0\uB798 \uC774\uB7F0 \uAC83\uB3C4 \uC544\uB2C8\uC796\uC544"\uB77C\uACE0 \uD558\uBA74 \uAD00\uACC4 \uC790\uCCB4\uB97C \uD754\uB4E4\uAC8C \uB428.'
        ],
        cheat: [
          '"\uC544\uAE4C \uADF8\uAC70 \uB098\uB294 \uC880 \uAC78\uB838\uC5B4"\uB97C \uC2F8\uC6C0 \uC544\uB2CC \uD1A4\uC73C\uB85C \uAEBC\uB0B4\uBA74 \uC774 \uC0AC\uC774\uB294 \uC27D\uAC8C \uD480\uB9BC.',
          '\uBA3C\uC800 \uC5F0\uB77D\uD560 \uB54C "\uC6B0\uB9AC \uC774\uAC70 \uC815\uB9AC\uD558\uACE0 \uC2F6\uC5B4"\uB77C\uACE0 \uBAA9\uC801\uC744 \uB9D0\uD558\uBA74 \uBD80\uB2F4\uC774 \uC904\uC5B4\uB4E6.'
        ],
        doTogether: ["\uC2F8\uC6B4 \uB4A4\uC5D0 \uAC19\uC774 \uBC25 \uBA39\uC73C\uBA74\uC11C \uB2E4\uB978 \uC598\uAE30 \uD558\uAE30. \uC774 \uC0AC\uC774\uB294 \uBD84\uC704\uAE30 \uC804\uD658\uC774 \uC798 \uBA39\uD798."],
        fightTogether: ["\uC2F8\uC6B0\uACE0 \uAC01\uC790 \uC9D1\uC5D0 \uAC00\uB294 \uAC83. \uC774 \uC0AC\uC774\uB294 \uC2DC\uAC04\uC774 \uAE38\uC5B4\uC9C0\uBA74 \uADF8\uB0E5 \uC78A\uC5B4\uBC84\uB9AC\uACE0 \uC548 \uD480\uB9BC."]
      },
      closer: {
        point: [
          "\uAC19\uC774 \uC788\uC73C\uBA74 \uC5B4\uC0C9\uD558\uC9C0 \uC54A\uC544\uC11C \uAE08\uBC29 \uCE5C\uD574\uC9C0\uB294 \uC0AC\uC774. \uB300\uC2E0 \uC544\uC9C1 \uC11C\uB85C\uC758 \uC18D\uC598\uAE30\uB294 \uBAA8\uB984.",
          "\uD3B8\uD558\uAC8C \uB9D0\uD560 \uC218 \uC788\uB294 \uAC8C \uC81C\uC77C \uD070 \uC7A5\uC810\uC784. \uC774 \uC0AC\uC774\uB294 \uB178\uB825 \uC5C6\uC774\uB3C4 \uAD00\uACC4\uAC00 \uC720\uC9C0\uB428."
        ],
        ban: [
          "\uD3B8\uD558\uB2E4\uACE0 \uD574\uC11C \uC544\uBB34 \uB9D0\uC774\uB098 \uD558\uBA74 \uC120\uC744 \uB118\uC74C. \uC774 \uC0AC\uC774\uB294 \uD3B8\uD568\uC774 \uBB34\uB840\uAC00 \uB418\uAE30 \uC26C\uC6C0.",
          "\uAD00\uC2EC \uC5C6\uB294 \uCC99\uD558\uB294 \uAC8C \uC774 \uC0AC\uC774\uC758 \uBC84\uB987\uC784. \uADF8\uAC8C \uC0C1\uB300\uB97C \uC9C0\uCE58\uAC8C \uD568."
        ],
        cheat: [
          '\uC0C1\uB300 \uC598\uAE30\uC5D0 \uD55C \uBC88 \uB354 \uBB3C\uC5B4\uBCF4\uAE30("\uADF8\uAC70 \uC5B4\uB5BB\uAC8C \uB41C \uAC70\uC57C?"). \uC774 \uC0AC\uC774\uB294 \uAD00\uC2EC \uD45C\uD604 \uD558\uB098\uB85C \uD655 \uAE4A\uC5B4\uC9D0.',
          "\uAC19\uC774 \uBB58 \uC2DC\uC791\uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uC624\uB798 \uAC10. \uD3B8\uD55C \uC0AC\uB78C\uACFC \uC0C8\uB85C \uC2DC\uC791\uD558\uB294 \uAC8C \uC81C\uC77C \uC798 \uB9DE\uC74C."
        ],
        doTogether: ["\uAC19\uC774 \uC624\uB798 \uAC78\uB9AC\uB294 \uCDE8\uBBF8 \uD558\uB098 \uC2DC\uC791\uD558\uAE30 \u2014 \uC774 \uC0AC\uC774\uB294 \uB8E8\uD2F4\uC774 \uC0DD\uAE30\uBA74 \uB05D\uAE4C\uC9C0 \uAC10"],
        fightTogether: ["\uB458\uC774\uC11C\uB9CC \uC870\uC6A9\uD788 \uC788\uB294 \uAC83. \uC774 \uC0AC\uC774\uB294 \uB9D0\uD560 \uAC70\uB9AC\uAC00 \uC5C6\uC73C\uBA74 \uAE08\uBC29 \uD3F0\uC744 \uBD04."]
      }
    },
    rival: {
      key: "rival",
      nickname: "\uB3D9\uAC11 \uB77C\uC774\uBC8C",
      tag: "\uBE44\uC2B7\uD55C\uB370 \uC790\uAFB8 \uACA8\uB8F8",
      factBomb: [
        "\uB458\uC740 \uC0AC\uC774\uAC00 \uB098\uC05C \uAC8C \uC544\uB2C8\uB77C \uACC4\uC18D \uACA8\uB8E8\uB294 \uC911\uC784. \uADF8\uB798\uC11C \uCE5C\uD574\uC9C0\uBA74 \uC81C\uC77C \uB4E0\uB4E0\uD55C \uC0AC\uC774\uAC00 \uB428.",
        "\uBE44\uC2B7\uD55C \uAC78 \uAC16\uACE0 \uC788\uC5B4\uC11C \uC11C\uB85C\uB97C \uC81C\uC77C \uC798 \uC544\uB294\uB370, \uADF8\uB9CC\uD07C \uC778\uC815\uD558\uAE30\uAC00 \uC5B4\uB824\uC6C0.",
        "\uC774 \uC0AC\uC774\uB294 \uCE6D\uCC2C\uC744 \uC544\uB07C\uBA74 \uACC4\uC18D \uC5B4\uC0C9\uD558\uACE0, \uD55C \uBC88 \uC778\uC815\uD558\uBA74 \uD655 \uAC00\uAE4C\uC6CC\uC9D0."
      ],
      lens: {
        myLens: ["\uB098\uB294 \uC598\uB97C \uB77C\uC774\uBC8C\uC774\uB77C\uACE0 \uC0DD\uAC01\uD558\uB294\uB370, \uC598\uB294 \uADF8\uB0E5 \uCE5C\uAD6C\uB77C\uACE0 \uC0DD\uAC01\uD560 \uC218\uB3C4 \uC788\uC74C."],
        theirLens: ["\uC598\uAC00 \uC790\uAFB8 \uB098\uB791 \uBE44\uAD50\uD558\uB294 \uAC83 \uAC19\uC544\uC11C \uD53C\uACE4\uD55C\uB370, \uADF8\uAC8C \uC560\uC815\uC778 \uAC78 \uC54C\uAE34 \uD568."],
        translated: ['"\uB108 \uC798\uD55C \uAC70 \uB9DE\uC544. \uB098\uB3C4 \uADF8\uB807\uAC8C \uC0DD\uAC01\uD574." \u2014 \uC778\uC815 \uD55C\uB9C8\uB514\uAC00 \uC774 \uC0AC\uC774\uB97C \uBC14\uAFC8.'],
        experiment: ["\uC774\uBC88 \uC8FC\uC5D0 \uD55C \uBC88, \uC0C1\uB300\uAC00 \uC798\uD55C \uAC78 \uB9D0\uB85C \uC778\uC815\uD558\uAE30. \uC774 \uC0AC\uC774\uB294 \uADF8 \uD55C \uBC88\uC73C\uB85C \uD310\uC774 \uBC14\uB01C."]
      },
      usual: {
        point: [
          "\uB9D0\uC774 \uC798 \uD1B5\uD558\uB294\uB370 \uC740\uADFC\uD788 \uBE44\uAD50\uAC00 \uC11E\uC784. \uADF8\uB798\uC11C \uB300\uD654\uAC00 \uC7AC\uBC0C\uC73C\uBA74\uC11C\uB3C4 \uC0B4\uC9DD \uAE34\uC7A5\uB428.",
          "\uAC19\uC740 \uAC78 \uC88B\uC544\uD574\uC11C \uAC19\uC774 \uAC00\uBA74 \uC7AC\uBC0C\uB294\uB370, \uAC01\uC790 \uC798\uD558\uB294 \uAC8C \uB2EC\uB77C\uC11C \uC790\uAFB8 \uD2F0\uAC00 \uB0A8."
        ],
        ban: [
          '"\uB108\uB294 \uC88B\uACA0\uB2E4" \uC774 \uB9D0\uC740 \uC774 \uC0AC\uC774\uC5D0\uC11C \uCE6D\uCC2C\uC73C\uB85C \uC548 \uB4E4\uB9BC. \uBE44\uAD50\uB85C \uB4E4\uB9BC.',
          "\uC0C1\uB300\uAC00 \uC798\uD55C \uAC78 \uD758\uB9AC\uB4EF \uB118\uAE30\uBA74 \uC774 \uC0AC\uC774\uB294 \uADF8\uAC78 \uC624\uB798 \uAE30\uC5B5\uD568. \uC778\uC815\uC744 \uC544\uB07C\uBA74 \uAD00\uACC4\uAC00 \uC2DD\uC74C."
        ],
        cheat: [
          '\uC0C1\uB300\uAC00 \uC798\uD55C \uAC78 \uAD6C\uCCB4\uC801\uC73C\uB85C \uB9D0\uD574\uC8FC\uAE30("\uADF8\uAC70 \uB108\uBC16\uC5D0 \uBABB \uD574"). \uC774 \uC0AC\uC774\uB294 \uADF8 \uD55C\uB9C8\uB514\uB85C \uC644\uC804\uD788 \uB2EC\uB77C\uC9D0.',
          "\uAC19\uC774 \uC774\uAE30\uB294 \uD310\uC744 \uB9CC\uB4E4\uAE30(\uAC19\uC774 \uD300, \uAC19\uC774 \uBAA9\uD45C). \uC774 \uC0AC\uC774\uB294 \uD3B8\uC744 \uBA39\uC73C\uBA74 \uCD5C\uAC15\uC774 \uB428."
        ],
        doTogether: ["\uAC19\uC774 \uD300\uC73C\uB85C \uBB58 \uD558\uB294 \uAC83(\uBCF4\uB4DC\uAC8C\uC784 \uD300\uC804, \uACF5\uBAA8\uC804, \uC6B4\uB3D9) \u2014 \uC774 \uC0AC\uC774\uB294 \uD611\uC5C5\uC5D0\uC11C \uBE5B\uB0A8"],
        fightTogether: ["\uAC19\uC740 \uBAA9\uD45C\uB97C \uAC01\uC790 \uD558\uB294 \uAC83. \uC774 \uC0AC\uC774\uB294 \uACBD\uC7C1\uC73C\uB85C \uB3CC\uBCC0\uD558\uBA74 \uAC10\uC815\uC774 \uC0C1\uD568."]
      },
      fight: {
        point: [
          "\uC2F8\uC6B0\uBA74 \uC11C\uB85C \uB17C\uB9AC\uB85C \uC774\uAE30\uB824 \uD568. \uADF8\uB798\uC11C \uAC10\uC815\uC740 \uC548 \uB0A8\uB294\uB370 \uC790\uC874\uC2EC\uC774 \uB0A8\uC74C.",
          "\uC774 \uC0AC\uC774\uB294 \uC0AC\uACFC\uBCF4\uB2E4 \uC778\uC815\uC774 \uC5B4\uB824\uC6C0. \uADF8\uB798\uC11C \uC2F8\uC6C0\uC774 \uAE38\uAC8C \uAC10."
        ],
        ban: [
          '"\uADF8\uB798\uC11C \uB124\uAC00 \uBB58 \uC548\uB2E4\uACE0" \uC774 \uB9D0\uC740 \uC774 \uC0AC\uC774\uC5D0\uC11C \uC81C\uC77C \uC624\uB798 \uAC10. \uC2E4\uB825\uC73C\uB85C \uB204\uB974\uB294 \uB9D0\uC740 \uAE08\uC9C0\uC784.',
          "\uC2F8\uC6B0\uB2E4\uAC00 \uC0C1\uB300 \uB2E8\uC810\uC744 \uC815\uD655\uD788 \uCC0C\uB974\uBA74 \uD68C\uBCF5\uC774 \uC548 \uB428. \uC774 \uC0AC\uC774\uB294 \uC11C\uB85C \uC544\uB294 \uAC8C \uB108\uBB34 \uB9CE\uC74C."
        ],
        cheat: [
          '"\uB124 \uB9D0\uC774 \uB9DE\uB294 \uBD80\uBD84\uC774 \uC788\uC5B4"\uB97C \uBA3C\uC800 \uB9D0\uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uBC14\uB85C \uB204\uADF8\uB7EC\uC9D0.',
          '\uC2F8\uC6C0\uC5D0\uC11C \uC774\uAE30\uB824\uB294 \uAC78 \uD55C \uBC88 \uB0B4\uB824\uB193\uACE0 "\uB098 \uC774\uAC70 \uC9C4\uC9DC \uAD81\uAE08\uD574\uC11C \uADF8\uB798"\uB77C\uACE0 \uD558\uBA74 \uB300\uD654\uAC00 \uBC14\uB01C.'
        ],
        doTogether: ["\uC2F8\uC6B4 \uB4A4\uC5D0 \uAC19\uC774 \uBB58 \uB9DE\uCDB0\uBCF4\uAE30(\uB808\uC2DC\uD53C, \uACC4\uD68D). \uC774 \uC0AC\uC774\uB294 \uAC19\uC774 \uB9DE\uCD94\uB2E4 \uBCF4\uBA74 \uD480\uB9BC."],
        fightTogether: ["\uB204\uAC00 \uB9DE\uB294\uC9C0 \uB05D\uAE4C\uC9C0 \uAC00\uB294 \uAC83. \uC774 \uC0AC\uC774\uB294 \uACB0\uB860\uC774 \uB098\uB3C4 \uAC10\uC815\uC774 \uB0A8\uC74C."]
      },
      closer: {
        point: [
          "\uBE44\uC2B7\uD55C \uC0AC\uB78C\uC774\uB77C \uB9D0 \uBD99\uC774\uAE30 \uC27D\uACE0, \uCCAB \uB300\uD654\uBD80\uD130 \uD2F0\uD0A4\uD0C0\uCE74\uAC00 \uB428.",
          "\uC11C\uB85C \uB2E4\uB978 \uC810\uC774 \uBD84\uBA85\uD574\uC11C \uBC30\uC6B8 \uAC8C \uB9CE\uC740 \uC0AC\uC774. \uC778\uC815\uB9CC \uD558\uBA74 \uC81C\uC77C \uBE60\uB974\uAC8C \uAC00\uAE4C\uC6CC\uC9D0."
        ],
        ban: [
          "\uCC98\uC74C\uBD80\uD130 \uC544\uB294 \uCC99\uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uBC14\uB85C \uB2EB\uD798. \uC778\uC815\uD560 \uAC74 \uC778\uC815\uD574\uC57C \uBB38\uC774 \uC5F4\uB9BC.",
          "\uC740\uADFC\uD55C \uBE44\uAD50\uB97C \uB18D\uB2F4\uC73C\uB85C \uB358\uC9C0\uBA74 \uC774 \uC0AC\uC774\uB294 \uC624\uB798 \uAE30\uC5B5\uD568."
        ],
        cheat: [
          '\uC0C1\uB300\uAC00 \uC798\uD558\uB294 \uAC78 \uBB3C\uC5B4\uBCF4\uAE30("\uC774\uAC70 \uC5B4\uB5BB\uAC8C \uD558\uB294 \uAC70\uC57C?"). \uC774 \uC0AC\uC774\uB294 \uBC30\uC6B0\uB294 \uC790\uC138\uC5D0 \uC57D\uD568.',
          "\uB0B4\uAC00 \uBABB\uD558\uB294 \uAC78 \uC194\uC9C1\uD558\uAC8C \uB9D0\uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uD655 \uAC00\uAE4C\uC6CC\uC9D0. \uC644\uBCBD\uD55C \uCC99\uC740 \uD1B5\uD558\uC9C0 \uC54A\uC74C."
        ],
        doTogether: ["\uAC19\uC774 \uC0C8\uB85C\uC6B4 \uAC78 \uBC30\uC6B0\uAE30(\uD074\uB798\uC2A4, \uC6B4\uB3D9) \u2014 \uC774 \uC0AC\uC774\uB294 \uAC19\uC774 \uBC30\uC6B0\uBA74 \uBE60\uB974\uAC8C \uBD99\uC74C"],
        fightTogether: ["\uCC98\uC74C\uBD80\uD130 \uC2B9\uBD80\uB97C \uAC70\uB294 \uAC83. \uC774 \uC0AC\uC774\uB294 \uCCAB \uB9CC\uB0A8\uC5D0\uC11C \uACBD\uC7C1\uD558\uBA74 \uC624\uB798 \uAC10."]
      }
    },
    pushpull: {
      key: "pushpull",
      nickname: "\uBC00\uB2F9\uC758 \uC815\uC11D",
      tag: "\uB2F9\uAE30\uBA74 \uBC00\uACE0 \uBC00\uBA74 \uB2F9\uAE40",
      factBomb: [
        "\uB458\uC740 \uD655\uC2E4\uD788 \uB04C\uB9AC\uB294\uB370 \uC11C\uB85C \uD0C0\uC774\uBC0D\uC774 \uC548 \uB9DE\uC74C. \uD55C \uBA85\uC774 \uB2E4\uAC00\uAC00\uBA74 \uD55C \uBA85\uC774 \uBB3C\uB7EC\uB0A8.",
        "\uC774 \uC0AC\uC774\uB294 \uAC10\uC815\uC774 \uC5C6\uB294 \uAC8C \uC544\uB2C8\uB77C \uD45C\uD604 \uD0C0\uC774\uBC0D\uC774 \uACC4\uC18D \uC5C7\uAC08\uB9BC.",
        "\uAC00\uAE4C\uC6CC\uC9C0\uB294 \uC21C\uAC04 \uD55C \uBA85\uC774 \uD55C \uBC1C \uBE7C\uB294 \uD328\uD134\uC774 \uBC18\uBCF5\uB428. \uADF8\uAC8C \uC774 \uAD00\uACC4\uC758 \uB9AC\uB4EC\uC784."
      ],
      lens: {
        myLens: ["\uB098\uB294 \uB2E4\uAC00\uAC00\uB294\uB370 \uC598\uAC00 \uBB3C\uB7EC\uB098\uB2C8\uAE4C \uB354 \uB9E4\uB2EC\uB9AC\uAC8C \uB428. \uADF8\uAC8C \uBC18\uBCF5\uB418\uB294 \uAC8C \uB098\uB3C4 \uC9C0\uCE68."],
        theirLens: ["\uC598\uAC00 \uAC11\uC790\uAE30 \uD655 \uB2E4\uAC00\uC624\uBA74 \uBD80\uB2F4\uC2A4\uB7EC\uC6CC\uC11C \uD55C \uBC1C \uBE7C\uAC8C \uB428. \uC2EB\uC740 \uAC74 \uC544\uB2D8."],
        translated: ['"\uB098 \uC9C0\uAE08 \uBB3C\uB7EC\uB098\uB294 \uAC8C \uC2EB\uC5B4\uC11C\uAC00 \uC544\uB2C8\uC57C. \uC870\uAE08\uB9CC \uCC9C\uCC9C\uD788 \uAC00\uB3C4 \uB3FC."'],
        experiment: ["\uC774\uBC88 \uC8FC\uC5D0\uB294 \uB0B4\uAC00 \uBA3C\uC800 \uC5F0\uB77D\uD558\uC9C0 \uC54A\uACE0 \uAE30\uB2E4\uB824\uBCF4\uAE30. \uC774 \uC0AC\uC774\uB294 \uD55C \uBC88 \uBE44\uC6CC\uC57C \uC0C1\uB300\uAC00 \uC6C0\uC9C1\uC784."]
      },
      usual: {
        point: [
          "\uB300\uD654\uAC00 \uC774\uC5B4\uC9C0\uB2E4\uAC00 \uAC11\uC790\uAE30 \uB04A\uAE30\uB294 \uAD6C\uAC04\uC774 \uC788\uC74C. \uADF8\uAC8C \uC624\uD788\uB824 \uACC4\uC18D \uC2E0\uACBD \uC4F0\uC774\uAC8C \uB9CC\uB4E6.",
          "\uAC19\uC774 \uC788\uC73C\uBA74 \uC7AC\uBC0C\uB294\uB370, \uD5E4\uC5B4\uC9C8 \uB54C \uC560\uB9E4\uD558\uAC8C \uB05D\uB098\uC11C \uC9D1\uC5D0 \uC640\uC11C\uB3C4 \uACC4\uC18D \uC0DD\uAC01\uB0A8."
        ],
        ban: [
          '"\uC694\uC998 \uC65C \uC774\uB798"\uB97C \uD655\uC778\uD558\uB4EF \uBB3C\uC73C\uBA74 \uC774 \uC0AC\uC774\uB294 \uB354 \uBB3C\uB7EC\uB0A8. \uC774 \uC0AC\uC774\uB294 \uD655\uC778\uBCF4\uB2E4 \uC5EC\uBC31\uC774 \uBA39\uD798.',
          "\uB2F5\uC7A5 \uC18D\uB3C4\uB85C \uC560\uC815\uC744 \uC7AC\uB294 \uB9D0\uC740 \uC774 \uC0AC\uC774\uC5D0\uC11C \uC81C\uC77C \uC704\uD5D8\uD568."
        ],
        cheat: [
          "\uBA3C\uC800 \uC5F0\uB77D\uC744 \uC904\uC774\uBA74 \uC0C1\uB300\uAC00 \uBA3C\uC800 \uC634. \uC774 \uC0AC\uC774\uB294 \uAC70\uB9AC \uC870\uC808\uC774 \uC81C\uC77C \uC13C \uBB34\uAE30\uC784.",
          "\uB9CC\uB0A8\uC774 \uB05D\uB0A0 \uB54C \uB2E4\uC74C \uC57D\uC18D\uC744 \uAD6C\uCCB4\uC801\uC73C\uB85C \uC7A1\uC73C\uBA74 \uC774 \uC0AC\uC774\uB294 \uC548\uC815\uB428. \uC560\uB9E4\uD55C \uB9C8\uBB34\uB9AC\uAC00 \uBC00\uB2F9\uC744 \uB9CC\uB4E6."
        ],
        doTogether: ["\uAC19\uC774 \uC624\uB798 \uAC78\uB9AC\uB294 \uAC78 \uD558\uAE30(\uC804\uC2DC, \uB4DC\uB77C\uC774\uBE0C) \u2014 \uC774 \uC0AC\uC774\uB294 \uC2DC\uAC04\uC774 \uAE38\uC5B4\uC57C \uB9C8\uC74C\uC774 \uC5F4\uB9BC"],
        fightTogether: ["\uB9CC\uB098\uC11C \uAC01\uC790 \uB2E4\uB978 \uAC78 \uD558\uB294 \uAC83. \uC774 \uC0AC\uC774\uB294 \uC560\uB9E4\uD55C \uC2DC\uAC04\uC774 \uC81C\uC77C \uBD88\uC548\uD558\uAC8C \uB9CC\uB4E6."]
      },
      fight: {
        point: [
          "\uC2F8\uC6B0\uBA74 \uD55C \uBA85\uC740 \uB2E4\uAC00\uAC00\uACE0 \uD55C \uBA85\uC740 \uB2EB\uC74C. \uADF8\uB798\uC11C \uB05D\uB09C \uAC83 \uAC19\uC544\uB3C4 \uACC4\uC18D \uC774\uC5B4\uC9D0.",
          '\uC774 \uC0AC\uC774\uB294 \uC2F8\uC6C0 \uC790\uCCB4\uBCF4\uB2E4 "\uB204\uAC00 \uBA3C\uC800 \uC5F0\uB77D\uD558\uB098"\uAC00 \uC9C4\uC9DC \uC2F8\uC6C0\uC784.'
        ],
        ban: [
          '"\uC5F0\uB77D\uD558\uC9C0 \uB9C8"\uB294 \uC774 \uC0AC\uC774\uC5D0\uC11C \uC81C\uC77C \uC13C \uB9D0\uC784. \uADF8\uB7F0\uB370 \uC9C4\uC9DC\uB85C \uC624\uB798 \uAC10.',
          '\uC2F8\uC6B0\uB2E4\uAC00 "\uB124\uAC00 \uC6D0\uB798 \uADF8\uB798"\uB85C \uC0C1\uB300 \uC131\uACA9\uC744 \uC815\uB9AC\uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uBB38\uC744 \uB2EB\uC74C.'
        ],
        cheat: [
          '\uBA3C\uC800 \uC5F0\uB77D\uD558\uB418 \uC544\uBB34 \uC77C \uC5C6\uB358 \uAC83\uCC98\uB7FC \uD558\uC9C0 \uB9D0\uACE0 "\uC544\uAE4C \uC598\uAE30 \uC880 \uB354 \uD558\uACE0 \uC2F6\uC5C8\uC5B4"\uB85C \uC5F4\uBA74 \uC798 \uD480\uB9BC.',
          '\uC2F8\uC6C0 \uC911\uC5D0 "\uB098 \uC9C0\uAE08 \uB110 \uB193\uCE58\uACE0 \uC2F6\uC9C0 \uC54A\uC544"\uB77C\uACE0 \uD55C \uBC88\uB9CC \uB9D0\uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uBC14\uB85C \uD480\uB9BC.'
        ],
        doTogether: ["\uC2F8\uC6B4 \uB4A4\uC5D0 \uC9E7\uAC8C \uB9CC\uB098\uC11C \uC5BC\uAD74 \uBCF4\uACE0 \uC598\uAE30\uD558\uAE30. \uC774 \uC0AC\uC774\uB294 \uBB38\uC790\uB85C\uB294 \uC808\uB300 \uC548 \uD480\uB9BC."],
        fightTogether: ["\uC2F8\uC6B0\uACE0 \uC5F0\uB77D\uC744 \uB04A\uB294 \uAC83. \uC774 \uC0AC\uC774\uB294 \uB04A\uB294 \uC2DC\uAC04\uC774 \uAE38\uC5B4\uC9C8\uC218\uB85D \uB2E4\uC2DC \uC787\uAE30 \uC5B4\uB824\uC6CC\uC9D0."]
      },
      closer: {
        point: [
          "\uB04C\uB9BC\uC740 \uD655\uC2E4\uD55C\uB370 \uC544\uC9C1 \uC11C\uB85C \uC18D\uC744 \uC548 \uBCF4\uC5EC\uC90C. \uADF8\uB798\uC11C \uACC4\uC18D \uAD81\uAE08\uD558\uAC8C \uB428.",
          "\uB300\uD654\uAC00 \uAE4A\uC5B4\uC84C\uB2E4\uAC00 \uAC11\uC790\uAE30 \uAC00\uBCBC\uC6CC\uC9C0\uB294 \uD328\uD134\uC774 \uBC18\uBCF5\uB428. \uADF8\uAC8C \uC774 \uAD00\uACC4\uC758 \uB9E4\uB825\uC784."
        ],
        ban: [
          "\uB108\uBB34 \uBE68\uB9AC \uD655\uC2E4\uD574\uC9C0\uB824\uACE0 \uD558\uBA74 \uC0C1\uB300\uAC00 \uBB3C\uB7EC\uB0A8. \uC774 \uC0AC\uC774\uB294 \uC18D\uB3C4 \uC870\uC808\uC774 \uC804\uBD80\uC784.",
          "\uC9C8\uD22C\uB97C \uD45C\uD604\uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uC88B\uC544\uD558\uBA74\uC11C\uB3C4 \uBD80\uB2F4\uC744 \uB290\uB08C."
        ],
        cheat: [
          "\uB0B4\uAC00 \uBA3C\uC800 \uC57D\uD55C \uBAA8\uC2B5\uC744 \uBCF4\uC774\uBA74 \uC774 \uC0AC\uC774\uB294 \uD655 \uC5F4\uB9BC. \uAC15\uD55C \uCC99\uC740 \uC774 \uAD00\uACC4\uC5D0\uC11C \uB3C5\uC784.",
          "\uC791\uC740 \uC57D\uC18D\uC744 \uC9C0\uD0A4\uB294 \uAC8C \uC774 \uC0AC\uC774\uC5D4 \uC81C\uC77C \uD07C. \uB9D0\uBCF4\uB2E4 \uC57D\uC18D \uC774\uD589\uC774 \uC2E0\uB8B0\uB97C \uB9CC\uB4E6."
        ],
        doTogether: ["\uAC19\uC774 \uC870\uC6A9\uD55C \uB370\uC11C \uC624\uB798 \uC788\uAE30 \u2014 \uC774 \uC0AC\uC774\uB294 \uC5B4\uC0C9\uD568\uC744 \uB118\uACA8\uC57C \uAC00\uAE4C\uC6CC\uC9D0"],
        fightTogether: ["\uB9CC\uB0A8\uC744 \uC790\uC8FC \uC7A1\uB294 \uAC83. \uC774 \uC0AC\uC774\uB294 \uAC04\uACA9\uC774 \uC788\uC5B4\uC57C \uB9C8\uC74C\uC774 \uCEE4\uC9D0."]
      }
    },
    tension: {
      key: "tension",
      nickname: "\uC740\uADFC\uD788 \uB2F9\uAE30\uB294 \uC0AC\uC774",
      tag: "\uD2F0 \uC548 \uB098\uB294\uB370 \uC2E0\uACBD \uC4F0\uC784",
      factBomb: [
        "\uB458\uC740 \uD2F0\uB97C \uC548 \uB0B4\uB294\uB370 \uC11C\uB85C \uC2E0\uACBD \uC4F0\uACE0 \uC788\uC74C. \uADF8\uAC8C \uC81C\uC77C \uC624\uB798 \uAC10.",
        "\uC774 \uC0AC\uC774\uB294 \uAC89\uC73C\uB85C\uB294 \uC544\uBB34 \uC77C \uC5C6\uB294\uB370, \uC5F0\uB77D \uD55C \uBC88\uC5D0 \uD558\uB8E8\uAC00 \uBC14\uB01C.",
        "\uC11C\uB85C \uB2E4\uB978 \uACB0\uC774\uB77C \uBD80\uB52A\uD790 \uC77C\uC774 \uC5C6\uB294\uB370, \uADF8\uAC8C \uC624\uD788\uB824 \uAE34\uC7A5\uC744 \uB9CC\uB4E6."
      ],
      lens: {
        myLens: ["\uB098\uB294 \uC598\uD55C\uD14C \uAD00\uC2EC \uC788\uB294 \uAC78 \uD2F0 \uC548 \uB0B4\uB824\uACE0 \uB178\uB825\uD558\uB294\uB370, \uADF8\uAC8C \uC624\uD788\uB824 \uC5B4\uC0C9\uD558\uAC8C \uBCF4\uC77C \uC218 \uC788\uC74C."],
        theirLens: ["\uC598\uB294 \uB098\uD55C\uD14C \uBCC4 \uAD00\uC2EC \uC5C6\uB294 \uAC83 \uAC19\uC740\uB370, \uAC00\uB054 \uD655 \uB2E4\uAC00\uC640\uC11C \uD5F7\uAC08\uB9BC."],
        translated: ['"\uAD00\uC2EC \uC5C6\uC5B4 \uBCF4\uC774\uB824\uACE0 \uD55C \uAC70\uC57C. \uC0AC\uC2E4\uC740 \uACC4\uC18D \uC2E0\uACBD \uC4F0\uC600\uC5B4."'],
        experiment: ["\uC774\uBC88 \uC8FC\uC5D0 \uD55C \uBC88, \uAD00\uC2EC\uC744 \uC228\uAE30\uC9C0 \uB9D0\uACE0 \uADF8\uB300\uB85C \uD45C\uD604\uD574\uBCF4\uAE30. \uC774 \uC0AC\uC774\uB294 \uD2F0\uB97C \uB0B4\uC57C \uC2DC\uC791\uB428."]
      },
      usual: {
        point: [
          "\uB300\uD654\uAC00 \uC740\uADFC\uD788 \uC774\uC5B4\uC9D0. \uBCC4\uAC70 \uC544\uB2CC \uC598\uAE30\uC778\uB370 \uACC4\uC18D \uB9AC\uC561\uC158\uC774 \uBD99\uC74C.",
          "\uAC19\uC774 \uC788\uC73C\uBA74 \uC5B4\uC0C9\uD558\uC9C0\uB294 \uC54A\uC740\uB370, \uD55C \uBC88\uC529 \uB9D0\uC774 \uB04A\uAE30\uBA74 \uADF8 \uC21C\uAC04\uC774 \uAE38\uAC8C \uB290\uAEF4\uC9D0."
        ],
        ban: [
          "\uAD00\uC2EC \uC5C6\uB294 \uCC99\uC744 \uC624\uB798 \uD558\uBA74 \uC0C1\uB300\uB294 \uC9C4\uC9DC\uB85C \uAD00\uC2EC \uC5C6\uB294 \uC904 \uC54C\uACE0 \uC815\uB9AC\uD568.",
          '"\uC6B0\uB9AC \uBCC4\uB85C \uC548 \uCE5C\uD558\uC796\uC544" \uAC19\uC740 \uC120 \uAE0B\uB294 \uB18D\uB2F4\uC740 \uC774 \uC0AC\uC774\uC5D0\uC120 \uAE08\uC9C0\uC784.'
        ],
        cheat: [
          '\uC791\uC740 \uAD00\uC2EC \uD558\uB098\uB97C \uD2F0 \uB0B4\uAE30("\uADF8\uAC70 \uB108 \uC88B\uC544\uD55C\uB2E4\uACE0 \uB4E4\uC5C8\uC5B4"). \uC774 \uC0AC\uC774\uB294 \uADF8 \uD55C\uB9C8\uB514\uB85C \uBC29\uD5A5\uC774 \uC815\uD574\uC9D0.',
          "\uAC19\uC774 \uD560 \uC77C\uC744 \uD558\uB098 \uB9CC\uB4E4\uC5B4\uB450\uBA74 \uC774 \uC0AC\uC774\uB294 \uC790\uC5F0\uC2A4\uB7FD\uAC8C \uC774\uC5B4\uC9D0. \uB300\uD654\uBCF4\uB2E4 \uC57D\uC18D\uC774 \uC798 \uBA39\uD798."
        ],
        doTogether: ["\uAC19\uC774 \uBB58 \uC900\uBE44\uD558\uB294 \uC77C(\uC120\uBB3C \uACE0\uB974\uAE30, \uBAA8\uC784 \uC900\uBE44) \u2014 \uC774 \uC0AC\uC774\uB294 \uBAA9\uC801\uC774 \uC788\uC5B4\uC57C \uD3B8\uD574\uC9D0"],
        fightTogether: ["\uB458\uC774\uC11C\uB9CC \uC5B4\uC0C9\uD558\uAC8C \uC788\uB294 \uAC83. \uC774 \uC0AC\uC774\uB294 \uB300\uD654 \uC18C\uC7AC\uAC00 \uC5C6\uC73C\uBA74 \uAE08\uBC29 \uBA48\uCDA4."]
      },
      fight: {
        point: [
          "\uC774 \uC0AC\uC774\uB294 \uC798 \uC548 \uC2F8\uC6B0\uB294\uB370, \uD55C \uBC88 \uC5B4\uAE0B\uB098\uBA74 \uC11C\uB85C \uC870\uC6A9\uD788 \uAC70\uB9AC\uB97C \uB460.",
          "\uC2F8\uC6B0\uBA74 \uB9D0\uC774 \uC9E7\uC544\uC9D0. \uADF8 \uC9E7\uC740 \uB9D0\uC774 \uC81C\uC77C \uC624\uB798 \uB0A8\uC74C."
        ],
        ban: [
          '"\uC544\uBB34\uAC83\uB3C4 \uC544\uB2C8\uC57C"\uB85C \uB36E\uC73C\uBA74 \uC774 \uC0AC\uC774\uB294 \uB2E4\uC2DC \uC548 \uBB3C\uC5B4\uBD04.',
          "\uC2F8\uC6B4 \uB4A4\uC5D0 \uD3C9\uC18C\uCC98\uB7FC \uB300\uD558\uBA74 \uC0C1\uB300\uB294 \uB118\uC5B4\uAC04 \uC904 \uC54C\uC9C0\uB9CC \uC0AC\uC2E4 \uC548 \uB118\uC5B4\uAC10."
        ],
        cheat: [
          '"\uC544\uAE4C \uADF8\uAC70 \uB098\uB294 \uC880 \uC2E0\uACBD \uC4F0\uC600\uC5B4"\uB77C\uACE0 \uB2F4\uBC31\uD558\uAC8C \uB9D0\uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uBC14\uB85C \uD480\uB9BC.',
          "\uBA3C\uC800 \uC5F0\uB77D\uD560 \uB54C \uC774\uC720\uB97C \uB9CC\uB4E4\uC9C0 \uB9D0\uACE0 \uADF8\uB0E5 \uC548\uBD80\uB97C \uBB3C\uC73C\uBA74 \uC774 \uC0AC\uC774\uB294 \uC624\uD788\uB824 \uD3B8\uD574\uD568."
        ],
        doTogether: ["\uC2F8\uC6B4 \uB4A4\uC5D0 \uAC00\uBCCD\uAC8C \uBB58 \uAC19\uC774 \uD558\uAE30(\uCEE4\uD53C, \uC0B0\uCC45). \uC774 \uC0AC\uC774\uB294 \uBD84\uC704\uAE30 \uC804\uD658\uC774 \uC57D\uC784."],
        fightTogether: ["\uC2F8\uC6B4 \uC598\uAE30\uB97C \uC624\uB798 \uBD99\uC7A1\uB294 \uAC83. \uC774 \uC0AC\uC774\uB294 \uD55C \uBC88 \uC815\uB9AC\uD558\uACE0 \uB118\uACA8\uC57C \uD568."]
      },
      closer: {
        point: [
          "\uC774\uBBF8 \uB300\uD654\uAC00 \uB418\uB294 \uC0AC\uC774\uC778\uB370 \uC11C\uB85C \uD55C \uBC1C\uC529 \uB0A8\uACA8\uB460. \uADF8\uB798\uC11C \uC2DC\uC791\uC774 \uC81C\uC77C \uC870\uC2EC\uC2A4\uB7EC\uC6C0.",
          "\uD2F0\uB97C \uC548 \uB0B4\uB294 \uC0AC\uC774\uC77C\uC218\uB85D \uD55C \uBC88 \uD45C\uD604\uD558\uBA74 \uD655 \uAC00\uAE4C\uC6CC\uC9D0. \uC774 \uC0AC\uC774\uB294 \uCCAB \uD45C\uD604\uC774 \uC804\uBD80\uC784."
        ],
        ban: [
          "\uB108\uBB34 \uC870\uC2EC\uD558\uBA74 \uCE5C\uAD6C\uB85C \uAD73\uC74C. \uC774 \uC0AC\uC774\uB294 \uC120\uC744 \uD55C \uBC88 \uB118\uC5B4\uC57C \uAD00\uACC4\uAC00 \uBC14\uB01C.",
          "\uC0C1\uB300 \uBC18\uC751\uC744 \uC7AC\uBA74\uC11C \uB9D0\uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uACC4\uC18D \uC81C\uC790\uB9AC\uC784."
        ],
        cheat: [
          "\uBA3C\uC800 \uBC25\uC744 \uBA39\uC790\uACE0 \uD558\uAE30. \uC774 \uC0AC\uC774\uB294 \uC9E7\uC740 \uC57D\uC18D \uD558\uB098\uAC00 \uC2DC\uC791\uC810\uC774 \uB428.",
          "\uC0C1\uB300\uAC00 \uC88B\uC544\uD558\uB294 \uAC78 \uAE30\uC5B5\uD588\uB2E4\uAC00 \uAEBC\uB0B4\uBA74 \uC774 \uC0AC\uC774\uB294 \uD655 \uC5F4\uB9BC. \uAE30\uC5B5\uC774 \uC560\uC815\uC73C\uB85C \uC77D\uD798."
        ],
        doTogether: ["\uAC19\uC774 \uC9E7\uAC8C \uBCFC\uC77C \uBCF4\uAE30(\uAC19\uC774 \uD1F4\uADFC, \uAC19\uC774 \uC7A5\uBCF4\uAE30) \u2014 \uC774 \uC0AC\uC774\uB294 \uC77C\uC0C1 \uB3D9\uC120\uC774 \uC798 \uBA39\uD798"],
        fightTogether: ["\uD070 \uC57D\uC18D\uC744 \uC7A1\uB294 \uAC83. \uC774 \uC0AC\uC774\uB294 \uBD80\uB2F4\uC774 \uB418\uBA74 \uBB3C\uB7EC\uB0A8."]
      }
    },
    clash: {
      key: "clash",
      nickname: "\uD2F0\uACA9\uD0DC\uACA9 \uC559\uC219",
      tag: "\uBD80\uB52A\uD788\uB294\uB370 \uC790\uAFB8 \uBCF4\uAC8C \uB428",
      factBomb: [
        "\uB458\uC740 \uB9D0\uD560 \uB54C\uB9C8\uB2E4 \uBD80\uB52A\uD788\uB294\uB370 \uC790\uAFB8 \uBCF4\uAC8C \uB428. \uC0AC\uC774\uAC00 \uB098\uC05C \uAC8C \uC544\uB2C8\uB77C \uACB0\uC774 \uBC18\uB300\uC784.",
        "\uC774 \uC0AC\uC774\uB294 \uD3B8\uD574\uC9C0\uB824\uBA74 \uD55C \uBA85\uC774 \uBA3C\uC800 \uD3EC\uAE30\uD574\uC57C \uD568. \uADFC\uB370 \uB458 \uB2E4 \uC548 \uD3EC\uAE30\uD568.",
        "\uC11C\uB85C\uAC00 \uC11C\uB85C\uB97C \uC774\uD574 \uBABB \uD558\uB294\uB370, \uADF8\uAC8C \uACC4\uC18D \uC2E0\uACBD \uC4F0\uC774\uAC8C \uB9CC\uB4E6."
      ],
      lens: {
        myLens: ["\uB098\uB294 \uC598\uB791 \uB9D0\uC774 \uC548 \uD1B5\uD55C\uB2E4\uACE0 \uC0DD\uAC01\uD558\uB294\uB370, \uC598\uB294 \uB098\uB97C \uC774\uD574\uD55C\uB2E4\uACE0 \uC0DD\uAC01\uD568. \uADF8\uAC8C \uC81C\uC77C \uB2F5\uB2F5\uD568."],
        theirLens: ["\uC598\uB294 \uC790\uAFB8 \uB0B4 \uBC29\uC2DD\uC744 \uBC14\uAFB8\uB824\uACE0 \uD568. \uB098\uB294 \uADF8\uB0E5 \uB0B4 \uBC29\uC2DD\uB300\uB85C \uD558\uACE0 \uC2F6\uC744 \uBFD0\uC784."],
        translated: ['"\uB108\uB97C \uBC14\uAFB8\uB824\uB294 \uAC8C \uC544\uB2C8\uB77C, \uB124\uAC00 \uC65C \uADF8\uB807\uAC8C \uD558\uB294\uC9C0 \uC54C\uACE0 \uC2F6\uC5B4."'],
        experiment: ['\uC774\uBC88 \uC8FC\uC5D0 \uD55C \uBC88, \uC0C1\uB300 \uD589\uB3D9\uC744 \uD574\uC11D\uD558\uC9C0 \uB9D0\uACE0 \uADF8\uB300\uB85C \uBB3C\uC5B4\uBCF4\uAE30("\uADF8\uB807\uAC8C \uD55C \uC774\uC720\uAC00 \uBB50\uC57C?").']
      },
      usual: {
        point: [
          "\uB458\uC774 \uC788\uC73C\uBA74 \uC0AC\uC18C\uD55C \uAC78\uB85C \uACC4\uC18D \uBD80\uB52A\uD788\uB294\uB370, \uADF8\uAC8C \uC774\uC0C1\uD558\uAC8C \uC548 \uC9C0\uB8E8\uD568.",
          "\uB300\uD654\uAC00 \uC790\uC8FC \uC5B4\uAE0B\uB098\uB294\uB370 \uADF8\uAC8C \uC6C3\uAE38 \uB54C\uAC00 \uC788\uC74C. \uC606\uC5D0\uC11C \uBCF4\uBA74 \uD2F0\uACA9\uD0DC\uACA9\uC774 \uCF58\uD150\uCE20\uC784."
        ],
        ban: [
          '"\uB108\uB294 \uC65C \uD56D\uC0C1 \uADF8\uB798" \uC774 \uB9D0\uC740 \uC774 \uC0AC\uC774\uC5D0\uC11C \uC2DC\uC791 \uC2E0\uD638\uC784. \uADF8 \uB9D0 \uB098\uC624\uBA74 \uADF8\uB0A0\uC740 \uAE38\uC5B4\uC9D0.',
          "\uC0C1\uB300 \uBC29\uC2DD\uC744 \uACE0\uCE58\uB824\uACE0 \uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uBC14\uB85C \uC804\uD22C\uC784. \uC870\uC5B8\uB3C4 \uC694\uCCAD\uBC1B\uACE0 \uD558\uAE30."
        ],
        cheat: [
          '\uC0C1\uB300 \uB9D0\uC744 \uD55C \uBC88 \uADF8\uB300\uB85C \uB530\uB77C \uB9D0\uD574\uBCF4\uAE30("\uADF8\uB7EC\uB2C8\uAE4C \uB124 \uB9D0\uC740 \uC774\uAC70\uC9C0?"). \uADF8\uAC70 \uD558\uB098\uB85C \uC2F8\uC6C0\uC774 \uC808\uBC18 \uC90C.',
          "\uBD80\uB52A\uD788\uB294 \uC9C0\uC810\uC744 \uC6C3\uC74C\uC73C\uB85C \uB118\uAE30\uAE30. \uC774 \uC0AC\uC774\uB294 \uC6C3\uC73C\uBA74 \uBC14\uB85C \uD480\uB9AC\uACE0, \uC9C4\uC9C0\uD574\uC9C0\uBA74 \uAE38\uC5B4\uC9D0."
        ],
        doTogether: ["\uAC19\uC774 \uBB54\uAC00 \uB9CC\uB4E4\uAC70\uB098 \uACE0\uCE58\uB294 \uC77C(\uC870\uB9BD, \uCCAD\uC18C, \uC694\uB9AC) \u2014 \uC190\uC774 \uBC14\uC058\uBA74 \uB9D0\uC774 \uC904\uC5B4\uC11C \uC798 \uB9DE\uC74C"],
        fightTogether: ["\uC624\uB798 \uAC19\uC740 \uACF5\uAC04\uC5D0 \uC788\uB294 \uAC83. \uC774 \uC0AC\uC774\uB294 \uC2DC\uAC04\uC774 \uAE38\uC5B4\uC9C0\uBA74 \uAF2D \uD55C \uBC88 \uD130\uC9D0."]
      },
      fight: {
        point: [
          "\uC2F8\uC6B0\uBA74 \uB458 \uB2E4 \uBB3C\uB7EC\uC11C\uC9C0 \uC54A\uC74C. \uADF8\uB798\uC11C \uACB0\uB860 \uC5C6\uC774 \uB05D\uB098\uACE0 \uB2E4\uC74C\uC5D0 \uB610 \uAC19\uC740 \uC598\uAE30\uAC00 \uB098\uC634.",
          "\uC774 \uC0AC\uC774\uB294 \uAC10\uC815\uC774 \uC544\uB2C8\uB77C \uBC29\uC2DD \uC2F8\uC6C0\uC774\uB77C, \uC11C\uB85C \uC65C \uADF8\uB7EC\uB294\uC9C0 \uC9C4\uC9DC\uB85C \uBAA8\uB984."
        ],
        ban: [
          '"\uB9D0\uD574\uB3C4 \uBAA8\uB97C \uAC70 \uC54C\uC544" \uC774 \uD55C\uB9C8\uB514\uAC00 \uC774 \uC0AC\uC774\uC758 \uB05D\uC784.',
          "\uC2F8\uC6B0\uB2E4\uAC00 \uC0C1\uB300 \uB9D0\uD22C\uB97C \uB530\uB77C \uD558\uB294 \uAC74 \uC6C3\uAE30\uB824\uB294 \uAC70\uC9C0\uB9CC \uC774 \uC0AC\uC774\uC5D0\uC120 \uB3C4\uBC1C\uB85C \uB4E4\uB9BC."
        ],
        cheat: [
          '\uB0B4 \uBC29\uC2DD\uC744 \uC124\uBA85\uD558\uC9C0 \uB9D0\uACE0 \uC774\uC720\uB9CC \uB9D0\uD558\uAE30("\uB098\uB294 \uC774\uAC8C \uBD88\uC548\uD574\uC11C \uADF8\uB798"). \uC774 \uC0AC\uC774\uB294 \uC774\uC720\uC5D0 \uC57D\uD568.',
          '\uC2F8\uC6C0\uC744 \uB05D\uB0BC \uB54C "\uC6B0\uB9AC \uB458 \uB2E4 \uB2E4\uB978 \uAC70 \uC54C\uC9C0? \uADF8\uAC78\uB85C \uAC00\uC790"\uB77C\uACE0 \uC815\uB9AC\uD558\uBA74 \uB450 \uBC88 \uC548 \uC2F8\uC6C0.'
        ],
        doTogether: ["\uC2F8\uC6B4 \uB4A4\uC5D0 \uAC01\uC790 \uC2DC\uAC04 \uAC16\uACE0 \uB2E4\uC2DC \uB9CC\uB098\uAE30. \uC774 \uC0AC\uC774\uB294 \uBC14\uB85C \uBD99\uC5B4 \uC788\uC73C\uBA74 \uB610 \uD130\uC9D0."],
        fightTogether: ["\uB204\uAC00 \uB9DE\uB294\uC9C0 \uC815\uD558\uB824\uB294 \uAC83. \uC774 \uC0AC\uC774\uB294 \uB2F5\uC774 \uC5C6\uACE0, \uC815\uD558\uB824 \uD560\uC218\uB85D \uAE38\uC5B4\uC9D0."]
      },
      closer: {
        point: [
          "\uBD80\uB52A\uD788\uC9C0\uB9CC \uB300\uD654\uAC00 \uC7AC\uBC0C\uC5B4\uC11C \uC790\uAFB8 \uBCF4\uAC8C \uB418\uB294 \uC0AC\uC774. \uCC98\uC74C\uC5D4 \uC774\uAC8C \uD638\uAC10\uC778\uC9C0 \uD5F7\uAC08\uB9BC.",
          "\uB9D0\uC774 \uC548 \uD1B5\uD558\uB294\uB370 \uACC4\uC18D \uC2E0\uACBD \uC4F0\uC774\uB294 \uAC8C \uC774 \uAD00\uACC4\uC758 \uC2DC\uC791\uC784."
        ],
        ban: [
          "\uCC98\uC74C\uBD80\uD130 \uC9C0\uC801\uD558\uBA74 \uC774 \uC0AC\uC774\uB294 \uBC14\uB85C \uB2EB\uD798. \uBD80\uB52A\uD788\uB294 \uAC74 \uCE5C\uD574\uC9C4 \uB2E4\uC74C\uC5D0 \uD574\uB3C4 \uB428.",
          "\uC0C1\uB300 \uBC29\uC2DD\uC744 \uB18D\uB2F4\uC73C\uB85C \uACC4\uC18D \uAC74\uB4DC\uB9AC\uBA74 \uD638\uAC10\uC774 \uC544\uB2C8\uB77C \uC9DC\uC99D\uC73C\uB85C \uB0A8\uC74C."
        ],
        cheat: [
          "\uC0C1\uB300\uC640 \uB2E4\uB978 \uC810\uC744 \uC778\uC815\uD558\uACE0 \uADF8\uAC78 \uBB3C\uC5B4\uBCF4\uAE30. \uC774 \uC0AC\uC774\uB294 \uCC28\uC774\uB97C \uC778\uC815\uD558\uBA74 \uC81C\uC77C \uBE68\uB9AC \uAC00\uAE4C\uC6CC\uC9D0.",
          "\uAC19\uC774 \uBB58 \uD574\uBCF4\uBA74 \uC774 \uC0AC\uC774\uB294 \uAE08\uBC29 \uD3B8\uD574\uC9D0. \uB9D0\uB85C\uB9CC \uD558\uBA74 \uACC4\uC18D \uC5B4\uAE0B\uB0A8."
        ],
        doTogether: ["\uAC19\uC774 \uC9E7\uAC8C \uBB58 \uD574\uBCF4\uAE30(\uBCFC\uB9C1, \uBC29\uD0C8\uCD9C) \u2014 \uC774 \uC0AC\uC774\uB294 \uBAB8\uC73C\uB85C \uBD80\uB52A\uD788\uBA74 \uC6C3\uC74C\uC774 \uB098\uC634"],
        fightTogether: ["\uC870\uC6A9\uD788 \uB9C8\uC8FC \uC549\uB294 \uAC83. \uC774 \uC0AC\uC774\uB294 \uB300\uD654 \uC18C\uC7AC\uAC00 \uC5C6\uC73C\uBA74 \uAE08\uBC29 \uC5B4\uC0C9\uD574\uC9D0."]
      }
    }
  };
  var SCORE_BANDS = [
    { min: 90, label: "\uCC22\uC5C8\uB2E4", line: "\uC774 \uC815\uB3C4\uBA74 \uC8FC\uBCC0\uC5D0\uC11C \uC774\uBBF8 \uC18C\uBB38\uB0AC\uC744 \uC870\uD569\uC784." },
    { min: 80, label: "\uC544\uC8FC \uC88B\uC74C", line: "\uD3B8\uD558\uAC8C \uC624\uB798 \uAC08 \uC870\uD569\uC784. \uC9C0\uAE08 \uD150\uC158 \uC720\uC9C0\uAC00 \uAD00\uAC74." },
    { min: 70, label: "\uC88B\uC74C", line: "\uC798 \uB9DE\uB294 \uBD80\uBD84\uC774 \uD655\uC2E4\uD788 \uC788\uACE0, \uC870\uC728\uD560 \uBD80\uBD84\uB3C4 \uD655\uC2E4\uD788 \uC788\uC74C." },
    { min: 60, label: "\uBCF4\uD1B5", line: "\uB178\uB825\uC774 \uD544\uC694\uD55C \uC870\uD569. \uADFC\uB370 \uB178\uB825\uD558\uBA74 \uC624\uB798 \uAC10." },
    { min: 0, label: "\uC8FC\uC758", line: "\uB9DE\uB294 \uBD80\uBD84\uC774 \uC801\uC5B4\uC11C \uB354 \uC870\uC2EC\uD574\uC57C \uD558\uB294 \uC870\uD569. \uADF8\uB798\uB3C4 \uBC29\uBC95\uC740 \uC788\uC74C." }
  ];
  function scoreBand(score) {
    return SCORE_BANDS.find((b) => score >= b.min) || SCORE_BANDS[SCORE_BANDS.length - 1];
  }

  // src/content/tone.js
  var TONES = {
    same: {
      key: "same",
      label: "\uB9D0\uD22C\uAE4C\uC9C0 \uB611\uAC19\uC74C",
      short: "\uC124\uBA85\uC774 \uD544\uC694 \uC5C6\uB294\uB370, \uB458 \uB2E4 \uACE0\uC9D1\uC774 \uC148",
      banExtra: [
        '\uB458 \uB2E4 \uAC19\uC740 \uBC29\uC2DD\uC73C\uB85C \uD654\uB0B4\uBA74 \uC544\uBB34\uB3C4 \uC815\uB9AC\uB97C \uBABB \uD568. "\uB098\uB3C4 \uD654\uB0AC\uC5B4"\uAC00 \uC11C\uB85C\uC5D0\uAC8C \uD280\uC5B4\uB098\uC624\uBA74 \uADF8\uB0A0\uC740 \uB05D\uC774 \uC5C6\uC74C.'
      ],
      cheatExtra: [
        '\uD55C \uBA85\uC774 \uBA3C\uC800 "\uB0B4\uAC00 \uC815\uB9AC\uD574\uBCFC\uAC8C" \uD558\uACE0 \uB098\uC11C\uAE30. \uC774 \uC870\uD569\uC740 \uB9AC\uB354 \uD55C \uBA85\uC774 \uD544\uC694\uD568.'
      ],
      translated: "\uC6B0\uB9AC \uB458 \uB2E4 \uAC19\uC740 \uBC29\uC2DD\uC73C\uB85C \uD654\uB0B4\uB2C8\uAE4C, \uD55C \uBA85\uC774 \uBA3C\uC800 \uBA48\uCDB0\uC57C \uC815\uB9AC\uAC00 \uB3FC."
    },
    interpreter: {
      key: "interpreter",
      label: "\uB9D0\uD22C \uD1B5\uC5ED \uD544\uC694",
      short: "\uD55C\uCABD\uC740 \uACB0\uB860\uBD80\uD130, \uD55C\uCABD\uC740 \uB9C8\uC74C\uBD80\uD130",
      banExtra: [
        '"\uADF8\uB798\uC11C \uACB0\uB860\uC774 \uBB50\uC57C?" \u2014 \uACB0\uB860\uD615\uC774 \uBB34\uC2EC\uCF54 \uB358\uC9C0\uB294\uB370, \uB9C8\uC74C\uD615\uC740 \uC774 \uD55C\uB9C8\uB514\uC5D0 \uB9D0\uC744 \uC811\uC74C.',
        '"\uC65C \uADF8\uB7F0 \uB9D0\uC744 \uD574?" \u2014 \uB9C8\uC74C\uD615\uC774 \uD655\uC778\uD558\uB824\uACE0 \uB358\uC9C0\uB294\uB370, \uACB0\uB860\uD615\uC740 \uCD94\uAD81\uC73C\uB85C \uB4E4\uC74C.'
      ],
      cheatExtra: [
        '\uACB0\uB860\uD615\uC5D0\uAC8C\uB294 "\uB098 \uC9C0\uAE08 \uD558\uC18C\uC5F0\uD558\uB294 \uAC70\uC57C, \uD574\uACB0 \uB9D0\uACE0"\uB97C \uBA3C\uC800 \uB9D0\uD574\uB450\uAE30. \uADF8 \uD55C\uB9C8\uB514\uBA74 \uC548 \uBD80\uB52A\uD798.',
        '\uB9C8\uC74C\uD615\uC5D0\uAC8C\uB294 "\uB108\uB294 \uC5B4\uB5BB\uAC8C \uB290\uAF08\uB294\uC9C0 \uBA3C\uC800 \uB9D0\uD574\uC918"\uB77C\uACE0 \uBB3C\uC73C\uBA74 \uBC14\uB85C \uC5F4\uB9BC.'
      ],
      translated: "\uD574\uACB0\uD574\uC8FC\uB824\uB294 \uAC70 \uC54C\uC544. \uADFC\uB370 \uC9C0\uAE08\uC740 \uADF8\uB0E5 \uB4E4\uC5B4\uC918."
    },
    speed: {
      key: "speed",
      label: "\uC18D\uB3C4\uAC00 \uB2E4\uB984",
      short: "\uD55C\uCABD\uC740 \uBBF8\uB9AC \uC815\uD558\uACE0, \uD55C\uCABD\uC740 \uADF8\uB54C \uC815\uD568",
      banExtra: [
        '"\uC65C \uACC4\uD68D\uC744 \uC548 \uC138\uC6CC?"\uC640 "\uC65C \uADF8\uB807\uAC8C\uAE4C\uC9C0 \uC815\uD574?"\uB294 \uB458 \uB2E4 \uC0C1\uB300\uB97C \uC2EC\uD558\uAC8C \uD3C9\uAC00\uD558\uB294 \uB9D0\uC784.',
        '"\uC544\uBB34\uAC70\uB098"\uB97C \uACC4\uC18D \uBC18\uBCF5\uD558\uBA74 \uC815\uD558\uB294 \uCABD\uC774 \uC9C0\uCE68. \uC774\uAC74 \uBC30\uB824\uAC00 \uC544\uB2C8\uB77C \uB5A0\uB118\uAE30\uAE30\uB85C \uB4E4\uB9BC.'
      ],
      cheatExtra: [
        "\uD070 \uD2C0\uB9CC \uC815\uD558\uACE0 \uC138\uBD80\uB294 \uBE44\uC6CC\uB450\uAE30. \uC774 \uC870\uD569\uC740 \uBE48\uCE78\uC774 \uC788\uC5B4\uC57C \uB458 \uB2E4 \uD3B8\uD568.",
        '"\uB0B4\uAC00 \uB450 \uAC1C \uACE0\uB97C\uAC8C, \uB124\uAC00 \uACE0\uB974\uBA74 \uB3FC" \uC774\uB807\uAC8C \uC120\uD0DD\uC9C0\uB97C \uC8FC\uBA74 \uC774 \uC870\uD569\uC740 \uC2F8\uC6B8 \uC77C\uC774 \uD655 \uC904\uC5B4\uB4E6.'
      ],
      translated: "\uB2E4 \uC815\uD558\uC790\uB294 \uAC8C \uC544\uB2C8\uB77C, \uD070 \uAC83\uB9CC \uC815\uD558\uACE0 \uB098\uBA38\uC9C0\uB294 \uADF8\uB54C \uC815\uD558\uC790."
    },
    battery: {
      key: "battery",
      label: "\uCDA9\uC804 \uBC29\uC2DD\uC774 \uB2E4\uB984",
      short: "\uD55C\uCABD\uC740 \uC0AC\uB78C\uC73C\uB85C, \uD55C\uCABD\uC740 \uD63C\uC790\uC11C \uCDA9\uC804\uD568",
      banExtra: [
        '"\uC65C \uC774\uB807\uAC8C \uC870\uC6A9\uD574"\uC640 "\uC65C \uC774\uB807\uAC8C\uAE4C\uC9C0 \uB098\uAC00"\uB294 \uB458 \uB2E4 \uC0C1\uB300\uB97C \uC774\uC0C1\uD55C \uC0AC\uB78C\uC73C\uB85C \uB9CC\uB4DC\uB294 \uB9D0\uC784.',
        "\uC57D\uC18D\uC744 \uC7A1\uC744 \uB54C \uC0C1\uB300 \uCEE8\uB514\uC158\uC744 \uC548 \uBB3C\uC73C\uBA74 \uC774 \uC870\uD569\uC740 \uC740\uADFC\uD788 \uC11C\uC6B4\uD568\uC774 \uC313\uC784."
      ],
      cheatExtra: [
        "\uB9CC\uB09C \uB2E4\uC74C \uB0A0\uC740 \uBE44\uC6CC\uB450\uAE30. \uC774 \uC870\uD569\uC740 \uD68C\uBCF5 \uC2DC\uAC04\uC744 \uBBF8\uB9AC \uC815\uD574\uB450\uBA74 \uC548 \uC2F8\uC6C0.",
        '"\uC624\uB298 \uC0AC\uB78C \uB9CE\uC544\uC11C \uC880 \uD798\uB4E4\uBA74 \uB9D0\uD574"\uB77C\uACE0 \uBA3C\uC800 \uAEBC\uB0B4\uBA74 \uC774 \uC870\uD569\uC740 \uD6E8\uC52C \uD3B8\uD574\uC9D0.'
      ],
      translated: "\uB108\uB294 \uBC16\uC73C\uB85C \uB098\uAC00\uC57C \uD480\uB9AC\uACE0 \uB098\uB294 \uC9D1\uC5D0 \uC788\uC5B4\uC57C \uD480\uB824. \uADF8 \uCC28\uC774\uB9CC \uC54C\uBA74 \uB3FC."
    },
    interest: {
      key: "interest",
      label: "\uAD00\uC2EC\uC0AC\uAC00 \uB2E4\uB984",
      short: "\uD55C\uCABD\uC740 \uAC00\uB2A5\uC131, \uD55C\uCABD\uC740 \uD604\uC2E4",
      banExtra: [
        '"\uADF8\uAC8C \uBB34\uC2A8 \uC18C\uB9AC\uC57C"\uB97C \uBC18\uBCF5\uD558\uBA74 \uC774 \uB300\uD654\uB294 \uADF8 \uC790\uB9AC\uC5D0\uC11C \uB2EB\uD798.',
        "\uC0C1\uB300\uAC00 \uAF42\uD78C \uAC78 \uD758\uB9AC\uB4EF \uB118\uAE30\uBA74 \uC774 \uC870\uD569\uC740 \uADF8\uAC78 \uC624\uB798 \uAE30\uC5B5\uD568."
      ],
      cheatExtra: [
        "\uC0C1\uB300 \uAD00\uC2EC\uC0AC\uC5D0 \uD55C \uBC88\uB9CC \uC9C4\uC9DC\uB85C \uBB3C\uC5B4\uBCF4\uAE30. \uC774 \uC870\uD569\uC740 \uC9C8\uBB38 \uD558\uB098\uB85C \uC774\uC5B4\uC9D0.",
        "\uB0B4\uAC00 \uC544\uB294 \uAC78 \uD558\uB098 \uC124\uBA85\uD574\uC8FC\uACE0, \uC0C1\uB300\uAC00 \uC544\uB294 \uAC78 \uD558\uB098 \uBC30\uC6B0\uAE30. \uC774 \uC870\uD569\uC740 \uAD50\uD658\uC5D0\uC11C \uBD99\uC74C."
      ],
      translated: "\uB0B4\uAC00 \uC544\uB294 \uAC78 \uB124\uAC00 \uBAA8\uB974\uACE0, \uB124\uAC00 \uC544\uB294 \uAC78 \uB0B4\uAC00 \uBAB0\uB77C. \uADF8\uAC8C \uC6B0\uB9AC\uAC00 \uD560 \uC598\uAE30\uC784."
    },
    alien: {
      key: "alien",
      label: "\uC0AC\uB294 \uD589\uC131\uC774 \uB2E4\uB984",
      short: "\uB9D0\uC774 \uD1B5\uD558\uB294 \uC21C\uAC04\uC774 \uC624\uD788\uB824 \uC2E0\uAE30\uD55C \uC870\uD569",
      banExtra: [
        "\uB458\uC774 \uC544\uB294 \uCC99\uD558\uB294 \uC21C\uAC04 \uB300\uD654\uAC00 \uB04A\uAE40. \uBAA8\uB974\uBA74 \uBAA8\uB978\uB2E4\uACE0 \uD558\uB294 \uAC8C \uC774 \uC870\uD569\uC758 \uAE30\uC220\uC784.",
        '"\uB108\uB294 \uC774\uD574 \uBABB \uD560 \uAC70\uC57C"\uB97C \uBA3C\uC800 \uB9D0\uD558\uBA74 \uC774 \uC870\uD569\uC740 \uC601\uC601 \uC548 \uAC00\uAE4C\uC6CC\uC9D0.'
      ],
      cheatExtra: [
        "\uC11C\uB85C \uB2E4\uB978 \uAC78 \uD558\uB098\uC529 \uC124\uBA85\uD574\uC8FC\uAE30. \uC774 \uC870\uD569\uC740 \uC124\uBA85\uC774 \uACE7 \uC560\uC815\uC784.",
        "\uC0C1\uB300\uAC00 \uBC18\uC751\uD558\uB294 \uC9C0\uC810\uC744 \uD558\uB098 \uCC3E\uC544\uB450\uAE30. \uADF8 \uD558\uB098\uB85C \uB300\uD654\uAC00 \uACC4\uC18D \uC774\uC5B4\uC9D0."
      ],
      translated: "\uB108\uB791 \uB098\uB294 \uB2E4\uB974\uAC8C \uC0DD\uACBC\uC5B4. \uADF8\uAC78 \uC124\uBA85\uD558\uB294 \uB370 \uC2DC\uAC04\uC744 \uC4F0\uB294 \uAC8C \uC6B0\uB9AC\uD55C\uD14C\uB294 \uC81C\uC77C \uBE60\uB978 \uAE38\uC774\uC57C."
    }
  };
  var UNKNOWN_TONE = {
    key: "unknown",
    label: "\uB9D0\uD22C\uB294 \uC544\uC9C1 \uBAA8\uB984",
    short: "\uC0AC\uC8FC\uB85C\uB9CC \uBCF4\uB294 \uCF00\uBBF8",
    banExtra: [
      "MBTI\uB97C \uBAA8\uB974\uB294 \uC0C1\uB300\uB77C\uBA74 \uB9D0\uD22C\uBCF4\uB2E4 \uD0C0\uC774\uBC0D\uC744 \uBA3C\uC800 \uBD10. \uC0C1\uB300\uAC00 \uBC14\uC05C \uC5BC\uAD74\uC774\uBA74 \uACB0\uB860\uBD80\uD130 \uAEBC\uB0B4\uC9C0 \uC54A\uB294 \uAC8C \uC88B\uC544."
    ],
    cheatExtra: [
      "\uC0C1\uB300\uAC00 \uD3B8\uD55C \uC2DC\uAC04\uC5D0 \uC9E7\uAC8C \uB9D0 \uAC70\uB294 \uAC8C \uC774 \uC870\uD569\uC5D0\uC11C \uC81C\uC77C \uC548\uC804\uD55C \uBC29\uBC95\uC774\uC57C."
    ],
    translated: "\uB108\uC758 \uB9D0\uD22C\uB294 \uBAA8\uB974\uC9C0\uB9CC, \uC624\uB298\uC740 \uC774\uB807\uAC8C \uB9D0\uD558\uBA74 \uD1B5\uD560 \uAC70\uC57C."
  };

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
      mood: "\uC0C8\uB85C \uC2DC\uC791\uD558\uB294 \uC598\uAE30\uAC00 \uC798 \uBD99\uB294 \uB0A0. \uACC4\uD68D \uC598\uAE30\uB97C \uAEBC\uB0B4\uBA74 \uB300\uD654\uAC00 \uC774\uC5B4\uC9D0."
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
      mood: "\uD150\uC158\uC774 \uC62C\uB77C\uAC00\uB294 \uB0A0. \uC624\uB798 \uC549\uC544 \uC788\uAE30\uBCF4\uB2E4 \uC9E7\uAC8C \uC5EC\uB7EC \uAC1C \uD558\uB294 \uAC8C \uC798 \uB9DE\uC74C."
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
      mood: "\uCC9C\uCC9C\uD788 \uAC00\uB77C\uC549\uB294 \uB0A0. \uC548\uC815\uC801\uC778 \uC598\uAE30\uAC00 \uC798 \uD1B5\uD558\uACE0 \uAE09\uD55C \uC57D\uC18D\uC740 \uD53C\uD558\uB294 \uAC8C \uC88B\uC74C."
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
      mood: "\uACB0\uB860\uC774 \uBE68\uB9AC \uB098\uB294 \uB0A0. \uB300\uC2E0 \uB9D0\uC774 \uC9E7\uC544\uC838\uC11C \uCC28\uAC11\uAC8C \uB4E4\uB9B4 \uC218 \uC788\uC74C."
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
      mood: "\uB9D0\uC774 \uAE4A\uC5B4\uC9C0\uB294 \uB0A0. \uC870\uC6A9\uD55C \uB370\uC11C \uC598\uAE30\uD558\uBA74 \uD3C9\uC18C\uBCF4\uB2E4 \uC18D\uC598\uAE30\uAC00 \uB098\uC634."
    }
  };
  var ILJIN_RELATION_LINE = {
    \uC0DD: "\uC624\uB298\uC740 \uD55C\uCABD\uC774 \uBA3C\uC800 \uB9D0 \uAC78\uBA74 \uC798 \uBC1B\uC544\uC9C0\uB294 \uB0A0.",
    \uBE44: "\uC624\uB298\uC740 \uB458 \uB2E4 \uD3B8\uD558\uAC8C \uB9D0\uD560 \uC218 \uC788\uB294 \uB0A0. \uBB34\uB9AC\uD560 \uD544\uC694 \uC5C6\uC74C.",
    \uADF9: "\uC624\uB298\uC740 \uB9D0\uC774 \uC138\uAC8C \uB098\uAC00\uAE30 \uC26C\uC6B4 \uB0A0. \uD55C \uBC88 \uBB3C\uC5B4\uBCF4\uACE0 \uB9D0\uD558\uB294 \uAC8C \uC88B\uC74C."
  };

  // src/core/scoring.js
  function hashStr(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i += 1) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }
  function pick(arr, seed) {
    if (!arr || !arr.length) return "";
    return arr[hashStr(seed) % arr.length];
  }
  var HARMONY = /* @__PURE__ */ new Set(["\uC721\uD569", "\uC0BC\uD569"]);
  var FRICTION = /* @__PURE__ */ new Set(["\uCDA9", "\uD615", "\uD30C", "\uD574"]);
  function archetypeOf(a, b) {
    const el = elementRelation(a.dayElement, b.dayElement).type;
    const br = branchRelation(a.dayBranch, b.dayBranch);
    const harmony = HARMONY.has(br);
    const friction = FRICTION.has(br);
    if (el === "\uC0DD") return harmony ? "bond" : friction ? "spark" : "magnet";
    if (el === "\uBE44") return harmony ? "mirror" : friction ? "rival" : "comfy";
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
  function sajuScoreOf(a, b) {
    var _a;
    const el = elementRelation(a.dayElement, b.dayElement);
    let s = 60;
    s += el.type === "\uC0DD" ? 12 : el.type === "\uBE44" ? 6 : -7;
    if (el.direction === "theirsToMine") s += 2;
    const br = branchRelation(a.dayBranch, b.dayBranch);
    s += br === "\uC721\uD569" ? 15 : br === "\uC0BC\uD569" ? 11 : br === "\uBB34\uAD00" ? 2 : br === "\uCDA9" ? -13 : br === "\uD615" ? -7 : br === "\uD30C" ? -5 : -4;
    const st = stemRelation(a.dayStem, b.dayStem);
    s += st === "\uD569" ? 5 : st === "\uCDA9" ? -5 : 0;
    const sameYinYang = STEMS.indexOf(a.dayStem) % 2 === STEMS.indexOf(b.dayStem) % 2;
    s += sameYinYang ? 1 : 4;
    s += (_a = TEN_GOD_POINTS[tenGod(a.dayStem, b.dayStem)]) != null ? _a : 0;
    if (a.lacking && b.dominant === a.lacking) s += 3;
    if (b.lacking && a.dominant === b.lacking) s += 3;
    if (a.hourBranch && b.hourBranch) {
      const hb = branchRelation(a.hourBranch, b.hourBranch);
      s += HARMONY.has(hb) ? 4 : hb === "\uCDA9" ? -5 : FRICTION.has(hb) ? -3 : 1;
    }
    return Math.max(32, Math.min(97, Math.round(s)));
  }
  function weightsFor(a, b) {
    const bothMbti = Boolean(normalizeMbti(a.mbti) && normalizeMbti(b.mbti));
    const bothTime = !a.timeUnknown && !b.timeUnknown;
    const label = bothTime ? "\uCD9C\uC0DD\uC2DC\uAC04\uAE4C\uC9C0 \uBCF8 \uCF00\uBBF8" : "\uC0DD\uB144\uC6D4\uC77C\uB85C \uBCF8 \uCF00\uBBF8";
    if (!bothMbti) {
      return { saju: 100, mbti: 0, mode: "saju", label, badge: "\uC0AC\uC8FC \uAE30\uBCF8 \uCF00\uBBF8" };
    }
    return bothTime ? { saju: 75, mbti: 25, mode: "4ju", label, badge: "\uC0AC\uC8FC \xD7 MBTI \uCF00\uBBF8" } : { saju: 65, mbti: 35, mode: "3ju", label, badge: "\uC0AC\uC8FC \xD7 MBTI \uCF00\uBBF8" };
  }
  function chipsOf(a, b, arch, tone, fn) {
    const elA = a.dayElement;
    const elB = b.dayElement;
    const elName = { \uBAA9: "\uBAA9", \uD654: "\uD654", \uD1A0: "\uD1A0", \uAE08: "\uAE08", \uC218: "\uC218" };
    const br = branchRelation(a.dayBranch, b.dayBranch);
    const st = stemRelation(a.dayStem, b.dayStem);
    const rel = elementRelation(elA, elB);
    const relChip = rel.type === "\uC0DD" ? `#${elA}\uC0DD${elB}` : rel.type === "\uADF9" ? `#${elA}\uADF9${elB}` : `#\uBE44\uD654_${elA}`;
    const out = [
      `#\uC77C\uAC04_${a.dayStem}${elName[elA]}`,
      `#\uC77C\uAC04_${b.dayStem}${elName[elB]}`,
      relChip,
      `#\uC77C\uC9C0_${br}`
    ];
    if (st !== "\uBB34\uAD00") out.push(`#\uCC9C\uAC04_${st}`);
    out.push(`#${arch.tag.replace(/\s/g, "")}`);
    const ma = normalizeMbti(a.mbti);
    const mb = normalizeMbti(b.mbti);
    if (ma) out.push(`#${ma}`);
    if (mb) out.push(`#${mb}`);
    if (!ma && !mb) out.push("#\uC0AC\uC8FC\uAE30\uBCF8\uCF00\uBBF8");
    if (tone.key !== "unknown") out.push(`#${tone.label.replace(/\s/g, "")}`);
    return out;
  }
  function manualOf(person) {
    const mbti = normalizeMbti(person == null ? void 0 : person.mbti);
    const p = typeProfileOf(mbti);
    if (!p) return null;
    return {
      mbti,
      name: person.name,
      headline: p.headline,
      rows: [
        { k: "\uACB0\uC815", v: p.decision },
        { k: "\uAC08\uB4F1", v: p.conflict },
        { k: "\uAC10\uC815", v: p.emotion },
        { k: "\uC18D\uB3C4", v: p.speed }
      ],
      approach: p.approach,
      avoid: p.avoid
    };
  }
  function analyzePair(a, b, today) {
    const ma = normalizeMbti(a.mbti);
    const mb = normalizeMbti(b.mbti);
    const mbtiKnown = Boolean(ma && mb);
    const pairStage = mbtiKnown ? "full" : ma || mb ? "one" : "saju";
    const archKey = archetypeOf(a, b);
    const arch = ARCHETYPES[archKey];
    const toneKey = mbtiKnown ? toneKeyOf(ma, mb) : "unknown";
    const tone = mbtiKnown ? TONES[toneKey] : UNKNOWN_TONE;
    const fn = mbtiKnown ? functionInteraction(ma, mb, a.name, b.name) : null;
    const sajuScore = sajuScoreOf(a, b);
    const w = weightsFor(a, b);
    const mScore = mbtiKnown ? fn.score : null;
    const score = Math.max(20, Math.min(99, Math.round((sajuScore * w.saju + (mScore || 0) * w.mbti) / 100)));
    const pairKey2 = `${a.key}|${b.key}|${ma || "-"}|${mb || "-"}`;
    const band = scoreBand(score);
    const elRel = elementRelation(a.dayElement, b.dayElement);
    const deltaA = today ? iljinAffinity(a, today) : 0;
    const deltaB = today ? iljinAffinity(b, today) : 0;
    const todayScore2 = Math.max(20, Math.min(99, Math.round(score + (deltaA + deltaB) * 0.7)));
    const todayBand = scoreBand(todayScore2);
    return {
      a,
      b,
      pairKey: pairKey2,
      archKey,
      arch,
      toneKey,
      tone,
      mbtiKnown,
      mbtiStage: pairStage,
      fn,
      manual: manualOf(b),
      myManual: manualOf(a),
      weights: w,
      score,
      todayScore: todayScore2,
      todayBand,
      sajuScore,
      mbtiScore: mScore,
      band,
      elementRelation: elRel,
      branchRelation: branchRelation(a.dayBranch, b.dayBranch),
      stemRelation: stemRelation(a.dayStem, b.dayStem),
      tenGod: tenGod(a.dayStem, b.dayStem),
      nickname: arch.nickname,
      tag: arch.tag,
      factBomb: pick(arch.factBomb, `${pairKey2}|fact`),
      oneLine: band.line,
      chips: chipsOf(a, b, arch, tone, fn),
      axisDiffs: mbtiKnown ? axisDiffs(ma, mb) : [],
      mbA: ma,
      mbB: mb,
      today: today ? {
        iljin: today,
        deltaA,
        deltaB,
        topic: pick(DAILY[today.stemElement].topic, `${pairKey2}|topic|${today.date}`),
        place: pick(DAILY[today.stemElement].place, `${pairKey2}|place|${today.date}`),
        mood: DAILY[today.stemElement].mood,
        relationLine: ILJIN_RELATION_LINE[elementRelation(today.stemElement, a.dayElement).type] || ""
      } : null
    };
  }
  function talkOf(pair, situationKey) {
    const { arch, tone, pairKey: pairKey2, b } = pair;
    const sit = arch[situationKey] || arch.usual;
    const seed = `${pairKey2}|${situationKey}`;
    const tonePart = tone.banExtra && tone.cheatExtra ? {
      banExtra: pick(tone.banExtra, `${seed}|tone|ban`),
      cheatExtra: pick(tone.cheatExtra, `${seed}|tone|cheat`)
    } : {};
    const typeTone = pair.mbtiKnown ? TYPE_TONE[normalizeMbti(b.mbti)] : null;
    return {
      situation: SITUATIONS.find((s) => s.key === situationKey) || SITUATIONS[0],
      point: pick(sit.point, `${seed}|point`),
      bans: [pick(sit.ban, `${seed}|ban1`), pick(sit.ban, `${seed}|ban2`), tonePart.banExtra, typeTone == null ? void 0 : typeTone.ban].filter(Boolean),
      cheats: [pick(sit.cheat, `${seed}|cheat`), tonePart.cheatExtra, typeTone == null ? void 0 : typeTone.cheat].filter(Boolean),
      doTogether: pick(sit.doTogether, `${seed}|do`),
      fightTogether: pick(sit.fightTogether, `${seed}|fight`),
      toneLine: situationKey === "usual" ? tone.translated : null,
      label: (b == null ? void 0 : b.name) || "\uC0C1\uB300"
    };
  }
  function lensOf(pair) {
    const { arch, pairKey: pairKey2, tone } = pair;
    const seed = `${pairKey2}|lens`;
    return {
      myLens: pick(arch.lens.myLens, `${seed}|my`),
      theirLens: pick(arch.lens.theirLens, `${seed}|their`),
      translated: pick(arch.lens.translated, `${seed}|tr`),
      toneTranslated: tone.translated,
      experiment: pick(arch.lens.experiment, `${seed}|exp`)
    };
  }
  function dailyMatches(me, people, today) {
    if (!people.length) return { nice: null, worst: null };
    const scored = people.map((p) => {
      const pair = analyzePair(me, p, today);
      return { person: p, pair, score: pair.todayScore };
    }).sort((x, y) => y.score - x.score);
    return { nice: scored[0], worst: scored[scored.length - 1] };
  }
  function analyzeGroup(me, people, today) {
    const members = [me, ...people];
    const pairs = [];
    for (let i = 0; i < members.length; i += 1) {
      for (let j = i + 1; j < members.length; j += 1) {
        pairs.push(analyzePair(members[i], members[j], today));
      }
    }
    pairs.sort((x, y) => y.score - x.score);
    const moodPerson = [...people].sort((x, y) => {
      var _a, _b;
      const sx = (x.dayElement === "\uD654" ? 3 : x.dayElement === "\uBAA9" ? 2 : x.dayElement === "\uD1A0" ? 1 : 0) + (((_a = normalizeMbti(x.mbti)) == null ? void 0 : _a[0]) === "E" ? 3 : 0);
      const sy = (y.dayElement === "\uD654" ? 3 : y.dayElement === "\uBAA9" ? 2 : y.dayElement === "\uD1A0" ? 1 : 0) + (((_b = normalizeMbti(y.mbti)) == null ? void 0 : _b[0]) === "E" ? 3 : 0);
      return sy - sx;
    })[0];
    const elementGap = ELEMENTS.map((e) => ({
      e,
      n: members.reduce((acc, m) => acc + m.elementCount[e], 0)
    })).sort((x, y) => x.n - y.n)[0];
    const mbtiList = members.map((m) => normalizeMbti(m.mbti)).filter(Boolean);
    let mbtiGap = null;
    if (mbtiList.length >= 2) {
      const letters = ["E", "I", "N", "S", "T", "F", "J", "P"];
      for (let i = 0; i < 4; i += 1) {
        const a = letters[i * 2];
        const b = letters[i * 2 + 1];
        const hasA = mbtiList.some((m) => m[i] === a);
        const hasB = mbtiList.some((m) => m[i] === b);
        if (!hasA) {
          mbtiGap = a;
          break;
        }
        if (!hasB) {
          mbtiGap = b;
          break;
        }
      }
    }
    const avg = Math.round(pairs.reduce((acc, p) => acc + p.score, 0) / pairs.length);
    return {
      members,
      pairs,
      avg,
      best: pairs[0],
      conflict: pairs[pairs.length - 1],
      moodPerson,
      elementGap: elementGap.e,
      mbtiGap,
      totalScore: avg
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
      line: "\uC0C8\uB85C \uC2DC\uC791\uD558\uB294 \uCABD\uC73C\uB85C \uAE30\uC6B4\uC774 \uBED7\uB294 \uB0A0"
    },
    \uD654: {
      image: "\uD55C\uB0AE\uC758 \uBCD5",
      vibe: "\uD65C\uD65C \uC624\uB974\uB294",
      color: "\uBE68\uAC15",
      colorHex: "#FF5A5E",
      direction: "\uB0A8\uCABD",
      place: "\uBC1D\uACE0 \uC0AC\uB78C \uB9CE\uC740 \uC790\uB9AC",
      line: "\uB4DC\uB7EC\uB0B4\uACE0 \uB370\uC6B0\uB294 \uCABD\uC73C\uB85C \uAE30\uC6B4\uC774 \uC624\uB974\uB294 \uB0A0"
    },
    \uD1A0: {
      image: "\uB450\uD23C\uD55C \uD759",
      vibe: "\uAC00\uB77C\uC549\uC544 \uBC84\uD2F0\uB294",
      color: "\uB178\uB791",
      colorHex: "#C88A3D",
      direction: "\uC775\uC219\uD55C \uC9D1 \uADFC\uCC98",
      place: "\uC9D1 \uADFC\uCC98 \uC775\uC219\uD55C \uC790\uB9AC",
      line: "\uC911\uC2EC\uC744 \uC7A1\uACE0 \uBC84\uD2F0\uB294 \uCABD\uC73C\uB85C \uAE30\uC6B4\uC774 \uAC00\uB77C\uC549\uB294 \uB0A0"
    },
    \uAE08: {
      image: "\uBCBC\uB9B0 \uCE7C",
      vibe: "\uB05D\uC744 \uB9FA\uB294",
      color: "\uD770\uC0C9",
      colorHex: "#7B8794",
      direction: "\uC11C\uCABD",
      place: "\uC815\uB9AC\uB41C \uCC45\uC0C1\xB7\uC870\uC6A9\uD55C \uC790\uB9AC",
      line: "\uC815\uB9AC\uD558\uACE0 \uB04A\uC5B4\uB0B4\uB294 \uCABD\uC73C\uB85C \uAE30\uC6B4\uC774 \uC11C\uB294 \uB0A0"
    },
    \uC218: {
      image: "\uAE4A\uC740 \uBB3C",
      vibe: "\uC870\uC6A9\uD788 \uC2A4\uBA70\uB4DC\uB294",
      color: "\uD30C\uB791",
      colorHex: "#3182F6",
      direction: "\uBD81\uCABD",
      place: "\uC870\uC6A9\uD558\uACE0 \uBB3C \uAC00\uAE4C\uC6B4 \uC790\uB9AC",
      line: "\uC77D\uACE0 \uC2A4\uBA70\uB4DC\uB294 \uCABD\uC73C\uB85C \uAE30\uC6B4\uC774 \uD750\uB974\uB294 \uB0A0"
    }
  };
  var TODAY_RELATION = {
    in: {
      label: "\uBC1B\uB294 \uB0A0",
      lines: [
        "\uC624\uB298 \uAE30\uC6B4\uC774 \uB0B4 \uCABD\uC73C\uB85C \uB4E4\uC5B4\uC624\uB294 \uB0A0. \uC2DC\uD0A4\uC9C0 \uC54A\uC544\uB3C4 \uC77C\uC774 \uD480\uB9AC\uACE0, \uBBF8\uB904\uB454 \uBD80\uD0C1 \uD558\uB098\uB294 \uC624\uB298 \uAEBC\uB0B4\uBA74 \uC798 \uBC1B\uC544\uC9D0.",
        "\uC624\uB298\uC740 \uD750\uB984\uC774 \uB0B4 \uD3B8\uC778 \uB0A0. \uC0C8\uB85C \uBC8C\uC774\uAE30\uBCF4\uB2E4 \uC815\uB9AC\uD574\uB454 \uAC78 \uB9C8\uBB34\uB9AC\uD558\uBA74 \uACB0\uACFC\uAC00 \uB0A8\uACE0, \uBB3C\uC5B4\uBCFC \uC0AC\uB78C\uC5D0\uAC8C \uBB3C\uC5B4\uBCF4\uBA74 \uB2F5\uC774 \uC798 \uB098\uC634.",
        "\uC624\uB298\uC740 \uCC44\uC6CC\uC9C0\uB294 \uB0A0. \uBAB8\uC774 \uAC00\uBCCD\uACE0 \uD310\uB2E8\uC774 \uBE68\uB77C\uC9C0\uB2C8, \uBBF8\uB904\uB454 \uACB0\uC815 \uD558\uB098\uB294 \uC624\uB298 \uB0B4\uB824\uB3C4 \uB428."
      ]
    },
    out: {
      label: "\uD37C\uC8FC\uB294 \uB0A0",
      lines: [
        "\uC624\uB298\uC740 \uB0B4 \uAE30\uC6B4\uC774 \uBC16\uC73C\uB85C \uB098\uAC00\uB294 \uB0A0. \uC77C\uC740 \uC798 \uB418\uB294\uB370 \uC0AC\uB78C\uC5D0\uAC8C \uB2E4 \uC368\uBC84\uB9AC\uBA74 \uC800\uB141\uC5D0 \uD145 \uBE54. \uC911\uAC04\uC5D0 \uD55C \uBC88 \uB04A\uC5B4 \uC26C\uAE30.",
        "\uC624\uB298\uC740 \uB0B4\uAC00 \uBA3C\uC800 \uC6C0\uC9C1\uC5EC\uC57C \uAD74\uB7EC\uAC00\uB294 \uB0A0. \uC124\uBA85\uD560 \uC77C\uC774 \uB298\uACE0, \uB0A8 \uCC59\uAE30\uB2E4 \uB0B4 \uC77C\uC774 \uBC00\uB9AC\uAE30 \uC26C\uC6C0.",
        "\uC624\uB298\uC740 \uC7AC\uC8FC\uAC00 \uB4DC\uB7EC\uB098\uB294 \uB0A0. \uB300\uC2E0 \uB2E4 \uD574\uC8FC\uBA74 \uACE0\uB9D9\uB2E4\uB294 \uB9D0\uB9CC \uB0A8\uC73C\uB2C8, \uD558\uB098\uB294 \uB0B4 \uBAAB\uC73C\uB85C \uB0A8\uACA8\uB450\uAE30."
      ]
    },
    same: {
      label: "\uACB0\uC774 \uB9DE\uB294 \uB0A0",
      lines: [
        "\uC624\uB298\uC740 \uB0B4 \uACB0\uACFC \uAC19\uC740 \uAE30\uC6B4\uC774 \uB3C4\uB294 \uB0A0. \uD3C9\uC18C \uD558\uB358 \uB300\uB85C \uD558\uBA74 \uBB34\uB9AC \uC5C6\uC774 \uC9C0\uB098\uAC00\uACE0, \uCDE8\uD5A5\uC774 \uBE44\uC2B7\uD55C \uC0AC\uB78C\uACFC \uB9D0\uC774 \uC798 \uD1B5\uD568.",
        "\uC624\uB298\uC740 \uD798 \uBE7C\uACE0 \uAC00\uB3C4 \uB418\uB294 \uB0A0. \uD06C\uAC8C \uBC8C\uC774\uC9C0 \uB9D0\uACE0 \uD558\uB358 \uAC78 \uC774\uC5B4\uAC00\uBA74 \uC54C\uC544\uC11C \uAD74\uB7EC\uAC10.",
        "\uC624\uB298\uC740 \uD150\uC158\uC774 \uACE0\uB978 \uB0A0. \uD280\uC9C0\uB3C4 \uAC00\uB77C\uC549\uC9C0\uB3C4 \uC54A\uC73C\uB2C8, \uD558\uB8E8 \uC21C\uC11C\uB300\uB85C \uC6C0\uC9C1\uC774\uBA74 \uD3B8\uD568."
      ]
    },
    press: {
      label: "\uB20C\uB9AC\uB294 \uB0A0",
      lines: [
        "\uC624\uB298\uC740 \uAE30\uC6B4\uC774 \uB098\uB97C \uB204\uB974\uB294 \uB0A0. \uC0AC\uC18C\uD55C \uC77C\uC5D0 \uC608\uBBFC\uD574\uC9C0\uACE0 \uB9D0\uC774 \uC138\uAC8C \uB098\uAC00\uAE30 \uC26C\uC6C0. \uC911\uC694\uD55C \uACB0\uC815\uC740 \uD558\uB8E8 \uBBF8\uB8E8\uAE30.",
        "\uC624\uB298\uC740 \uBAB8\uC774 \uBA3C\uC800 \uBB34\uAC70\uC6CC\uC9C0\uB294 \uB0A0. \uC77C\uC774 \uBAB0\uB9AC\uBA74 \uC9DC\uC99D\uC774 \uB9D0\uB85C \uB098\uAC00\uB2C8, \uB2F5\uC7A5\uC740 \uD55C \uBC15\uC790 \uB450\uACE0 \uD558\uAE30.",
        "\uC624\uB298\uC740 \uBC84\uD2F0\uB294 \uB0A0. \uC0C8\uB85C \uBC8C\uC774\uC9C0 \uB9D0\uACE0 \uD558\uB358 \uAC83\uB9CC \uC815\uB9AC\uD574\uB3C4 \uCDA9\uBD84\uD568."
      ]
    },
    push: {
      label: "\uBC00\uC5B4\uC57C \uD558\uB294 \uB0A0",
      lines: [
        "\uC624\uB298\uC740 \uB0B4\uAC00 \uD798\uC744 \uC368\uC11C \uBC00\uC5B4\uC57C \uD558\uB294 \uB0A0. \uBC00\uBA74 \uBC00\uB9AC\uB294 \uB300\uB85C \uB418\uC9C0\uB9CC, \uC138\uAC8C \uB098\uAC00\uBA74 \uAD00\uACC4\uAC00 \uC0C1\uD568.",
        "\uC624\uB298\uC740 \uAE30\uC900\uC744 \uC138\uC6CC\uC57C \uD558\uB294 \uB0A0. \uC560\uB9E4\uD558\uAC8C \uB118\uAE30\uBA74 \uB4A4\uC5D0 \uC190\uD574 \uBCF4\uB2C8, \uD55C \uBC88\uC740 \uB610\uBC15\uB610\uBC15 \uB9D0\uD558\uAE30.",
        "\uC624\uB298\uC740 \uC815\uB9AC\uD558\uB294 \uB0A0. \uB300\uCDA9 \uB118\uAE34 \uC77C \uD558\uB098\uB97C \uB05D\uB0B4\uB450\uBA74 \uB2E4\uC74C \uC8FC\uAC00 \uD3B8\uD574\uC9D0."
      ]
    }
  };
  var TODAY_POINTS = {
    in: {
      work: [
        "\uC624\uC804\uC5D0 \uC5F0\uB77D\uD560 \uC0AC\uB78C \uD558\uB098 \uC815\uD574\uB450\uAE30. \uC624\uB298\uC740 \uBA3C\uC800 \uAEBC\uB0B4\uB294 \uCABD\uC774 \uC720\uB9AC\uD568.",
        "\uB3C4\uC640\uC8FC\uACA0\uB2E4\uB294 \uC0AC\uB78C\uC774 \uC788\uC73C\uBA74 \uC0AC\uC591\uD558\uC9C0 \uB9D0\uACE0 \uBC1B\uAE30. \uD63C\uC790 \uD558\uBA74 \uC624\uD788\uB824 \uB2A6\uC5B4\uC9D0."
      ],
      money: [
        "\uB098\uAC00\uB294 \uB3C8\uBCF4\uB2E4 \uB4E4\uC5B4\uC624\uB294 \uB3C8\uC774 \uBA3C\uC800 \uBCF4\uC774\uB294 \uB0A0. \uBBF8\uB904\uB454 \uC815\uC0B0\xB7\uD658\uAE09 \uD655\uC778\uD574 \uBCF4\uAE30.",
        "\uC791\uAC8C\uB77C\uB3C4 \uB4E4\uC5B4\uC624\uB294 \uAE38\uC774 \uC5F4\uB9BC. \uBC1B\uC744 \uB3C8\uC740 \uC624\uB298 \uD55C \uBC88 \uBB3C\uC5B4\uBCF4\uAE30."
      ],
      people: [
        "\uBA3C\uC800 \uC5F0\uB77D\uD55C \uCABD\uC774 \uC774\uB4DD\uC778 \uB0A0. \uB2F5\uC7A5 \uBBF8\uB904\uB454 \uC0AC\uB78C\uC5D0\uAC8C \uD55C\uB9C8\uB514 \uB358\uC838\uBCF4\uAE30.",
        "\uC18C\uAC1C\xB7\uC5F0\uACB0\uC774 \uC798 \uBD99\uB294 \uB0A0. \uB204\uAD70\uAC00\uB97C \uC18C\uAC1C\uD574 \uB2EC\uB77C\uACE0 \uB9D0\uD574\uBCF4\uAE30."
      ]
    },
    out: {
      work: [
        "\uC77C\uC774 \uBAB0\uB9AC\uB294 \uB0A0. \uC624\uC804\uC5D0 \uC81C\uC77C \uBB34\uAC70\uC6B4 \uD558\uB098\uB9CC \uB05D\uB0B4\uACE0 \uB098\uBA38\uC9C0\uB294 \uB0B4\uC77C\uB85C \uB118\uAE30\uAE30.",
        "\uC124\uBA85\uD560 \uC77C\uC774 \uB9CE\uC544\uC9D0. \uB9D0\uB85C \uB2E4 \uD558\uC9C0 \uB9D0\uACE0 \uD55C \uC7A5\uC73C\uB85C \uC815\uB9AC\uD574 \uBCF4\uC5EC\uC8FC\uAE30."
      ],
      money: [
        "\uC4F0\uB294 \uB3C8\uC774 \uB298\uC5B4\uB098\uB294 \uB0A0. \uCE74\uB4DC \uD55C\uB3C4\uBD80\uD130 \uC815\uD574\uB193\uACE0 \uC2DC\uC791\uD558\uAE30.",
        "\uB0A8 \uCC59\uAE30\uB2E4 \uC9C0\uCD9C\uC774 \uC0C8\uAE30 \uC26C\uC6C0. \uC624\uB298\uC740 \uD55C \uBC88\uB9CC \uC0AC\uC8FC\uAE30."
      ],
      people: [
        "\uB2E4 \uD574\uC8FC\uBA74 \uACE0\uB9D9\uB2E4\uB294 \uB9D0\uB9CC \uB0A8\uC74C. \uC548 \uB418\uB294 \uAC74 \uC548 \uB41C\uB2E4\uACE0 \uB9D0\uD558\uAE30.",
        "\uD53C\uACE4\uC774 \uB9D0\uD22C\uB85C \uB098\uAC00\uAE30 \uC26C\uC6C0. \uC57D\uC18D\uC740 \uC9E7\uAC8C \uC7A1\uACE0 \uC77C\uCC0D \uBE60\uC9C0\uAE30."
      ]
    },
    same: {
      work: [
        "\uD3C9\uC18C \uC18D\uB3C4\uB300\uB85C \uD558\uBA74 \uB418\uB294 \uB0A0. \uC0C8\uB85C \uBC8C\uC774\uC9C0 \uB9D0\uACE0 \uD558\uB358 \uC77C \uB9C8\uBB34\uB9AC\uD558\uAE30.",
        "\uB208\uC5D0 \uB744\uB294 \uC131\uACFC\uBCF4\uB2E4 \uC2E4\uC218 \uC5C6\uC774 \uAC00\uB294 \uAC8C \uC774\uB4DD. \uD55C \uBC88 \uB354 \uD655\uC778\uD558\uACE0 \uB118\uAE30\uAE30."
      ],
      money: [
        "\uB4E4\uC5B4\uC628 \uB9CC\uD07C \uB098\uAC00\uB294 \uB0A0. \uACE0\uC815 \uC9C0\uCD9C \uD55C \uC904\uB9CC \uC810\uAC80\uD558\uAE30.",
        "\uD070 \uACB0\uC815\uBCF4\uB2E4 \uC0DD\uD65C\uBE44 \uC815\uB9AC. \uAD6C\uB3C5 \uD558\uB098\uB9CC \uC815\uB9AC\uD574\uB3C4 \uB0A8\uB294 \uAC8C \uC788\uC74C."
      ],
      people: [
        "\uD3B8\uD55C \uC0AC\uB78C\uACFC \uD3B8\uD558\uAC8C. \uC0C8\uB85C \uB9CC\uB098\uB294 \uC790\uB9AC\uBCF4\uB2E4 \uC544\uB294 \uC0AC\uB78C\uC774 \uB2F5\uC784.",
        "\uB9D0 \uC548 \uD574\uB3C4 \uD1B5\uD558\uB294 \uC0AC\uC774\uB77C\uB3C4 \uD55C \uBC88\uC740 \uBB3C\uC5B4\uBCF4\uAE30. \uC624\uD574\uAC00 \uC2F9 \uD2B8\uAE30 \uC26C\uC6B4 \uB0A0."
      ]
    },
    press: {
      work: [
        "\uC77C\uC774 \uBAB0\uB9AC\uACE0 \uC9DC\uC99D\uC774 \uC62C\uB77C\uC624\uB294 \uB0A0. \uD68C\uC758\uC5D0\uC11C \uC989\uC11D \uBC18\uBC15\uC740 \uC0BC\uAC00\uACE0, \uB2F5\uC7A5\uC740 \uD55C \uBC15\uC790 \uB450\uACE0 \uD558\uAE30.",
        "\uC911\uC694\uD55C \uACB0\uC815\xB7\uACC4\uC57D\uC740 \uC624\uB298 \uB9D0\uACE0 \uB0B4\uC77C\uB85C. \uB300\uC2E0 \uAE09\uD55C \uBD88 \uD558\uB098\uB9CC \uB044\uACE0 \uD1F4\uADFC\uD558\uAE30."
      ],
      money: [
        "\uD070 \uC9C0\uCD9C\uC740 \uD558\uB8E8 \uBBF8\uB8E8\uAE30. \uD765\uBD84\uD574\uC11C \uACB0\uC81C\uD558\uB294 \uAC74 \uC624\uB298 \uD53C\uD558\uAE30.",
        "\uC0C8\uB294 \uB3C8\uC774 \uB208\uC5D0 \uB744\uB294 \uB0A0. \uACB0\uC81C \uB0B4\uC5ED \uD55C \uBC88 \uD6D1\uC5B4\uBCF4\uAE30."
      ],
      people: [
        "\uB9D0\uC774 \uC138\uAC8C \uB098\uAC00\uAE30 \uC26C\uC6C0. \uACB0\uB860\uBD80\uD130 \uB9D0\uD558\uC9C0 \uB9D0\uACE0 \uD55C \uBC88 \uBB3C\uC5B4\uBCF4\uACE0 \uB9D0\uD558\uAE30.",
        "\uC608\uBBFC\uD55C \uC598\uAE30\uB294 \uC624\uB298 \uAEBC\uB0B4\uC9C0 \uC54A\uAE30. \uB9CC\uB098\uBA74 \uAC00\uBCBC\uC6B4 \uC598\uAE30\uB9CC."
      ]
    },
    push: {
      work: [
        "\uC624\uB298 \uCC98\uB9AC\uD574\uC57C \uD560 \uC77C\uC740 \uD558\uB098\uB9CC \uACE0\uB974\uAE30. \uC5EC\uB7EC \uAC1C\uB97C \uAC19\uC774 \uBC00\uBA74 \uB2E4 \uBC18\uCBE4\uC5D0\uC11C \uBA48\uCDA4.",
        "\uB0B4\uAC00 \uBC29\uD5A5\uC744 \uC7A1\uC544\uC57C \uD480\uB9AC\uB294 \uB0A0. \uC560\uB9E4\uD558\uAC8C \uB0A8\uC740 \uC77C \uD558\uB098\uB97C \uC9C0\uAE08 \uC815\uB9AC\uD574\uB450\uAE30."
      ],
      money: [
        "\uC870\uAC74\uC740 \uAF2D \uBB38\uC11C\uB85C. \uAD6C\uB450\uB85C \uB118\uAE30\uBA74 \uC624\uB298 \uD55C \uAC74\uC740 \uC0C8\uAE30 \uC26C\uC6C0.",
        "\uBBF8\uB904\uB454 \uC774\uCCB4\xB7\uC815\uC0B0 \uD558\uB098\uB294 \uC624\uB298 \uCC98\uB9AC\uD558\uAE30. \uBBF8\uB8E8\uBA74 \uC78A\uC5B4\uBC84\uB9AC\uAE30 \uC26C\uC6B4 \uB0A0."
      ],
      people: [
        "\uB9D0\uB85C \uC774\uAE30\uB824 \uB4E4\uBA74 \uB0A8\uB294 \uAC8C \uC5C6\uC74C. \uACB0\uB860\uB9CC \uC9E7\uAC8C \uB9D0\uD558\uACE0 \uB118\uAE30\uAE30.",
        "\uBB34\uB9AC\uD55C \uBD80\uD0C1\uC740 \uC624\uB298 \uC815\uC911\uD788 \uAC70\uC808\uD558\uAE30. \uC120\uC744 \uADF8\uC5B4\uC57C \uD3B8\uD55C \uB0A0."
      ]
    }
  };
  var TODAY_AVOID = {
    in: "\uBC1B\uC740 \uD638\uC758 \uAC70\uC808",
    out: "\uB0A8 \uC77C \uB2E4 \uB5A0\uB9E1\uAE30",
    same: "\uB0A8\uACFC \uBE44\uAD50\uD558\uAE30",
    press: "\uD070 \uACB0\uC815\xB7\uC989\uC11D \uBC18\uBC15",
    push: "\uB9D0\uB85C \uC774\uAE30\uAE30"
  };
  var TODAY_BRANCH = {
    \uC721\uD569: "\uC624\uB298\uC740 \uC0AC\uB78C \uC778\uC5F0\uC774 \uC790\uC5F0\uC2A4\uB7FD\uAC8C \uBD99\uB294 \uC790\uB9AC. \uC57D\uC18D\uC774 \uC0DD\uAE30\uBA74 \uC7A1\uC544\uB450\uAE30.",
    \uC0BC\uD569: "\uC624\uB298\uC740 \uC5EC\uB7FF\uC774 \uD55C \uBC29\uD5A5\uC73C\uB85C \uBAA8\uC774\uB294 \uC790\uB9AC. \uAC19\uC774 \uD558\uB294 \uC77C\uC774 \uC798 \uD480\uB9BC.",
    \uD569: "\uC624\uB298\uC740 \uAD00\uACC4\uAC00 \uBB36\uC774\uB294 \uC790\uB9AC. \uBA3C\uC800 \uB9D0 \uAC78\uBA74 \uB300\uD654\uAC00 \uC774\uC5B4\uC9D0.",
    \uCDA9: "\uC624\uB298\uC740 \uB0B4 \uC790\uB9AC\uAC00 \uD754\uB4E4\uB9AC\uB294 \uC790\uB9AC. \uAC11\uC791\uC2A4\uB7EC\uC6B4 \uBCC0\uACBD\uC774 \uC0DD\uACA8\uB3C4 \uD55C \uBC88 \uB450\uACE0 \uBCF4\uAE30.",
    \uD615: "\uC624\uB298\uC740 \uC608\uBBFC\uD574\uC9C0\uB294 \uC790\uB9AC. \uC0AC\uC18C\uD55C \uB9D0\uC5D0 \uD06C\uAC8C \uBC18\uC751\uD558\uC9C0 \uC54A\uAE30.",
    \uD30C: "\uC624\uB298\uC740 \uC57D\uC18D\uC774 \uC5B4\uAE0B\uB098\uAE30 \uC26C\uC6B4 \uC790\uB9AC. \uC2DC\uAC04\xB7\uC7A5\uC18C\uB294 \uD55C \uBC88 \uB354 \uD655\uC778\uD558\uAE30.",
    \uD574: "\uC624\uB298\uC740 \uC18D\uC73C\uB85C \uC0C1\uD558\uAE30 \uC26C\uC6B4 \uC790\uB9AC. \uB9D0 \uC548 \uD55C \uC11C\uC6B4\uD568\uC740 \uADF8\uB0A0 \uD480\uAE30.",
    \uBB34\uAD00: "\uC624\uB298\uC740 \uB0B4 \uC790\uB9AC\uC640 \uBD80\uB52A\uD788\uC9C0 \uC54A\uB294 \uC790\uB9AC. \uD558\uB358 \uB300\uB85C \uAC00\uBA74 \uB428."
  };

  // src/core/todayFortune.js
  var DAY_NAMES = ["\uC77C", "\uC6D4", "\uD654", "\uC218", "\uBAA9", "\uAE08", "\uD1A0"];
  var KEY_BASE = { in: 86, out: 80, same: 74, press: 50, push: 57 };
  var BRANCH_ADJ = { \uC721\uD569: 6, \uC0BC\uD569: 5, \uD569: 4, \uBB34\uAD00: 0, \uD574: -2, \uD30C: -3, \uD615: -5, \uCDA9: -8 };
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
      "\uD558\uACE0 \uC2F6\uC740 \uAC8C \uC0DD\uAE30\uBA74 \uACC4\uD68D\uC11C\uBCF4\uB2E4 \uBAB8\uC774 \uBA3C\uC800 \uB098\uAC10. \uBB38\uC81C\uB294 \uC2DC\uC791\uD55C \uAC78 \uC124\uBA85\uD558\uB294 \uB370 \uB354 \uC624\uB798 \uAC78\uB9B0\uB2E4\uB294 \uAC70\uC784.",
      "\uC0C8 \uD310 \uBC8C\uC774\uB294 \uAC74 \uBE60\uB978\uB370, \uBC8C\uB824\uB193\uC740 \uD310 \uC815\uB9AC\uB294 \uB298 \uB4B7\uC804\uC784. \uADF8\uB798\uC11C \uACB0\uAD6D \uC8FC\uBCC0\uC774 \uB098\uB97C \uC815\uB9AC\uD574\uC90C."
    ],
    \uC744: [
      "\uC2EB\uC740 \uC18C\uB9AC\uB97C \uBABB \uD574\uC11C \uB2E4 \uB9DE\uCDB0\uC8FC\uB2E4\uAC00, \uC9D1\uC5D0 \uC640\uC11C \uD63C\uC790 \uB4A4\uC9D1\uD798. \uC0C1\uB300\uB294 \uADF8\uAC78 \uC804\uD600 \uBAA8\uB984.",
      "\uC5B4\uB514\uC11C\uB4E0 \uC798 \uAD74\uB7EC\uAC00\uB294\uB370, \uC815\uC791 \uB0B4\uAC00 \uBB58 \uC6D0\uD558\uB294\uC9C0\uB294 \uBB3C\uC5B4\uBCF4\uBA74 \uB300\uB2F5\uC774 \uC548 \uB098\uC634."
    ],
    \uBCD1: [
      "\uCC98\uC74C\uC5D4 \uD150\uC158\uC73C\uB85C \uB2E4 \uB6AB\uB294\uB370, \uADF8 \uD150\uC158\uC774 3\uC77C\uC744 \uBABB \uAC10. \uC2DC\uC791\uC740 \uC138\uACE0 \uC720\uC9C0\uB294 \uC57D\uD568.",
      "\uAE30\uBD84\uC774 \uC5BC\uAD74\uC5D0 \uADF8\uB300\uB85C \uC368 \uC788\uC5B4\uC11C \uC228\uAE30\uB824 \uD574\uB3C4 \uB2E4 \uB4E4\uD0B4. \uC190\uD574 \uBCF4\uB294 \uC790\uB9AC\uC5D0\uC11C\uB3C4 \uD2F0\uAC00 \uB0A8."
    ],
    \uC815: [
      "\uAC89\uC73C\uB860 \uC870\uC6A9\uD55C\uB370 \uD55C\uBC88 \uC815 \uB4E4\uC774\uBA74 \uC815\uB9AC\uD558\uB294 \uB370 \uC81C\uC77C \uC624\uB798 \uAC78\uB9BC. \uB05D\uB09C \uAD00\uACC4\uB3C4 \uC624\uB798 \uB04C\uACE0 \uAC10.",
      "\uC11C\uC6B4\uD55C \uAC78 \uADF8 \uC790\uB9AC\uC5D0\uC11C \uB9D0 \uC548 \uD558\uACE0, \uB098\uC911\uC5D0 \uD63C\uC790 \uB2E4 \uC815\uB9AC\uD574\uB193\uACE0 \uC870\uC6A9\uD788 \uACB0\uB860\uC744 \uB0C4."
    ],
    \uBB34: [
      "\uB2E4\uB4E4 \uB098\uD55C\uD14C \uAE30\uB300\uB294\uB370, \uC815\uC791 \uB098\uB294 \uD798\uB4E4\uB2E4\uB294 \uB9D0\uC744 \uC548 \uD568. \uAD1C\uCC2E\uB2E4\uB294 \uB9D0\uC744 \uC81C\uC77C \uB9CE\uC774 \uD558\uB294 \uC0AC\uB78C\uC774 \uC81C\uC77C \uC548 \uAD1C\uCC2E\uC744 \uB54C\uAC00 \uC788\uC74C.",
      "\uC911\uC2EC\uC744 \uC7A1\uC544\uC8FC\uB294 \uAC74 \uC798\uD558\uB294\uB370, \uB0B4\uAC00 \uAE30\uB308 \uACF3\uC740 \uC548 \uB9CC\uB4E4\uC5B4\uB193\uC74C. \uADF8\uB798\uC11C \uAC00\uB054 \uAC11\uC790\uAE30 \uBB34\uB108\uC9D0."
    ],
    \uAE30: [
      "\uC0C1\uB300\uAC00 \uB9D0\uD558\uAE30 \uC804\uC5D0 \uD544\uC694\uD55C \uAC78 \uC774\uBBF8 \uCC59\uACA8\uB1A8\uC74C. \uBB38\uC81C\uB294 \uADF8\uAC8C \uB2F9\uC5F0\uD574\uC9C0\uB294 \uC21C\uAC04 \uC11C\uC6B4\uD574\uC9C4\uB2E4\uB294 \uAC70\uC784.",
      "\uCC59\uACA8\uC8FC\uACE0 \uB098\uC11C \uC54C\uC544\uC8FC\uAE38 \uAE30\uB2E4\uB9BC. \uC548 \uC54C\uC544\uC8FC\uBA74 \uB9D0 \uC548 \uD558\uACE0 \uD63C\uC790 \uC0AD\uD798."
    ],
    \uACBD: [
      "\uD560 \uB9D0\uC740 \uB2E4 \uD558\uACE0 \uC120\uC740 \uD655\uC2E4\uD788 \uAE0B\uB294\uB370, \uADF8\uB798\uC11C \uAD00\uACC4\uAC00 \uAE54\uB054\uD55C \uB300\uC2E0 \uC815\uC774 \uC595\uC544 \uBCF4\uC784.",
      "\uD55C \uBC88 \uC2E4\uB9DD\uD558\uBA74 \uB9D0 \uC548 \uD558\uACE0 \uC870\uC6A9\uD788 \uAC70\uB9AC\uB97C \uB460. \uADF8\uAC8C \uC81C\uC77C \uBB34\uC12D\uB2E4\uB294 \uAC78 \uBCF8\uC778\uB3C4 \uC54E."
    ],
    \uC2E0: [
      "\uAC10\uC815\uBCF4\uB2E4 \uC815\uB9AC\uAC00 \uBA3C\uC800 \uB098\uC640\uC11C, \uC704\uB85C\uD574\uB2EC\uB77C\uB294 \uB9D0\uC5D0 \uD574\uACB0\uCC45\uBD80\uD130 \uAEBC\uB0C4. \uC0C1\uB300\uB294 \uADF8\uAC8C \uCC28\uAC11\uAC8C \uB4E4\uB9B0\uB2E4\uACE0 \uD568.",
      "\uB9C8\uC74C\uC740 \uC788\uB294\uB370 \uB9D0\uB85C \uC548 \uAEBC\uB0B4\uC11C, \uC0C1\uB300\uB294 \uB0B4\uAC00 \uAD00\uC2EC \uC5C6\uB294 \uC904 \uC54E. \uC815\uB9AC\uB418\uBA74 \uADF8\uC81C\uC11C\uC57C \uB9D0\uD568."
    ],
    \uC784: [
      "\uD070 \uAC74 \uB2E4 \uAE30\uC5B5\uD558\uB294\uB370 \uC0AC\uC18C\uD55C \uAC78 \uB193\uCCD0\uC11C \uC11C\uC6B4\uD568\uC744 \uC0BC. \uC911\uC694\uD55C \uAC74 \uC548 \uC78A\uB294\uB370 \uC57D\uC18D \uC2DC\uAC04 10\uBD84\uC740 \uC78A\uC74C.",
      "\uBA40\uB9AC \uBCF4\uB294 \uB208\uC740 \uC88B\uC740\uB370, \uAC00\uAE4C\uC774 \uC788\uB294 \uC0AC\uB78C \uAE30\uBD84\uC740 \uC790\uC8FC \uB193\uCE68. \uADF8\uB798\uC11C \uB2E4\uC815\uD55C\uB370 \uC11C\uC6B4\uD558\uAC8C \uD568."
    ],
    \uACC4: [
      "\uD2F0\uB294 \uC548 \uB0B4\uB294\uB370 \uB2E4 \uBCF4\uACE0 \uC788\uC74C. \uADF8\uB798\uC11C \uB9C8\uC74C\uC774 \uCEE4\uC9C4 \uB2E4\uC74C\uC5D0\uC57C \uB9D0\uD574\uC11C \uD0C0\uC774\uBC0D\uC744 \uB193\uCE68.",
      "\uD655\uC2E0\uC774 \uC5C6\uC73C\uBA74 \uB9D0\uC744 \uC548 \uD574\uC11C, \uC0C1\uB300\uB294 \uB0B4\uAC00 \uAD00\uC2EC \uC5C6\uB294 \uC904 \uC54E. \uC18D\uC73C\uB85C\uB294 \uC81C\uC77C \uC624\uB798 \uC0DD\uAC01 \uC911\uC784."
    ]
  };
  var SELF_INNATE = {
    \uAC11: "\uC5D0\uB108\uC9C0\uAC00 \uC55E\uC73C\uB85C \uBED7\uB294 \uCABD. \uBA48\uCD94\uAE30\uBCF4\uB2E4 \uC77C\uB2E8 \uB098\uC544\uAC00\uACE0, \uADF8 \uACFC\uC815\uC5D0\uC11C \uC0AC\uB78C\uC744 \uB04C\uACE0 \uAC10. \uB300\uC2E0 \uB4A4\uCC98\uC9C4 \uC0AC\uB78C\uC758 \uC18D\uB3C4\uB294 \uC798 \uBABB \uBD04.",
    \uC744: "\uC5D0\uB108\uC9C0\uAC00 \uC606\uC73C\uB85C \uAC10\uAE30\uB294 \uCABD. \uC0C1\uD669\uC5D0 \uB9DE\uCDB0 \uBC29\uD5A5\uC744 \uD2B8\uB294 \uB370 \uAC15\uD558\uACE0, \uB300\uC2E0 \uB0B4 \uCD95\uC744 \uC138\uC6B0\uB294 \uAC8C \uB2A6\uC74C.",
    \uBCD1: "\uC5D0\uB108\uC9C0\uAC00 \uD55C \uBC88\uC5D0 \uC19F\uB294 \uCABD. \uC2DC\uC791\uD560 \uB54C \uC628\uB3C4\uAC00 \uC81C\uC77C \uB192\uACE0, \uADF8 \uC628\uB3C4\uB97C \uC720\uC9C0\uD558\uB294 \uAC8C \uD3C9\uC0DD \uACFC\uC81C\uC784.",
    \uC815: "\uC5D0\uB108\uC9C0\uAC00 \uC548\uCABD\uC5D0\uC11C \uC624\uB798 \uD0C0\uB294 \uCABD. \uAC89\uC740 \uC794\uC794\uD55C\uB370 \uC18D\uC758 \uBD88\uC740 \uC798 \uC548 \uAEBC\uC9D0.",
    \uBB34: "\uC5D0\uB108\uC9C0\uAC00 \uAC00\uC6B4\uB370\uC11C \uBC84\uD2F0\uB294 \uCABD. \uC0AC\uB78C\uB4E4\uC774 \uAE30\uB300\uB3C4 \uC798 \uC548 \uD754\uB4E4\uB9AC\uACE0, \uB300\uC2E0 \uB0B4\uB824\uB193\uC9C8 \uBABB\uD568.",
    \uAE30: "\uC5D0\uB108\uC9C0\uAC00 \uC8FC\uBCC0\uC744 \uAC10\uC2F8\uB294 \uCABD. \uD544\uC694\uD55C \uAC78 \uBA3C\uC800 \uC54C\uC544\uCC44\uACE0, \uB300\uC2E0 \uB0B4 \uBAAB\uC740 \uB4A4\uB85C \uBC00\uB9BC.",
    \uACBD: "\uC5D0\uB108\uC9C0\uAC00 \uCE7C\uAC19\uC774 \uC815\uB9AC\uB418\uB294 \uCABD. \uAE30\uC900\uC774 \uBD84\uBA85\uD558\uACE0, \uB300\uC2E0 \uC560\uB9E4\uD55C \uAC78 \uBABB \uACAC\uB524.",
    \uC2E0: "\uC5D0\uB108\uC9C0\uAC00 \uC548\uC73C\uB85C \uC815\uB3C8\uB418\uB294 \uCABD. \uAC10\uC815\uBCF4\uB2E4 \uC815\uB9AC\uAC00 \uBA3C\uC800 \uB418\uACE0, \uB300\uC2E0 \uC815\uB9AC\uB418\uAE30 \uC804\uC5D4 \uB9D0\uC774 \uC548 \uB098\uC634.",
    \uC784: "\uC5D0\uB108\uC9C0\uAC00 \uB113\uAC8C \uD37C\uC9C0\uB294 \uCABD. \uD070 \uD750\uB984\uC740 \uC798 \uBCF4\uB294\uB370, \uC791\uC740 \uC2E0\uD638\uB97C \uB193\uCE68.",
    \uACC4: "\uC5D0\uB108\uC9C0\uAC00 \uC544\uB798\uB85C \uC2A4\uBA70\uB4DC\uB294 \uCABD. \uC870\uC6A9\uD788 \uC624\uB798 \uBCF4\uACE0, \uB300\uC2E0 \uAEBC\uB0B4\uB294 \uD0C0\uC774\uBC0D\uC774 \uB2A6\uC74C."
  };
  var MBTI_AXIS_LINE = {
    EI: {
      out_I: { kind: "gap", text: "\uBA3C\uC800 \uB2E4\uAC00\uAC00\uB294 \uAC74 \uBC16\uC5D0\uC11C \uD558\uB294\uB370, \uC18D\uC598\uAE30\uB294 I\uB77C\uC11C \uC548 \uAEBC\uB0C4. \uC0AC\uB78C\uB4E4\uC740 \uB098\uB97C \uD3B8\uD55C \uC0AC\uB78C\uC73C\uB85C \uAE30\uC5B5\uD558\uACE0, \uB098\uB294 \uD63C\uC790 \uC815\uB9AC\uD568." },
      out_E: { kind: "synergy", text: "\uB098\uAC00\uB294 \uD798\uACFC \uB04C\uC5B4\uC62C\uB9AC\uB294 \uD798\uC774 \uAC19\uC740 \uBC29\uD5A5. \uB9D0 \uAC78\uACE0 \uB098\uBA74 \uC5D0\uB108\uC9C0\uB3C4 \uAE08\uBC29 \uCC38." },
      in_E: { kind: "gap", text: "E\uB77C\uC11C \uC0AC\uB78C\uB4E4 \uC0AC\uC774\uC5D0\uC120 \uC798 \uC6C0\uC9C1\uC774\uB294\uB370, \uCDA9\uC804\uC740 \uD63C\uC790 \uD574\uC57C \uB428. \uC57D\uC18D \uB2E4\uC74C \uB0A0\uC774 \uC720\uB3C5 \uBE44\uB294 \uC774\uC720\uC784." },
      in_I: { kind: "synergy", text: "\uC870\uC6A9\uD788 \uC624\uB798 \uBCF4\uB294 \uCABD. \uB9D0\uC218\uB294 \uC801\uC740\uB370 \uD55C \uBC88 \uC815\uD55C \uC0AC\uB78C\uC740 \uC624\uB798 \uAC10." }
    },
    TF: {
      warm_T: { kind: "gap", text: "\uC18D\uC740 \uC0C1\uB300 \uAE30\uBD84\uBD80\uD130 \uBCF4\uB294\uB370 \uB9D0\uC740 T\uB85C \uB098\uC640\uC11C \uACB0\uB860\uBD80\uD130 \uB358\uC9D0. \uADF8\uB798\uC11C \uB2E4\uC815\uD55C\uB370 \uD241\uBA85\uC2A4\uB7FD\uB2E4\uB294 \uB9D0\uC744 \uAC19\uC774 \uB4E4\uC74C." },
      warm_F: { kind: "synergy", text: "\uB9C8\uC74C\uC774\uB791 \uB9D0\uD22C\uAC00 \uAC19\uC740 \uBC29\uD5A5. \uC704\uB85C\uD560 \uB54C \uB9D0\uC774 \uC790\uC5F0\uC2A4\uB7FD\uAC8C \uB098\uC634." },
      cool_F: { kind: "gap", text: "\uAC89\uC740 \uCFE8\uD55C\uB370 F\uB77C\uC11C \uC11C\uC6B4\uD568\uC744 \uC548\uC5D0\uC11C \uC624\uB798 \uC0AD\uC784. \uC0AC\uB78C\uB4E4\uC740 \uB0B4\uAC00 \uC548 \uC0C1\uCC98\uBC1B\uB294 \uC904 \uC54E." },
      cool_T: { kind: "synergy", text: "\uAC10\uC815\uC774\uB791 \uD310\uB2E8\uC774 \uB530\uB85C \uC548 \uB180\uC544\uC11C, \uC2F8\uC6CC\uB3C4 \uBE68\uB9AC \uC815\uB9AC\uB428." }
    },
    JP: {
      fast_J: { kind: "gap", text: "\uBE60\uB974\uAC8C \uC815\uD558\uACE0 \uBE60\uB974\uAC8C \uAD74\uB7EC\uAC10. \uB300\uC2E0 \uC0C1\uB300\uAC00 \uB2A6\uC73C\uBA74 \uD63C\uC790 \uB2E4 \uD574\uB193\uACE0 \uC11C\uC6B4\uD574\uD568." },
      fast_P: { kind: "gap", text: "\uB9C8\uC74C\uC740 \uAE09\uD55C\uB370 \uACC4\uD68D\uC740 \uADF8\uB54C\uADF8\uB54C. \uBC8C\uC5EC\uB193\uACE0 \uB9C8\uBB34\uB9AC\uB294 \uB9C8\uAC10\uC5D0 \uBAB0\uC544\uC11C \uD568." },
      slow_J: { kind: "synergy", text: "\uB290\uB9AC\uAC8C \uC815\uD558\uB294\uB370 \uD55C \uBC88 \uC815\uD558\uBA74 \uC548 \uD754\uB4E4\uB9BC. \uB300\uC2E0 \uC815\uD558\uAE30\uAE4C\uC9C0\uAC00 \uC624\uB798 \uAC78\uB9BC." },
      slow_P: { kind: "synergy", text: "\uC18D\uB3C4\uB3C4 \uC5EC\uC720\uB86D\uACE0 \uACC4\uD68D\uB3C4 \uC720\uC5F0\uD568. \uB300\uC2E0 \uC544\uBB34\uB3C4 \uC548 \uC815\uD558\uBA74 \uB05D\uAE4C\uC9C0 \uC548 \uC815\uD568." }
    }
  };
  var SELF_EASY = {
    \uBAA9: [
      "\uB0B4\uAC00 \uB9D0 \uAEBC\uB0B4\uAE30 \uC804\uC5D0 \uBC29\uD5A5\uC744 \uAC19\uC774 \uBD10\uC8FC\uB294 \uC0AC\uB78C. \uAC19\uC774 \uC788\uC73C\uBA74 \uC55E\uC73C\uB85C \uAC00\uB294 \uAC8C \uD3B8\uD574\uC9D0.",
      '\uC0C8\uB85C \uBB58 \uC2DC\uC791\uD55C\uB2E4\uACE0 \uD588\uC744 \uB54C "\uADF8\uAC70 \uC7AC\uBC0C\uACA0\uB2E4"\uB97C \uBA3C\uC800 \uB9D0\uD574\uC8FC\uB294 \uCABD. \uADF8 \uD55C\uB9C8\uB514\uC5D0 \uD798\uC774 \uBD99\uC74C.'
    ],
    \uD654: [
      "\uB0B4 \uD150\uC158\uC744 \uC774\uC0C1\uD558\uAC8C \uC548 \uBCF4\uACE0 \uAC19\uC774 \uC62C\uB824\uC8FC\uB294 \uC0AC\uB78C. \uB0B4\uAC00 \uC2E0\uB0AC\uC744 \uB54C \uC2DD\uC9C0 \uC54A\uAC8C \uBC1B\uC544\uC8FC\uBA74 \uADF8\uAC8C \uC81C\uC77C \uD3B8\uD568.",
      "\uAE30\uBD84 \uC88B\uC73C\uBA74 \uAC19\uC774 \uC88B\uC544\uD574\uC8FC\uACE0, \uAC00\uB77C\uC549\uC73C\uBA74 \uC870\uC6A9\uD788 \uC606\uC5D0 \uC788\uC5B4\uC8FC\uB294 \uCABD. \uB9D0\uC218\uAC00 \uBB38\uC81C\uAC00 \uC544\uB2D8."
    ],
    \uD1A0: [
      "\uB0B4\uAC00 \uC911\uC2EC \uC7A1\uC744 \uB54C \uAE30\uB300\uB3C4, \uB0B4\uAC00 \uD754\uB4E4\uB9B4 \uB54C \uAC19\uC774 \uD754\uB4E4\uB9AC\uC9C0 \uC54A\uB294 \uC0AC\uB78C. \uADF8\uAC8C \uD3B8\uD568.",
      "\uB9D0\uC218\uB294 \uC801\uC5B4\uB3C4 \uC57D\uC18D\uC744 \uC9C0\uD0A4\uB294 \uCABD. \uADF8\uAC8C \uC2E0\uB8B0\uC758 \uC804\uBD80\uC784."
    ],
    \uAE08: [
      "\uC120\uC744 \uC9C0\uD0A4\uB294 \uC0AC\uB78C. \uC2EB\uC740 \uAC74 \uC2EB\uB2E4\uACE0 \uB9D0\uD574\uB3C4 \uAD00\uACC4\uAC00 \uC548 \uD750\uB824\uC9C0\uB294 \uCABD\uC774 \uD3B8\uD568.",
      "\uB9D0\uC774 \uC815\uD655\uD558\uACE0 \uC57D\uC18D\uC774 \uAE54\uB054\uD55C \uC0AC\uB78C. \uC606\uC5D0 \uC788\uC73C\uBA74 \uB0B4\uAC00 \uB35C \uD53C\uACE4\uD568."
    ],
    \uC218: [
      "\uB9D0\uC774 \uAE4A\uC740 \uC0AC\uB78C. \uC0AC\uC18C\uD55C \uC598\uAE30 \uB9D0\uACE0 \uD070 \uC598\uAE30\uB97C \uC624\uB798 \uD560 \uC218 \uC788\uB294 \uCABD\uC774 \uD3B8\uD568.",
      "\uB0B4\uAC00 \uB2E4 \uB9D0 \uC548 \uD574\uB3C4 \uACB0\uC744 \uC54C\uC544\uC8FC\uB294 \uC0AC\uB78C. \uC124\uBA85\uC744 \uC904\uC5EC\uB3C4 \uB418\uB294 \uAC8C \uC81C\uC77C \uD3B8\uD568."
    ]
  };
  var SELF_TIRING = {
    \uAC11: [
      "\uACB0\uC815\uC744 \uACC4\uC18D \uBBF8\uB8E8\uB294 \uC0AC\uB78C. \uB0B4\uAC00 \uB2E4 \uC815\uD558\uACE0 \uB04C\uACE0 \uAC00\uB2E4 \uBCF4\uBA74 \uC5B4\uB290 \uC21C\uAC04 \uD63C\uC790 \uD558\uACE0 \uC788\uC74C.",
      "\uB9D0\uC740 \uADF8\uB7F4\uB4EF\uD55C\uB370 \uC2DC\uC791\uC744 \uC548 \uD558\uB294 \uCABD. \uAE30\uB2E4\uB9AC\uB294 \uC2DC\uAC04\uC774 \uC81C\uC77C \uC544\uAE4C\uC6C0."
    ],
    \uC744: [
      "\uB0B4\uAC00 \uACC4\uC18D \uB208\uCE58\uB97C \uBD10\uC57C \uD558\uB294 \uC0AC\uB78C. \uD3B8\uD558\uB824\uACE0 \uB9CC\uB0AC\uB294\uB370 \uB354 \uD53C\uACE4\uD574\uC9D0.",
      "\uAE30\uBD84\uC774 \uC654\uB2E4 \uAC14\uB2E4 \uD558\uB294 \uC0AC\uB78C. \uC624\uB298 \uB0B4\uAC00 \uBB58 \uC798\uBABB\uD588\uB098 \uACC4\uC18D \uC0DD\uAC01\uD558\uAC8C \uB428."
    ],
    \uBCD1: [
      "\uBC18\uC751\uC774 \uC5C6\uB294 \uC0AC\uB78C. \uB0B4\uAC00 \uC544\uBB34\uB9AC \uB358\uC838\uB3C4 \uC548 \uBC1B\uC544\uC8FC\uBA74 3\uC77C\uC744 \uBABB \uAC10.",
      "\uBD84\uC704\uAE30 \uC548 \uB9DE\uCD94\uACE0 \uD63C\uC790 \uAC00\uB77C\uC549\uC544 \uC788\uB294 \uC0AC\uB78C \uC606\uC5D0\uC11C \uC5D0\uB108\uC9C0\uB97C \uB2E4 \uC500."
    ],
    \uC815: [
      "\uC11C\uC6B4\uD55C \uAC78 \uACC4\uC18D \uB9D0 \uC548 \uD558\uACE0 \uC313\uC544\uB450\uB294 \uC0AC\uB78C. \uB098\uB3C4 \uADF8\uB7F0\uB370, \uC0C1\uB300\uAC00 \uADF8\uB7EC\uBA74 \uB354 \uD798\uB4E6.",
      "\uD45C\uD604\uC744 \uC544\uC608 \uC548 \uD558\uB294 \uC0AC\uB78C. \uB9C8\uC74C\uC744 \uC54C \uC218 \uC5C6\uC73C\uBA74 \uC624\uB798 \uBABB \uAC10."
    ],
    \uBB34: [
      "\uACC4\uC18D \uAE30\uB300\uAE30\uB9CC \uD558\uACE0 \uC790\uAE30 \uBAAB\uC740 \uC548 \uD558\uB294 \uC0AC\uB78C. \uD55C\uB450 \uBC88\uC740 \uBC1B\uC544\uC8FC\uB294\uB370 \uC138 \uBC88\uC9F8\uBD80\uD130 \uBB34\uAC70\uC6CC\uC9D0.",
      "\uBD88\uB9CC\uB9CC \uB9D0\uD558\uACE0 \uBC14\uAFB8\uC9C8 \uC54A\uB294 \uCABD. \uBC84\uD2F0\uB294 \uB0B4 \uCABD\uB9CC \uC18C\uBAA8\uB428."
    ],
    \uAE30: [
      "\uCC59\uACA8\uC8FC\uB294 \uAC78 \uB2F9\uC5F0\uD558\uAC8C \uC5EC\uAE30\uB294 \uC0AC\uB78C. \uC54C\uC544\uC8FC\uC9C0 \uC54A\uC73C\uBA74 \uADF8\uB54C\uBD80\uD130 \uB9C8\uC74C\uC774 \uB2EB\uD798.",
      "\uB0B4\uAC00 \uD55C \uAC78 \uBABB \uBCF8 \uCC99\uD558\uB294 \uC0AC\uB78C. \uADF8 \uD55C\uB9C8\uB514\uAC00 \uC5C6\uC73C\uBA74 \uB2E4\uC74C\uBD80\uD134 \uC548 \uCC59\uAE40."
    ],
    \uACBD: [
      "\uB9D0\uC744 \uD750\uB9AC\uB294 \uC0AC\uB78C. \uC560\uB9E4\uD55C \uB2F5\uC744 \uACC4\uC18D \uB4E4\uC73C\uBA74 \uADF8 \uC0AC\uB78C \uC804\uCCB4\uB97C \uBABB \uBBFF\uAC8C \uB428.",
      "\uC57D\uC18D\uC744 \uAC00\uBCCD\uAC8C \uBC14\uAFB8\uB294 \uCABD. \uD55C \uBC88 \uBC14\uAFB8\uBA74 \uB2E4\uC74C \uC57D\uC18D\uC740 \uC548 \uC7A1\uC74C."
    ],
    \uC2E0: [
      "\uAC10\uC815\uC73C\uB85C\uB9CC \uBC00\uC5B4\uBD99\uC774\uB294 \uC0AC\uB78C. \uC815\uB9AC\uB3C4 \uC548 \uB418\uACE0 \uACB0\uB860\uB3C4 \uC548 \uB098\uBA74 \uD53C\uACE4\uD574\uC9D0.",
      "\uAC19\uC740 \uC598\uAE30\uB97C \uACC4\uC18D \uBC18\uBCF5\uD558\uB294 \uCABD. \uC774\uBBF8 \uC815\uB9AC\uB294 \uD588\uB294\uB370 \uB610 \uAEBC\uB0B4\uBA74 \uC9C0\uCE68."
    ],
    \uC784: [
      "\uC0AC\uC18C\uD55C \uAC78\uB85C \uACC4\uC18D \uAC78\uACE0 \uB118\uC5B4\uAC00\uB294 \uC0AC\uB78C. \uD070 \uAC83\uB9CC \uBCF4\uBA74 \uB418\uB294\uB370 \uC790\uAFB8 \uBC1C\uBAA9\uC744 \uC7A1\uC74C.",
      "\uB9D0\uC774 \uC881\uC740 \uC0AC\uB78C. \uD070 \uADF8\uB9BC \uC598\uAE30\uB97C \uD574\uB3C4 \uACC4\uC18D \uB514\uD14C\uC77C\uB85C \uB04C\uACE0 \uAC00\uBA74 \uC228\uC774 \uB9C9\uD798."
    ],
    \uACC4: [
      "\uC18D\uC744 \uACC4\uC18D \uAC10\uCD94\uB294 \uC0AC\uB78C. \uB098\uB3C4 \uAC10\uCD94\uB294\uB370, \uC0C1\uB300\uAC00 \uADF8\uB7EC\uBA74 \uB354 \uBABB \uC77D\uC5B4\uC11C \uC9C0\uCE68.",
      "\uAE09\uD558\uAC8C \uACB0\uB860\uC744 \uC694\uAD6C\uD558\uB294 \uCABD. \uB9C8\uC74C\uC774 \uC815\uB9AC\uB418\uAE30 \uC804\uC5D0 \uB2F5\uC744 \uB0B4\uB77C\uACE0 \uD558\uBA74 \uB3C4\uB9DD\uAC00\uACE0 \uC2F6\uC74C."
    ]
  };
  var SELF_FIGHT = {
    \uAC11: [
      "\uC2F8\uC6B0\uBA74 \uC77C\uB2E8 \uB9D0\uB85C \uBC00\uC5B4\uBD99\uC784. \uC774\uAE30\uB824\uB294 \uAC8C \uC544\uB2C8\uB77C \uBE68\uB9AC \uC815\uB9AC\uD558\uACE0 \uC2F6\uC5B4\uC11C\uC778\uB370, \uC0C1\uB300\uB294 \uACF5\uACA9\uC73C\uB85C \uBC1B\uC74C.",
      "\uD654\uAC00 \uB098\uBA74 \uC790\uB9AC\uB97C \uD53C\uD558\uC9C0 \uC54A\uACE0 \uADF8 \uC790\uB9AC\uC5D0\uC11C \uB05D\uB0B4\uB824 \uD568. \uADF8\uB798\uC11C \uB9D0\uC774 \uC138\uAC8C \uB098\uAC10."
    ],
    \uC744: [
      "\uC2F8\uC6B0\uBA74 \uADF8 \uC790\uB9AC\uC5D0\uC11C \uB9D0\uC744 \uBABB \uD558\uACE0, \uC9D1\uC5D0 \uC640\uC11C \uD63C\uC790 \uB2E4 \uC815\uB9AC\uD574\uB193\uC74C. \uB2E4\uC74C \uB0A0 \uAC11\uC790\uAE30 \uCC28\uAC00\uC6CC\uC9D0.",
      "\uC77C\uB2E8 \uB9DE\uCDB0\uC8FC\uACE0 \uB118\uC5B4\uAC10. \uADF8\uB7F0\uB370 \uADF8\uAC8C \uC138 \uBC88 \uC313\uC774\uBA74 \uD55C \uBC88\uC5D0 \uD130\uC9D0."
    ],
    \uBCD1: [
      "\uC2F8\uC6B0\uBA74 \uC628\uB3C4\uAC00 \uD655 \uC62C\uB77C\uAC10. \uB2E4 \uC3DF\uC544\uB0B4\uACE0 \uB098\uBA74 \uAE08\uBC29 \uAD1C\uCC2E\uC544\uC9C0\uB294\uB370, \uC0C1\uB300\uB294 \uADF8 \uB9D0\uC744 \uC544\uC9C1 \uAE30\uC5B5\uD568.",
      "\uD654\uB09C \uADF8 \uC21C\uAC04\uC5D0 \uB2E4 \uB9D0\uD568. \uB098\uC911\uC5D0 \uD6C4\uD68C\uD558\uB294 \uB9D0\uB3C4 \uADF8 \uC21C\uAC04\uC5D0 \uB098\uC634."
    ],
    \uC815: [
      "\uC2F8\uC6CC\uB3C4 \uB9D0\uB85C \uC798 \uC548 \uAEBC\uB0C4. \uC548\uC5D0 \uC624\uB798 \uB450\uACE0, \uC5B4\uB290 \uB0A0 \uC870\uC6A9\uD788 \uAD00\uACC4\uB97C \uC815\uB9AC\uD568.",
      "\uADF8 \uC790\uB9AC\uC5D0\uC120 \uBCC4\uB9D0 \uC548 \uD558\uACE0, \uD63C\uC790 \uBC24\uC0C8 \uC0DD\uAC01\uD558\uB2E4\uAC00 \uB2E4\uC74C \uB0A0 \uACB0\uB860\uC744 \uD1B5\uBCF4\uD568."
    ],
    \uBB34: [
      "\uC2F8\uC6CC\uB3C4 \uB05D\uAE4C\uC9C0 \uC548 \uD754\uB4E4\uB9BC. \uADF8\uB798\uC11C \uC0C1\uB300\uB294 \uB0B4\uAC00 \uD654\uB09C \uAC74\uC9C0 \uC544\uB2CC\uC9C0 \uBAA8\uB984.",
      '\uD654\uAC00 \uB098\uB3C4 \uCC38\uC74C. \uCC38\uB2E4\uAC00 \uC5B4\uB290 \uC21C\uAC04 "\uB410\uC5B4" \uD558\uACE0 \uC190\uC744 \uB193\uC74C.'
    ],
    \uAE30: [
      "\uC2F8\uC6B0\uBA74 \uB0B4\uAC00 \uBB58 \uD574\uC92C\uB294\uC9C0\uBD80\uD130 \uC0DD\uAC01\uB0A8. \uADF8\uAC8C \uB9D0\uB85C \uB098\uC624\uBA74 \uC0C1\uB300\uB294 \uACC4\uC0B0\uD55C\uB2E4\uACE0 \uB290\uB08C.",
      "\uC11C\uC6B4\uD55C\uB370\uB3C4 \uC0C1\uB300 \uCC59\uAE38 \uAC8C \uBA3C\uC800 \uBCF4\uC784. \uADF8\uB7EC\uACE0 \uB098\uC11C \uD63C\uC790 \uC11C\uC6B4\uD574\uD568."
    ],
    \uACBD: [
      "\uC2F8\uC6B0\uBA74 \uB9D0\uC774 \uC9E7\uC544\uC9C0\uACE0 \uC120\uC774 \uD655\uC2E4\uD574\uC9D0. \uC0C1\uB300\uB294 \uADF8\uAC8C \uC81C\uC77C \uBB34\uC12D\uB2E4\uACE0 \uD568.",
      "\uD55C \uBC88 \uC2E4\uB9DD\uD558\uBA74 \uB9D0 \uC548 \uD558\uACE0 \uC870\uC6A9\uD788 \uAC70\uB9AC\uB97C \uB460. \uADF8\uAC8C \uB0B4 \uBC29\uC2DD\uC758 \uB9C8\uC9C0\uB9C9 \uACBD\uACE0\uC784."
    ],
    \uC2E0: [
      "\uC2F8\uC6B0\uBA74 \uAC10\uC815\uBCF4\uB2E4 \uC815\uB9AC\uBD80\uD130 \uD568. \uC0C1\uB300\uB294 \uC704\uB85C\uBC1B\uACE0 \uC2F6\uC5C8\uB294\uB370 \uB098\uB294 \uACB0\uB860\uC744 \uC90C.",
      "\uB17C\uB9AC\uB85C \uC774\uAE30\uB824 \uB4E6. \uC774\uAE30\uACE0 \uB098\uC11C \uAD00\uACC4\uAC00 \uC0C1\uD588\uC73C\uBA74 \uADF8\uB54C \uD6C4\uD68C\uD568."
    ],
    \uC784: [
      "\uC2F8\uC6B0\uBA74 \uD070 \uD2C0\uC5D0\uC11C \uC598\uAE30\uD568. \uC0C1\uB300\uB294 \uB0B4\uAC00 \uB0B4 \uC598\uAE30\uB9CC \uD55C\uB2E4\uACE0 \uB290\uB08C.",
      "\uC790\uB9AC\uB97C \uD53C\uD574\uC11C \uB118\uAE40. \uB118\uAE34 \uAC8C \uC313\uC5EC\uC11C \uB098\uC911\uC5D0 \uD55C \uBC88\uC5D0 \uD130\uC9D0."
    ],
    \uACC4: [
      "\uC2F8\uC6B0\uBA74 \uC870\uC6A9\uD788 \uBB3C\uB7EC\uB0A8. \uADF8 \uC2DC\uAC04\uC5D0 \uD63C\uC790 \uB2E4 \uC815\uB9AC\uD558\uACE0, \uB098\uC624\uBA74 \uC774\uBBF8 \uB9C8\uC74C\uC774 \uC815\uD574\uC838 \uC788\uC74C.",
      "\uB9D0\uB85C \uC548 \uAEBC\uB0B4\uACE0 \uAD00\uCC30\uD568. \uC0C1\uB300\uB294 \uB0B4\uAC00 \uC544\uBB34 \uC0DD\uAC01 \uC5C6\uB294 \uC904 \uC54E."
    ]
  };
  var SELF_CHEAT = {
    E: "\uB9D0\uB85C \uD574\uC8FC\uBA74 \uC54E. \uB208\uCE58\uB85C \uC54C\uC544\uC11C \uD558\uACA0\uC9C0 \uD558\uBA74 \uBABB \uC54C\uC544\uB4E4\uC74C.",
    I: "\uD55C \uBC88\uC5D0 \uB2E4 \uBAB0\uC544\uBD99\uC774\uC9C0 \uB9D0\uACE0 \uC815\uB9AC\uD560 \uC2DC\uAC04 \uD55C \uBC15\uC790\uB97C \uC918\uC57C \uB9C8\uC74C\uC774 \uC5F4\uB9BC.",
    N: "\uACB0\uB860\uB9CC \uB9D0\uACE0 \uC65C \uADF8\uB7F0\uC9C0\uAE4C\uC9C0 \uC598\uAE30\uD574\uC918\uC57C \uB0A9\uB4DD\uD568.",
    S: '\uAD6C\uCCB4\uC801\uC73C\uB85C \uB9D0\uD574\uC918\uC57C \uC548\uC2EC\uD568. "\uC54C\uC544\uC11C"\uAC00 \uC81C\uC77C \uBD88\uC548\uD55C \uB9D0\uC784.',
    T: "\uACB0\uB860\uBD80\uD130 \uB9D0\uD574\uC8FC\uBA74 \uD3B8\uD568. \uB3CC\uB824 \uB9D0\uD558\uBA74 \uC2DC\uAC04\uB9CC \uAC78\uB9BC.",
    F: '"\uD798\uB4E4\uC5C8\uACA0\uB2E4" \uD55C\uB9C8\uB514\uB97C \uBA3C\uC800. \uADF8\uB2E4\uC74C\uC5D0 \uACB0\uB860\uC744 \uB9D0\uD558\uBA74 \uB2E4 \uBC1B\uC544\uB4E4\uC784.',
    J: "\uACC4\uD68D\uC744 \uAC11\uC790\uAE30 \uBC14\uAFB8\uC9C0 \uB9D0 \uAC83. \uBC14\uAFD4\uC57C \uD558\uBA74 \uBBF8\uB9AC \uB9D0\uD574\uC8FC\uBA74 \uB428.",
    P: "\uC120\uD0DD\uC9C0\uB97C \uB450\uC138 \uAC1C\uB85C \uC881\uD600\uC8FC\uBA74 \uC6C0\uC9C1\uC784. \uC5F4\uB9B0 \uC9C8\uBB38\uB9CC \uB358\uC9C0\uBA74 \uC548 \uC815\uD568.",
    unknown: "\uB9D0\uB85C \uD574\uC8FC\uBA74 \uC54E. \uB208\uCE58\uB85C \uC54C\uC544\uC11C \uD558\uACA0\uC9C0 \uD558\uBA74 \uBABB \uC54C\uC544\uB4E4\uC74C."
  };
  var SELF_BALANCE = {
    good: [
      "\uC624\uB298\uC740 \uB9D0\uC774 \uC798 \uBA39\uD788\uB294 \uB0A0. \uBBF8\uB904\uB454 \uC5F0\uB77D \uD558\uB098\uB294 \uC624\uB298 \uAEBC\uB0B4\uB294 \uAC8C \uC88B\uC74C.",
      "\uC624\uB298\uC740 \uAE30\uC6B4\uC774 \uC704\uB85C \uC62C\uB77C\uC624\uB294 \uB0A0. \uC911\uC694\uD55C \uC598\uAE30\uB294 \uC624\uC804\uC5D0, \uC815\uB9AC\uB294 \uC800\uB141\uC5D0 \uD558\uBA74 \uC798 \uD480\uB9BC."
    ],
    flat: [
      "\uC624\uB298\uC740 \uBB34\uB09C\uD55C \uB0A0. \uD06C\uAC8C \uBC00\uC5B4\uBD99\uC774\uAE30\uBCF4\uB2E4 \uD558\uB358 \uAC78 \uB9C8\uBB34\uB9AC\uD558\uB294 \uCABD\uC774 \uC774\uB4DD\uC784.",
      "\uC624\uB298\uC740 \uD3C9\uC18C \uC18D\uB3C4\uB85C \uAC00\uBA74 \uB418\uB294 \uB0A0. \uC0C8\uB85C \uBC8C\uC774\uC9C0 \uB9D0\uACE0 \uC815\uB9AC\uBD80\uD130 \uD558\uBA74 \uD3B8\uD568."
    ],
    low: [
      "\uC624\uB298\uC740 \uB9D0\uC774 \uC798 \uC548 \uBA39\uD788\uB294 \uB0A0. \uC911\uC694\uD55C \uBD80\uD0C1\uC774\uB098 \uACE0\uBC31\uC740 \uD558\uB8E8 \uBBF8\uB8E8\uB294 \uAC8C \uB098\uC74C.",
      "\uC624\uB298\uC740 \uAC10\uC815\uC774 \uBA3C\uC800 \uC62C\uB77C\uC624\uB294 \uB0A0. \uB2F5\uC7A5\uC740 \uD55C \uC2DC\uAC04 \uB4A4\uC5D0, \uACB0\uC815\uC740 \uB0B4\uC77C \uD558\uBA74 \uB428."
    ]
  };
  var SELF_BALANCE_LABEL = {
    good: "\uC88B\uC74C",
    flat: "\uBB34\uB09C\uD568",
    low: "\uB0AE\uC74C"
  };
  var DAILY_MATCH = {
    nice: {
      title: "\uC624\uB298 \uD150\uC158 \uCD5C\uACE0",
      line: (name) => `\uC624\uB298 ${name}\uD55C\uD14C \uC5F0\uB77D\uD558\uBA74 \uB300\uD654\uAC00 \uC798 \uD480\uB9BC. \uBA3C\uC800 \uB9D0 \uAC78\uC5B4\uB3C4 \uAD1C\uCC2E\uC74C.`
    },
    worst: {
      title: "\uC624\uB298 \uB9D0\uC870\uC2EC",
      line: (name) => `\uC624\uB298 ${name}\uD55C\uD14C\uB294 \uACB0\uB860\uBD80\uD130 \uB9D0\uD558\uC9C0 \uB9D0\uAE30. \uD55C \uBC88 \uBB3C\uC5B4\uBCF4\uACE0 \uB9D0\uD558\uB294 \uAC8C \uC88B\uC74C.`
    },
    empty: "\uB0B4 \uC0AC\uB78C\uB4E4\uC744 \uB4F1\uB85D\uD558\uBA74 \uC624\uB298\uC758 \uB098\uC774\uC2A4/\uC6CC\uC2A4\uD2B8\uAC00 \uB9E4\uC77C \uBC14\uB01C."
  };

  // src/core/selfReport.js
  var YANG_OUT = ["\uAC11", "\uBCD1", "\uBB34", "\uACBD", "\uC784"];
  var WARM_ELEMENT = { \uBAA9: true, \uD654: true, \uD1A0: true, \uAE08: false, \uC218: false };
  var FAST_ELEMENT = { \uBAA9: true, \uD654: true, \uD1A0: false, \uAE08: false, \uC218: false };
  var LOCK_TEASERS = {
    core: [
      "\uC5D0\uB108\uC9C0 \xB7 \uB9D0\uD22C \xB7 \uC18D\uB3C4, \uC774 \uC138 \uAC00\uC9C0\uB85C \uAC89\uACFC \uC18D\uC774 \uC5BC\uB9C8\uB098 \uB2E4\uB978\uC9C0",
      "\uB0B4\uAC00 \uBC16\uC5D0\uC11C \uC4F0\uB294 \uB9D0\uD22C\uC640 \uC548\uC5D0\uC11C \uAD74\uB7EC\uAC00\uB294 \uB9C8\uC74C\uC758 \uAC2D"
    ],
    manual: [
      "\uACB0\uC815\uD560 \uB54C \xB7 \uC2F8\uC6B8 \uB54C \xB7 \uAC10\uC815 \uD45C\uD604 \xB7 \uC2E4\uD589 \uC18D\uB3C4, \uC2E4\uC81C\uB85C \uC6C0\uC9C1\uC774\uB294 \uBC29\uC2DD",
      "\uC0C1\uB300\uAC00 \uB098\uB97C \uC5EC\uB294 \uB9D0\uACFC \uD655\uC2E4\uD788 \uB2EB\uD788\uB294 \uB9D0"
    ],
    pair: [
      "\uC0C1\uB300\uAC00 \uACB0\uC815\xB7\uAC08\uB4F1\xB7\uAC10\uC815\xB7\uC18D\uB3C4\uC5D0\uC11C \uC2E4\uC81C\uB85C \uC6C0\uC9C1\uC774\uB294 \uBC29\uC2DD",
      "\uB458\uC758 \uC791\uB3D9 \uBC29\uC2DD\uC774 \uC5B4\uB514\uC11C \uB9DE\uBB3C\uB9AC\uACE0 \uC5B4\uB514\uC11C \uBD80\uB52A\uD788\uB294\uC9C0",
      "\uC0C1\uB300\uB97C \uC5EC\uB294 \uB9D0\uACFC \uB2EB\uD788\uB294 \uB9D0"
    ]
  };
  function selfWeights(me) {
    const mbti = normalizeMbti(me == null ? void 0 : me.mbti);
    const label = (me == null ? void 0 : me.timeUnknown) ? "\uC0DD\uB144\uC6D4\uC77C\uB85C \uBCF8 \uACB0\uACFC" : "\uCD9C\uC0DD\uC2DC\uAC04\uAE4C\uC9C0 \uBCF8 \uACB0\uACFC";
    if (!mbti) {
      return { saju: 100, mbti: 0, mode: "saju", label, badge: "\uC0AC\uC8FC \uAE30\uBCF8 \uB9AC\uD3EC\uD2B8" };
    }
    return (me == null ? void 0 : me.timeUnknown) ? { saju: 70, mbti: 30, mode: "3ju", label, badge: "\uC0AC\uC8FC \xD7 MBTI \uB9AC\uD3EC\uD2B8" } : { saju: 80, mbti: 20, mode: "4ju", label, badge: "\uC0AC\uC8FC \xD7 MBTI \uB9AC\uD3EC\uD2B8" };
  }
  function buildSelfReport(me, today) {
    const stem = me.dayStem || "\uAC11";
    const character = SELF_CHARACTER[stem] || SELF_CHARACTER.\uAC11;
    const mbti = normalizeMbti(me.mbti);
    const profile = typeProfileOf(mbti);
    const stack = stackOf(mbti);
    const seed = `${me.key}|${mbti || "nombti"}`;
    const weights = selfWeights(me);
    const stage = mbti ? "full" : "saju";
    const outward = YANG_OUT.includes(stem);
    const warm = WARM_ELEMENT[me.dayElement] !== false;
    const fast = FAST_ELEMENT[me.dayElement] === true;
    const el = me.dayElement || "\uBAA9";
    const axisLines = mbti ? [
      MBTI_AXIS_LINE.EI[`${outward ? "out" : "in"}_${mbti[0]}`],
      MBTI_AXIS_LINE.TF[`${warm ? "warm" : "cool"}_${mbti[2]}`],
      MBTI_AXIS_LINE.JP[`${fast ? "fast" : "slow"}_${mbti[3]}`]
    ].filter(Boolean) : [];
    const gaps = axisLines.filter((l) => l.kind === "gap").length;
    const label = !mbti ? "\uD0C0\uACE0\uB09C \uACB0 \uADF8\uB300\uB85C" : gaps === 0 ? "\uAC89\uACFC \uC18D\uC774 \uAC19\uC740 \uCABD" : gaps === 1 ? "\uD55C \uAD70\uB370\uB9CC \uC5B4\uAE0B\uB098\uB294 \uCABD" : "\uAC89\uACFC \uC18D\uC774 \uAF64 \uB2E4\uB978 \uCABD";
    const tier = today ? todayScore(me, today).tier : "flat";
    const cards = [
      {
        key: "easy",
        title: "\uB0B4\uAC00 \uD3B8\uD574\uD558\uB294 \uC0AC\uB78C \uACB0",
        body: pick(SELF_EASY[me.dominant] || SELF_EASY.\uBAA9, `${seed}|easy`)
      },
      {
        key: "tiring",
        title: "\uB0B4\uAC00 \uC720\uB3C5 \uC9C0\uCE58\uB294 \uC720\uD615",
        body: pick(SELF_TIRING[stem] || SELF_TIRING.\uAC11, `${seed}|tiring`)
      },
      {
        key: "fight",
        title: "\uC2F8\uC6B8 \uB54C \uB0B4 \uD328\uD134",
        body: pick(SELF_FIGHT[stem] || SELF_FIGHT.\uAC11, `${seed}|fight`)
      },
      mbti ? {
        key: "cheat",
        title: "\uB098\uB97C \uB2E4\uB8E8\uB294 \uCE58\uD2B8\uD0A4",
        bullets: [SELF_CHEAT[mbti[0]], SELF_CHEAT[mbti[2]]].filter(Boolean)
      } : {
        key: "cheat",
        title: "\uB098\uB97C \uB2E4\uB8E8\uB294 \uCE58\uD2B8\uD0A4",
        locked: true,
        body: "MBTI\uB97C \uB123\uC73C\uBA74 \uB098\uB97C \uC5EC\uB294 \uB9D0\uD22C\uC640 \uB2EB\uD788\uB294 \uB9D0\uC774 \uAC19\uC774 \uB098\uC634."
      }
    ];
    const manual = mbti && profile ? {
      headline: profile.headline,
      badge: "\uD0C0\uACE0\uB09C \uACB0 \xD7 \uC2E4\uC81C \uC791\uB3D9",
      cards: [
        { key: "decision", title: "\uACB0\uC815\uD560 \uB54C", outer: profile.decision, inner: ELEMENT_CROSS.decision[el] },
        { key: "conflict", title: "\uC2F8\uC6B8 \uB54C", outer: profile.conflict, inner: ELEMENT_CROSS.conflict[el] },
        { key: "emotion", title: "\uAC10\uC815 \uD45C\uD604", outer: profile.emotion, inner: ELEMENT_CROSS.emotion[el] },
        { key: "speed", title: "\uC2E4\uD589 \uC18D\uB3C4", outer: profile.speed, inner: ELEMENT_CROSS.speed[el] }
      ],
      attack: {
        approach: profile.approach,
        avoid: profile.avoid,
        letters: [SELF_CHEAT[mbti[0]], SELF_CHEAT[mbti[2]], SELF_CHEAT[mbti[3]]].filter(Boolean)
      }
    } : null;
    return {
      stage,
      name: me.name || "\uB098",
      mbti: mbti || "",
      character: {
        nickname: character.nickname,
        tag: character.tag,
        fact: pick(SELF_FACT[stem] || SELF_FACT.\uAC11, `${seed}|fact`)
      },
      core: {
        label,
        gapCount: gaps,
        innate: SELF_INNATE[stem] || SELF_INNATE.\uAC11,
        axes: axisLines,
        hasMbti: Boolean(mbti),
        headline: (profile == null ? void 0 : profile.headline) || "",
        stack: stack || null,
        locked: LOCK_TEASERS
      },
      cards,
      manual,
      balance: {
        tier,
        label: SELF_BALANCE_LABEL[tier],
        tip: pick(SELF_BALANCE[tier], `${seed}|balance|${(today == null ? void 0 : today.date) || ""}`)
      },
      weights,
      chips: [
        `#\uC77C\uAC04_${stem}${me.dayElement}`,
        `#\uC77C\uC9C0_${me.dayBranch}${me.dayBranchElement}`,
        `#\uC911\uC2EC_${ELEMENT_LABEL[me.dominant] || me.dominant}`,
        `#\uBD80\uC871_${ELEMENT_LABEL[me.lacking] || me.lacking}`,
        mbti ? `#${mbti}` : null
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
  var ELEMENT_COLOR = { \uBAA9: "#2FA36B", \uD654: "#FF5A5E", \uD1A0: "#C88A3D", \uAE08: "#7B8794", \uC218: "#3182F6" };
  var ELEMENT_SOFT = { \uBAA9: "#EAF7F0", \uD654: "#FFF1F1", \uD1A0: "#FBF3E7", \uAE08: "#F2F4F6", \uC218: "#EAF2FE" };
  var ELEMENT_TRAIT = {
    \uBAA9: {
      strong: "\uBC00\uACE0 \uB098\uAC00\uB294 \uD798. \uC0C8\uB85C \uC2DC\uC791\uD558\uACE0 \uD310\uC744 \uBC8C\uB9AC\uB294 \uC790\uB9AC\uC5D0\uC11C \uC81C\uC77C \uBA3C\uC800 \uC6C0\uC9C1\uC784.",
      lack: "\uC2DC\uC791\uC744 \uC790\uAFB8 \uBBF8\uB8E8\uACE0, \uC774\uBBF8 \uC788\uB294 \uAC83\uC5D0\uB9CC \uBA38\uBB34\uB974\uAC8C \uB428.",
      fills: ["\uC544\uCE68\uC5D0 \uBC16\uC73C\uB85C \uB098\uAC00 \uAC77\uAE30", "\uC548 \uD574\uBCF8 \uAC70 \uD558\uB098\uC529 \uC2DC\uB3C4\uD558\uAE30", "\uD654\uCD08 \uD558\uB098 \uD0A4\uC6B0\uAE30"]
    },
    \uD654: {
      strong: "\uB4DC\uB7EC\uB0B4\uB294 \uD798. \uBD84\uC704\uAE30\uC640 \uC628\uB3C4\uB97C \uC62C\uB9AC\uACE0 \uC0AC\uB78C\uC744 \uB04C\uC5B4\uB2F9\uAE30\uB294 \uCABD.",
      lack: "\uC88B\uC740 \uB9D0\uB3C4 \uC548 \uAEBC\uB0B4\uC11C \uC18D\uC744 \uBAA8\uB974\uAC8C \uD558\uACE0, \uAE30\uC6B4\uC774 \uAC00\uB77C\uC549\uAE30 \uC26C\uC6C0.",
      fills: ["\uC88B\uC740 \uB9D0\uC744 \uC18C\uB9AC \uB0B4\uC5B4 \uD558\uAE30", "\uD587\uBCD5 \uD55C \uBC88 \uCB10\uAE30", "\uC0AC\uB78C \uB9CE\uC740 \uC790\uB9AC\uC5D0 \uC77C\uBD80\uB7EC \uB098\uAC00\uAE30"]
    },
    \uD1A0: {
      strong: "\uBC84\uD2F0\uB294 \uD798. \uC911\uAC04\uC5D0\uC11C \uC870\uC728\uD558\uACE0 \uB05D\uAE4C\uC9C0 \uC790\uB9AC\uB97C \uC9C0\uD0A4\uB294 \uCABD.",
      lack: "\uC911\uC2EC\uC774 \uD754\uB4E4\uB824 \uC8FC\uBCC0\uC5D0 \uD729\uC4F8\uB9AC\uACE0, \uB05D\uAE4C\uC9C0 \uBD99\uC7A1\uB294 \uD798\uC774 \uC57D\uD574\uC9D0.",
      fills: ["\uC815\uD574\uC9C4 \uC2DC\uAC04\uC5D0 \uBC25 \uBA39\uAE30", "\uC57D\uC18D\uC740 \uCE98\uB9B0\uB354\uC5D0 \uC801\uC5B4\uB450\uAE30", "\uC0AC\uB294 \uB3D9\uB124 \uD55C \uBC14\uD034 \uB3CC\uAE30"]
    },
    \uAE08: {
      strong: "\uC815\uB9AC\uD558\uB294 \uD798. \uAE30\uC900\uC744 \uC138\uC6B0\uACE0 \uC120\uC744 \uAE0B\uACE0 \uB05D\uC744 \uB9FA\uB294 \uCABD.",
      lack: "\uB05D\uC744 \uBABB \uB9FA\uACE0 \uBBF8\uB8E8\uB2E4\uAC00 \uBC8C\uC5EC\uB193\uC740 \uAC83\uB9CC \uC313\uC784.",
      fills: ["\uCC45\uC0C1 \uC704\uBD80\uD130 \uC815\uB9AC\uD558\uAE30", "\uC548 \uC4F0\uB294 \uBB3C\uAC74 \uD558\uB098 \uBC84\uB9AC\uAE30", "\uD560 \uC77C\uC744 \uC21C\uC11C\uB300\uB85C \uC801\uAE30"]
    },
    \uC218: {
      strong: "\uC77D\uB294 \uD798. \uD750\uB984\uC744 \uC0B4\uD53C\uACE0 \uC548\uCABD\uC73C\uB85C \uAE4A\uAC8C \uD30C\uACE0\uB4DC\uB294 \uCABD.",
      lack: "\uC274 \uB54C\uB97C \uB193\uCCD0 \uBAB8\uC774 \uB9C8\uB974\uACE0, \uAC10\uC815\uB3C4 \uAC19\uC774 \uB9C8\uB984.",
      fills: ["\uBB3C \uC790\uC8FC \uB9C8\uC2DC\uAE30", "\uD63C\uC790 \uC870\uC6A9\uD55C \uC2DC\uAC04 \uAC16\uAE30", "\uBC24\uC5D0 \uC77C\uCC0D \uB215\uAE30"]
    }
  };
  var GOD_GROUP_LABEL = {
    \uBE44\uAC81: { label: "\uB098\xB7\uB3D9\uB8CC", short: "\uB0B4 \uD798" },
    \uC2DD\uC0C1: { label: "\uD45C\uD604", short: "\uB0B4\uAC00 \uB9CC\uB4DC\uB294 \uD798" },
    \uC7AC\uC131: { label: "\uB3C8", short: "\uD604\uC2E4\uC744 \uC7A1\uB294 \uD798" },
    \uAD00\uC131: { label: "\uC77C\xB7\uADDC\uCE59", short: "\uD3C9\uAC00\uBC1B\uB294 \uD798" },
    \uC778\uC131: { label: "\uBC30\uC6C0", short: "\uBC1B\uC544\uB4E4\uC774\uB294 \uD798" }
  };
  var AREA_WORK = {
    \uAD00\uC131: {
      head: "\uD2C0 \uC548\uC5D0\uC11C \uC778\uC815\uBC1B\uB294 \uCABD",
      body: "\uD3C9\uAC00\uD558\uB294 \uC0AC\uB78C\uC774 \uC788\uB294 \uC790\uB9AC\uC5D0\uC11C \uC624\uD788\uB824 \uD798\uC774 \uB098\uC634. \uAE30\uC900\uC774 \uBD84\uBA85\uD55C \uC870\uC9C1\xB7\uC9C1\uBB34\uC5D0\uC11C \uC624\uB798 \uAC10. \uB300\uC2E0 \uB2F5\uB2F5\uD574\uC9C0\uBA74 \uB9D0\uC5C6\uC774 \uB098\uAC00\uBC84\uB9AC\uB294 \uAC8C \uBB38\uC81C\uC784."
    },
    \uC2DD\uC0C1: {
      head: "\uB9CC\uB4E4\uC5B4\uC11C \uBCF4\uC5EC\uC8FC\uB294 \uCABD",
      body: "\uB0B4 \uC190\uC73C\uB85C \uACB0\uACFC\uBB3C\uC744 \uB9CC\uB4DC\uB294 \uC77C\uC5D0\uC11C \uC81C\uC77C \uC798 \uB098\uC634. \uC124\uBA85\uBCF4\uB2E4 \uACB0\uACFC\uBB3C\uB85C \uB9D0\uD558\uB294 \uAC8C \uD3B8\uD568. \uB300\uC2E0 \uB9C8\uBB34\uB9AC \uC804\uC5D0 \uB2E4\uC74C \uAC78 \uBC8C\uB824\uC11C \uB05D\uC774 \uC548 \uB0A8\uAE30 \uC26C\uC6C0."
    },
    \uC7AC\uC131: {
      head: "\uC22B\uC790\uC640 \uACB0\uACFC\uB85C \uB9D0\uD558\uB294 \uCABD",
      body: "\uB3C8\uC774 \uAC78\uB9B0 \uC77C\uC5D0\uC11C \uD310\uB2E8\uC774 \uBE68\uB77C\uC9D0. \uACC4\uD68D\uC11C\uBCF4\uB2E4 \uB9E4\uCD9C\xB7\uC9C0\uD45C\uAC00 \uBCF4\uC774\uBA74 \uBAB8\uC774 \uBA3C\uC800 \uC6C0\uC9C1\uC784. \uB300\uC2E0 \uC131\uACFC\uAC00 \uC548 \uBCF4\uC774\uB294 \uC77C\uC5D0\uB294 \uD765\uBBF8\uAC00 \uAE08\uBC29 \uC2DD\uC74C."
    },
    \uC778\uC131: {
      head: "\uBC30\uC6CC\uC11C \uC815\uB9AC\uD558\uB294 \uCABD",
      body: "\uC0C8\uB85C \uBC30\uC6B4 \uAC78 \uAD6C\uC870\uB85C \uBB36\uB294 \uB370 \uAC15\uD568. \uB0A8\uC774 \uB9CC\uB4E0 \uC2DC\uC2A4\uD15C\uC744 \uB0B4 \uAC83\uC73C\uB85C \uB9CC\uB4DC\uB294 \uAC8C \uBE60\uB984. \uB300\uC2E0 \uBC30\uC6B0\uB294 \uB370\uC11C \uBA48\uCD94\uACE0 \uBC16\uC73C\uB85C \uC548 \uB098\uAC00\uB294 \uAC8C \uD568\uC815\uC784."
    },
    \uBE44\uAC81: {
      head: "\uB0B4 \uD310\uC744 \uC5EC\uB294 \uCABD",
      body: "\uB204\uAC00 \uC2DC\uD0A4\uB294 \uC77C\uBCF4\uB2E4 \uB0B4\uAC00 \uC815\uD55C \uC77C\uC5D0\uC11C \uC624\uB798 \uBC84\uD300. \uB3D9\uB8CC\uC640 \uAC19\uC774 \uD310\uC744 \uD0A4\uC6B0\uB294 \uC790\uB9AC\uB3C4 \uC798 \uB9DE\uC74C. \uB300\uC2E0 \uD63C\uC790 \uB2E4 \uD558\uB824\uB2E4 \uBAB8\uC774 \uBA3C\uC800 \uC9C0\uCE68."
    },
    \uADE0\uD615: {
      head: "\uC5EC\uB7EC \uC790\uB9AC \uB2E4 \uB418\uB294 \uCABD",
      body: "\uD55C\uCABD\uC73C\uB85C \uCE58\uC6B0\uCE58\uC9C0 \uC54A\uC544\uC11C \uC5B4\uB5A4 \uC790\uB9AC\uC5D0\uB3C4 \uBD99\uC74C. \uB300\uC2E0 \uD655\uC2E4\uD788 \uC798\uD558\uB294 \uAC78 \uD558\uB098 \uC815\uD574\uB450\uC9C0 \uC54A\uC73C\uBA74 \uC5B4\uB514\uC11C\uB4E0 \uB450 \uBC88\uC9F8\uAC00 \uB418\uAE30 \uC26C\uC6C0."
    }
  };
  var AREA_MONEY = {
    \uC7AC\uC131: {
      head: "\uB3C8\uC774 \uBCF4\uC774\uB294 \uCABD",
      body: "\uB4E4\uC5B4\uC624\uACE0 \uB098\uAC00\uB294 \uD750\uB984\uC744 \uAC10\uC73C\uB85C \uC7A1\uC74C. \uBC84\uB294 \uC7AC\uC8FC\uC640 \uBAA8\uC73C\uB294 \uC7AC\uC8FC\uAC00 \uAC19\uC774 \uC788\uB294 \uD3B8. \uB300\uC2E0 \uC4F8 \uACF3\uC774 \uC0DD\uAE30\uBA74 \uBA3C\uC800 \uC4F0\uB294 \uC2B5\uAD00\uC774 \uC788\uC5B4\uC11C \uD1B5\uC7A5\uC744 \uB098\uB220\uB450\uB294 \uAC8C \uC548\uC804\uD568."
    },
    \uC2DD\uC0C1: {
      head: "\uB9CC\uB4E4\uC5B4\uC11C \uBC84\uB294 \uCABD",
      body: "\uB0B4\uAC00 \uB9CC\uB4E0 \uAC78\uB85C \uB3C8\uC774 \uB418\uB294 \uD750\uB984\uC774 \uC790\uC5F0\uC2A4\uB7EC\uC6C0. \uBD80\uC5C5\xB7\uCF58\uD150\uCE20\xB7\uAE30\uC220 \uD310\uB9E4\uCC98\uB7FC \uACB0\uACFC\uBB3C\uC774 \uC313\uC774\uB294 \uCABD\uC774 \uC798 \uBD99\uC74C. \uB300\uC2E0 \uC791\uC740 \uB3C8\uC774\uB77C\uB3C4 \uC190\uC5D0 \uC7A1\uD788\uB294 \uAC78 \uC2DC\uC791\uD574\uC57C \uAD74\uB7EC\uAC10."
    },
    \uAD00\uC131: {
      head: "\uD55C \uC6B0\uBB3C\uC5D0\uC11C \uCEE4\uC9C0\uB294 \uCABD",
      body: "\uB3C8\uC774 \uD06C\uAC8C \uCD9C\uB801\uC774\uAE30\uBCF4\uB2E4 \uC790\uB9AC\uAC00 \uC7A1\uD788\uBA74 \uC548\uC815\uC801\uC73C\uB85C \uB298\uC5B4\uB0A8. \uAE09\uD558\uAC8C \uD55C \uBC88\uC5D0 \uBC84\uB294 \uCABD\uBCF4\uB2E4 \uC624\uB798 \uC313\uB294 \uCABD\uC774 \uB9DE\uC74C. \uB300\uC2E0 \uAE30\uD68C\uAC00 \uC640\uB3C4 \uC548\uC804\uD55C \uCABD\uB9CC \uACE0\uB974\uB2E4 \uB193\uCE60 \uC218 \uC788\uC74C."
    },
    \uC778\uC131: {
      head: "\uB3C8\uBCF4\uB2E4 \uC2E4\uB825\uC774 \uBA3C\uC800\uC778 \uCABD",
      body: "\uC798\uD558\uB294 \uAC8C \uAE4A\uC5B4\uC9C0\uBA74 \uB3C8\uC740 \uB4A4\uB530\uB77C \uB4E4\uC5B4\uC624\uB294 \uAD6C\uC870\uC784. \uB2E4\uB9CC \uC624\uB294 \uB3C8\uC744 \uCC59\uAE30\uB294 \uC77C\uC740 \uB298 \uB4B7\uC804\uC774\uB77C \uC0C8\uB294 \uB370\uAC00 \uC0DD\uAE40."
    },
    \uBE44\uAC81: {
      head: "\uAC19\uC774 \uBC8C\uBA74 \uCEE4\uC9C0\uB294 \uCABD",
      body: "\uD63C\uC790\uBCF4\uB2E4 \uC0AC\uB78C\uACFC \uBD99\uC5C8\uC744 \uB54C \uB3C8\uC774 \uCEE4\uC9D0. \uB300\uC2E0 \uC815\uC0B0\uC774 \uD750\uB824\uC9C0\uBA74 \uAD00\uACC4\uAE4C\uC9C0 \uC0C1\uD558\uAE30 \uC26C\uC6C0. \uB3C8 \uC598\uAE30\uB294 \uC0AC\uB78C\uACFC \uBD84\uB9AC\uD574\uC11C \uBB38\uC11C\uB85C \uB0A8\uAE30\uB294 \uAC8C \uC548\uC804\uD568."
    },
    \uADE0\uD615: {
      head: "\uB4E4\uC5B4\uC624\uB294 \uB300\uB85C \uB3C4\uB294 \uCABD",
      body: "\uD070 \uC695\uC2EC \uC5C6\uC774 \uB4E4\uC5B4\uC628 \uB9CC\uD07C \uC4F0\uB294 \uD3B8. \uADF8\uB798\uC11C \uC0DD\uD65C\uC740 \uD3B8\uD55C\uB370 \uBAA8\uC774\uB294 \uAC8C \uC801\uC74C. \uC6D4\uAE09\uB0A0\uC5D0 \uBA3C\uC800 \uB5BC\uC5B4\uB193\uB294 \uC2B5\uAD00 \uD558\uB098\uBA74 \uD310\uC774 \uB2EC\uB77C\uC9D0."
    }
  };
  var AREA_LOVE = {
    \uAD00\uC131: {
      head: "\uB098\uB97C \uC138\uC6CC\uC8FC\uB294 \uC0AC\uB78C\uC5D0\uAC8C \uB04C\uB9BC",
      body: "\uB2E4\uC815\uD55C \uB9D0\uBCF4\uB2E4 \uB4E0\uB4E0\uD55C \uD0DC\uB3C4\uC5D0\uC11C \uB9C8\uC74C\uC774 \uC5F4\uB9BC. \uB0B4\uAC00 \uD754\uB4E4\uB9B4 \uB54C \uC911\uC2EC\uC744 \uC7A1\uC544\uC8FC\uB294 \uCABD\uC774 \uB9DE\uC74C. \uB300\uC2E0 \uAC04\uC12D\uC774 \uC2EC\uD574\uC9C0\uBA74 \uBC14\uB85C \uB2EB\uD798."
    },
    \uC7AC\uC131: {
      head: "\uCC59\uACA8\uC8FC\uACE0 \uD45C\uD604\uD558\uB294 \uC0AC\uB78C\uC5D0\uAC8C \uB04C\uB9BC",
      body: "\uAC19\uC774 \uC788\uC73C\uBA74 \uC0DD\uD65C\uC774 \uD48D\uC131\uD574\uC9C0\uB294 \uC0AC\uB78C\uC5D0\uAC8C \uB9C8\uC74C\uC774 \uAC10. \uB9D0\uBCF4\uB2E4 \uD589\uB3D9\uC73C\uB85C \uCC59\uACA8\uC8FC\uB294 \uCABD\uC774 \uC798 \uB9DE\uC74C. \uB300\uC2E0 \uD45C\uD604\uC774 \uC5C6\uB294 \uCABD\uACFC\uB294 \uC624\uB798 \uAC00\uAE30 \uC5B4\uB824\uC6C0."
    },
    \uC2DD\uC0C1: {
      head: "\uB9D0\uC774 \uD1B5\uD558\uB294 \uC0AC\uB78C\uC5D0\uAC8C \uB04C\uB9BC",
      body: "\uB300\uD654\uAC00 \uC774\uC5B4\uC9C0\uB294 \uC0AC\uB78C\uC5D0\uAC8C \uBA3C\uC800 \uB9C8\uC74C\uC774 \uAC10. \uC6C3\uAE30\uACE0 \uD45C\uD604\uC774 \uC790\uC5F0\uC2A4\uB7EC\uC6B4 \uCABD\uC774 \uC798 \uB9DE\uC74C. \uB300\uC2E0 \uC2DC\uC791\uC740 \uBE60\uB978\uB370 \uAE4A\uC5B4\uC9C0\uB294 \uB370 \uC2DC\uAC04\uC774 \uAC78\uB9BC."
    },
    \uC778\uC131: {
      head: "\uC54C\uC544\uBD10 \uC8FC\uB294 \uC0AC\uB78C\uC5D0\uAC8C \uB04C\uB9BC",
      body: "\uBA3C\uC800 \uB2E4\uAC00\uAC00\uAE30\uBCF4\uB2E4 \uC0C1\uB300\uAC00 \uB098\uB97C \uC54C\uC544\uBD10 \uC8FC\uAE38 \uAE30\uB2E4\uB9AC\uB294 \uD3B8. \uD55C \uBC88 \uB9C8\uC74C\uC744 \uC5F4\uBA74 \uC624\uB798 \uAC10. \uB300\uC2E0 \uAE30\uB2E4\uB9AC\uAE30\uB9CC \uD558\uB2E4 \uD0C0\uC774\uBC0D\uC744 \uB193\uCE58\uAE30 \uC26C\uC6C0."
    },
    \uBE44\uAC81: {
      head: "\uCE5C\uAD6C\uCC98\uB7FC \uD3B8\uD55C \uC0AC\uB78C\uC5D0\uAC8C \uB04C\uB9BC",
      body: "\uC124\uB808\uB294 \uAC83\uBCF4\uB2E4 \uD3B8\uD55C \uAC8C \uC624\uB798 \uAC10. \uAC19\uC774 \uC788\uC73C\uBA74 \uB9D0\uC774 \uC548 \uD574\uB3C4 \uB418\uB294 \uCABD\uC774 \uB9DE\uC74C. \uB300\uC2E0 \uB108\uBB34 \uD3B8\uD574\uC838\uC11C \uC5F0\uC560\uC778\uC9C0 \uC6B0\uC815\uC778\uC9C0 \uD750\uB824\uC9C0\uAE30 \uC26C\uC6C0."
    },
    \uADE0\uD615: {
      head: "\uACB0\uC774 \uB9DE\uB294 \uC0AC\uB78C\uC5D0\uAC8C \uB04C\uB9BC",
      body: "\uD55C \uAC00\uC9C0 \uC870\uAC74\uC73C\uB85C \uB04C\uB9AC\uAE30\uBCF4\uB2E4 \uB300\uD654\xB7\uC0DD\uD65C\xB7\uD15C\uD3EC\uAC00 \uAC19\uC774 \uB9DE\uB294 \uC0AC\uB78C\uC5D0\uAC8C \uB9C8\uC74C\uC774 \uAC10. \uADF8\uB798\uC11C \uCCAB\uC778\uC0C1\uBCF4\uB2E4 \uB450\uC138 \uBC88 \uB9CC\uB098\uC57C \uD310\uC774 \uB098\uC634."
    }
  };
  var AREA_PEOPLE = {
    \uBE44\uAC81: {
      head: "\uC0AC\uB78C \uC0AC\uC774\uC5D0\uC11C \uD798\uC744 \uC4F0\uB294 \uCABD",
      body: "\uC5B4\uB514\uC11C\uB4E0 \uC0AC\uB78C \uC0AC\uC774\uC5D0 \uB07C\uC5B4 \uC798 \uAD74\uB7EC\uAC10. \uBAA8\uC784\uC5D0\uC11C \uC5C6\uC73C\uBA74 \uD5C8\uC804\uD558\uB2E4\uB294 \uB9D0\uC744 \uB4E4\uC74C. \uB300\uC2E0 \uB2E4 \uCC59\uAE30\uB2E4 \uBCF4\uBA74 \uB0B4 \uBAAB\uC774 \uB0A8\uC9C0 \uC54A\uC74C."
    },
    \uC2DD\uC0C1: {
      head: "\uB9D0\uC774 \uC798 \uD1B5\uD558\uB294 \uCABD",
      body: "\uCC98\uC74C \uB9CC\uB09C \uC0AC\uB78C\uACFC\uB3C4 \uB300\uD654\uAC00 \uC774\uC5B4\uC9D0. \uC6C3\uAE30\uACE0 \uD45C\uD604\uC774 \uC790\uC5F0\uC2A4\uB7EC\uC6CC\uC11C \uD638\uAC10\uC774 \uBE68\uB9AC \uBD99\uC74C. \uB300\uC2E0 \uB9D0\uC774 \uC55E\uC11C\uC11C \uC0C1\uB300 \uC18D\uB3C4\uB97C \uB193\uCE58\uAE30\uB3C4 \uD568."
    },
    \uC778\uC131: {
      head: "\uC798 \uB4E4\uC5B4\uC8FC\uB294 \uCABD",
      body: "\uB9D0\uC744 \uB05D\uAE4C\uC9C0 \uB4E3\uACE0 \uC815\uB9AC\uD574\uC8FC\uB294 \uD3B8\uC774\uB77C \uACE0\uBBFC \uC0C1\uB2F4\uC774 \uBAB0\uB9BC. \uB300\uC2E0 \uB2E4 \uBC1B\uC544\uC8FC\uB2E4 \uBCF4\uBA74 \uAE30\uC6B4\uC774 \uBA3C\uC800 \uBE60\uC9D0."
    },
    \uAD00\uC131: {
      head: "\uC120\uC744 \uC9C0\uD0A4\uB294 \uCABD",
      body: "\uAC00\uAE4C\uC6CC\uB3C4 \uC608\uC758\uB97C \uC9C0\uD0A4\uACE0, \uC2EB\uC740 \uAC74 \uC2EB\uB2E4\uACE0 \uB9D0\uD574\uB3C4 \uAD00\uACC4\uAC00 \uC548 \uD750\uB824\uC9D0. \uB300\uC2E0 \uC815\uC774 \uC595\uC544 \uBCF4\uC778\uB2E4\uB294 \uB9D0\uC744 \uB4E3\uAE30\uB3C4 \uD568."
    },
    \uC7AC\uC131: {
      head: "\uC2E4\uC18D \uC788\uAC8C \uC0AC\uADC0\uB294 \uCABD",
      body: "\uC0AC\uB78C\uC744 \uB9CE\uC774\uBCF4\uB2E4 \uC4F8\uBAA8 \uC788\uB294 \uAD00\uACC4\uB97C \uC624\uB798 \uAC10. \uAC19\uC774 \uC77C\uD558\uAC70\uB098 \uAC19\uC774 \uBB54\uAC00 \uD558\uB294 \uC0AC\uC774\uAC00 \uD3B8\uD568. \uB300\uC2E0 \uAC10\uC815\uB9CC \uC624\uAC00\uB294 \uAD00\uACC4\uB294 \uAE08\uBC29 \uBA40\uC5B4\uC9D0."
    },
    \uADE0\uD615: {
      head: "\uAC70\uB9AC \uC870\uC808\uC774 \uB418\uB294 \uCABD",
      body: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C \uBA87 \uBA85\uACFC \uC624\uB798 \uAC00\uB294 \uD3B8. \uB098\uC11C\uC9C0 \uC54A\uB294\uB370\uB3C4 \uBAA8\uC784\uC5D0\uC11C \uBE60\uC9C0\uBA74 \uC544\uC26C\uC6CC\uD558\uB294 \uC0AC\uB78C\uC774 \uC788\uC74C."
    }
  };
  var YEAR_FLOW = {
    \uC815\uAD00: {
      head: "\uC774\uB984\uC774 \uBD99\uB294 \uD574",
      body: "\uD3C9\uAC00\uBC1B\uB294 \uC790\uB9AC\uAC00 \uC6C0\uC9C1\uC774\uB294 \uD574\uC784. \uC2B9\uC9C4\xB7\uC774\uC9C1\xB7\uACF5\uC2DD \uC790\uB9AC\uCC98\uB7FC \uC774\uB984\uC774 \uBD99\uB294 \uC77C\uC774 \uC0DD\uAE40. \uB300\uC2E0 \uADDC\uCE59\uC744 \uB300\uCDA9 \uB118\uAE30\uBA74 \uBC14\uB85C \uD2F0\uAC00 \uB0A8.",
      chance: "\uACF5\uC2DD\uC801\uC778 \uC694\uCCAD, \uBCF4\uACE0, \uC9C0\uC6D0\uC740 \uC62C\uD574 \uC548\uC5D0 \uAEBC\uB0B4\uB294 \uAC8C \uC88B\uC74C.",
      caution: "\uB9D0\uBCF4\uB2E4 \uC11C\uB958\xB7\uAE30\uB85D\uC73C\uB85C \uB0A8\uAE30\uAE30. \uAD6C\uB450 \uC57D\uC18D\uC73C\uB85C \uBC00\uBA74 \uB098\uC911\uC5D0 \uC190\uD574\uC784."
    },
    \uD3B8\uAD00: {
      head: "\uC555\uBC15\uC774 \uC138\uC9C0\uB294 \uD574",
      body: "\uC77C\uC774 \uBAB0\uB9AC\uACE0 \uCC45\uC784\uC774 \uCEE4\uC9C0\uB294 \uD574\uC784. \uBC84\uD2F0\uBA74 \uB2E8\uB2E8\uD574\uC9C0\uC9C0\uB9CC, \uBB34\uB9AC\uD558\uBA74 \uBAB8\uC774 \uBA3C\uC800 \uC2E0\uD638\uB97C \uBCF4\uB0C4.",
      chance: "\uD798\uB4E0 \uC790\uB9AC\uB97C \uB9E1\uC544\uC11C \uB05D\uB0B4\uBA74 \uADF8\uAC8C \uC81C\uC77C \uD070 \uC774\uB825\uC774 \uB428.",
      caution: "\uC7A0\uACFC \uC2DD\uC0AC\uBD80\uD130 \uCC59\uAE30\uAE30. \uBC00\uC5B4\uBD99\uC774\uB294 \uAC83\uACFC \uBAB8\uC744 \uAC08\uC544\uB123\uB294 \uAC74 \uB2E4\uB984."
    },
    \uC815\uC7AC: {
      head: "\uD604\uC2E4\uC774 \uC7A1\uD788\uB294 \uD574",
      body: "\uC6D4\uAE09\xB7\uC800\uCD95\xB7\uC0DD\uD65C \uAE30\uBC18\uCC98\uB7FC \uC190\uC5D0 \uC7A1\uD788\uB294 \uAC8C \uB298\uC5B4\uB098\uB294 \uD574\uC784. \uD070 \uB3C4\uBC15\uBCF4\uB2E4 \uC313\uB294 \uCABD\uC774 \uB9DE\uC74C.",
      chance: "\uACE0\uC815 \uC218\uC785\uC744 \uC62C\uB9AC\uB294 \uD611\uC0C1, \uC801\uAE08\xB7\uCCAD\uC57D \uAC19\uC740 \uAD6C\uC870 \uB9CC\uB4E4\uAE30.",
      caution: "\uD55C \uBC88\uC5D0 \uD06C\uAC8C \uBC84\uB294 \uCABD\uC73C\uB85C \uAC00\uBA74 \uC560\uC4F4 \uB9CC\uD07C \uC548 \uB0A8\uC74C."
    },
    \uD3B8\uC7AC: {
      head: "\uB3C8\uC774 \uD06C\uAC8C \uB3C4\uB294 \uD574",
      body: "\uB4E4\uC5B4\uC624\uB294 \uB9CC\uD07C \uB098\uAC00\uAE30\uB3C4 \uC26C\uC6B4 \uD574\uC784. \uC0AC\uB78C\uC774 \uB298\uACE0 \uC9C0\uCD9C\uB3C4 \uAC19\uC774 \uB298\uC5B4\uB0A8.",
      chance: "\uC0AC\uB78C\uC744 \uD1B5\uD574 \uB4E4\uC5B4\uC624\uB294 \uC77C\uC740 \uC7A1\uC544\uBCF4\uAE30. \uB2E4\uB9CC \uC870\uAC74\uC740 \uBB38\uC11C\uB85C \uD655\uC778.",
      caution: "\uCE74\uB4DC\uAC12\xB7\uBAA8\uC784\uBE44\uAC00 \uC0C8\uB294 \uC790\uB9AC. \uC774\uBC88 \uD574\uC5D4 \uD1B5\uC7A5\uC744 \uB098\uB220\uB450\uB294 \uAC8C \uC548\uC804\uD568."
    },
    \uC2DD\uC2E0: {
      head: "\uD3B8\uC548\uD788 \uD37C\uC9C0\uB294 \uD574",
      body: "\uD558\uB294 \uC77C\uC774 \uC220\uC220 \uD480\uB9AC\uACE0 \uBA39\uACE0 \uB178\uB294 \uBCF5\uC774 \uBD99\uB294 \uD574\uC784. \uB300\uC2E0 \uB108\uBB34 \uD3B8\uD574\uC11C \uC548 \uC6C0\uC9C1\uC774\uBA74 \uADF8\uB300\uB85C \uD55C \uD574\uAC00 \uAC10.",
      chance: "\uBBF8\uB904\uB454 \uCDE8\uBBF8\xB7\uBD80\uC5C5\xB7\uCF58\uD150\uCE20\uB97C \uC2DC\uC791\uD558\uAE30 \uC88B\uC740 \uD574.",
      caution: "\uD3B8\uD55C \uAC8C \uC88B\uC544\uC11C \uACB0\uC815\uC744 \uBBF8\uB8E8\uBA74 \uAE30\uD68C\uAC00 \uC9C0\uB098\uAC10."
    },
    \uC0C1\uAD00: {
      head: "\uD560 \uB9D0\uC774 \uB9CE\uC544\uC9C0\uB294 \uD574",
      body: "\uC0C8\uB85C \uC2DC\uB3C4\uD558\uB294 \uD798\uC774 \uC138\uC9C0\uB294 \uD574\uC784. \uB300\uC2E0 \uC717\uC0AC\uB78C\uACFC \uBD80\uB52A\uD788\uAE30 \uC26C\uC6CC\uC11C \uB9D0\uC774 \uBB38\uC81C\uAC00 \uB428.",
      chance: "\uC0C8\uB85C\uC6B4 \uBC29\uC2DD \uC81C\uC548, \uB0B4 \uC774\uB984 \uAC78\uACE0 \uD558\uB294 \uD504\uB85C\uC81D\uD2B8.",
      caution: "\uD68C\uC758\uC5D0\uC11C \uAC10\uC815 \uC11E\uC778 \uD55C\uB9C8\uB514\uB294 \uADF8\uB300\uB85C \uAE30\uB85D\uC5D0 \uB0A8\uC74C."
    },
    \uBE44\uACAC: {
      head: "\uB3D9\uB8CC\uAC00 \uB298\uC5B4\uB098\uB294 \uD574",
      body: "\uB0B4 \uC790\uB9AC\uB97C \uAC19\uC774 \uB098\uB204\uAC8C \uB418\uB294 \uD574\uC784. \uD611\uC5C5\uC740 \uC798 \uD480\uB9AC\uB294\uB370 \uC8FC\uB3C4\uAD8C \uC2F8\uC6C0\uC774 \uC0DD\uAE30\uAE30 \uC26C\uC6C0.",
      chance: "\uAC19\uC774 \uD558\uB294 \uC77C\uC5D0\uC11C \uC5ED\uD560\uC744 \uBA3C\uC800 \uC815\uD574\uB450\uBA74 \uD6E8\uC52C \uD3B8\uD568.",
      caution: "\uB0B4 \uBAAB\uC744 \uB9D0 \uC548 \uD558\uACE0 \uB118\uAE30\uBA74 \uB098\uC911\uC5D0 \uC11C\uC6B4\uD568\uC73C\uB85C \uB3CC\uC544\uC634."
    },
    \uAC81\uC7AC: {
      head: "\uACBD\uC7C1\uC774 \uAC70\uC138\uC9C0\uB294 \uD574",
      body: "\uBE44\uC2B7\uD55C \uC790\uB9AC\uB97C \uB450\uACE0 \uACA8\uB8E8\uB294 \uC77C\uC774 \uC0DD\uAE30\uB294 \uD574\uC784. \uB3C8\uB3C4 \uC0C8\uAE30 \uC26C\uC6CC\uC11C \uC9C0\uCD9C \uC810\uAC80\uC774 \uD544\uC694\uD568.",
      chance: "\uB0B4 \uC2E4\uB825\uC744 \uBC16\uC73C\uB85C \uC99D\uBA85\uD558\uB294 \uC790\uB9AC(\uBC1C\uD45C\xB7\uD3EC\uD2B8\uD3F4\uB9AC\uC624)\uC5D0 \uC9D1\uC911.",
      caution: "\uBCF4\uC99D\xB7\uB3D9\uC5C5\xB7\uD070 \uC9C0\uCD9C\uC740 \uD55C \uBC88 \uB354 \uD655\uC778\uD558\uACE0 \uACB0\uC815\uD558\uAE30."
    },
    \uC815\uC778: {
      head: "\uBC30\uC6C0\uACFC \uBCF4\uD638\uAC00 \uB4E4\uC5B4\uC624\uB294 \uD574",
      body: "\uACF5\uBD80\xB7\uC790\uACA9\xB7\uAC74\uAC15\uCC98\uB7FC \uB098\uB97C \uCC44\uC6B0\uB294 \uC77C\uC774 \uC798 \uB418\uB294 \uD574\uC784. \uB2E4\uB9CC \uC548\uC73C\uB85C \uC6C0\uCE20\uB7EC\uB4E4\uAE30 \uC26C\uC6C0.",
      chance: "\uC790\uACA9\uC99D, \uAD50\uC721, \uAC74\uAC15\uAC80\uC9C4\uCC98\uB7FC \uB098\uD55C\uD14C \uD22C\uC790\uD558\uB294 \uC77C.",
      caution: "\uC900\uBE44\uB9CC \uD558\uB2E4 \uC2DC\uC791\uC744 \uBABB \uD558\uBA74 \uD574\uAC00 \uB05D\uB0A8."
    },
    \uD3B8\uC778: {
      head: "\uC0DD\uAC01\uC774 \uB9CE\uC544\uC9C0\uB294 \uD574",
      body: "\uB0A8\uB4E4\uC774 \uC548 \uBCF4\uB294 \uAC78 \uCC3E\uC544\uB0B4\uB294 \uD574\uC784. \uB300\uC2E0 \uC2E4\uD589\uC774 \uB2A6\uC73C\uBA74 \uD63C\uC790\uB9CC \uC544\uB294 \uC774\uC57C\uAE30\uB85C \uB05D\uB0A8.",
      chance: "\uC544\uC774\uB514\uC5B4\uB97C \uC791\uAC8C\uB77C\uB3C4 \uD558\uB098 \uC138\uC0C1\uC5D0 \uAEBC\uB0B4\uBCF4\uAE30.",
      caution: "\uD63C\uC790 \uC815\uB9AC\uB9CC \uD558\uB2E4 \uB9C8\uAC10\uC744 \uB118\uAE30\uC9C0 \uC54A\uAC8C \uD558\uAE30."
    }
  };
  var MONTH_FLOW = {
    \uC815\uAD00: {
      head: "\uC694\uCCAD\uC774 \uC798 \uBA39\uD788\uB294 \uB2EC",
      body: "\uACF5\uC2DD\uC801\uC778 \uBD80\uD0C1\xB7\uBCF4\uACE0\uAC00 \uC798 \uD1B5\uD558\uB294 \uB2EC\uC784. \uC717\uC0AC\uB78C\uC5D0\uAC8C \uD560 \uB9D0\uC740 \uC774\uBC88 \uB2EC\uC5D0 \uAEBC\uB0B4\uB294 \uAC8C \uC88B\uC74C.",
      chance: "\uBBF8\uB904\uB454 \uC5F0\uB77D, \uC81C\uC548, \uC9C0\uC6D0\uC744 \uC774\uBC88 \uB2EC \uC548\uC5D0.",
      caution: "\uADDC\uCE59\uC744 \uB300\uCDA9 \uB118\uAE30\uBA74 \uBC14\uB85C \uC9C0\uC801\uBC1B\uC74C."
    },
    \uD3B8\uAD00: {
      head: "\uC77C\uC774 \uBAB0\uB9AC\uB294 \uB2EC",
      body: "\uD574\uC57C \uD560 \uC77C\uC774 \uD55C\uAEBC\uBC88\uC5D0 \uB4E4\uC5B4\uC624\uB294 \uB2EC\uC784. \uC6B0\uC120\uC21C\uC704\uB97C \uC548 \uC815\uD558\uBA74 \uBC24\uC0C8\uB3C4 \uB05D\uC774 \uC548 \uB0A8.",
      chance: "\uC81C\uC77C \uBB34\uAC70\uC6B4 \uC77C \uD558\uB098\uB97C \uC624\uC804\uC5D0 \uBD99\uC7A1\uAE30.",
      caution: "\uC9DC\uC99D\uC774 \uB9D0\uB85C \uB098\uAC00\uBA74 \uAD00\uACC4\uAC00 \uC0C1\uD568. \uB2F5\uC7A5\uC740 \uD55C \uBC15\uC790 \uB450\uACE0."
    },
    \uC815\uC7AC: {
      head: "\uB3C8 \uAD00\uB9AC\uAC00 \uC798 \uB418\uB294 \uB2EC",
      body: "\uC218\uC785\uACFC \uC9C0\uCD9C\uC774 \uB208\uC5D0 \uBCF4\uC774\uB294 \uB2EC\uC784. \uACE0\uC815\uBE44\uB97C \uC815\uB9AC\uD558\uAE30 \uC88B\uC74C.",
      chance: "\uAD6C\uB3C5\xB7\uBCF4\uD5D8\xB7\uD1B5\uC2E0\uBE44 \uC810\uAC80, \uC800\uCD95 \uC790\uB3D9\uC774\uCCB4 \uAC78\uAE30.",
      caution: "\uC791\uC740 \uC9C0\uCD9C\uC744 \uB300\uCDA9 \uB118\uAE30\uBA74 \uC6D4\uB9D0\uC5D0 \uBAA8\uC790\uB78C."
    },
    \uD3B8\uC7AC: {
      head: "\uC0AC\uB78C\uACFC \uB3C8\uC774 \uAC19\uC774 \uB3C4\uB294 \uB2EC",
      body: "\uBAA8\uC784\xB7\uAC70\uB798\uAC00 \uB298\uACE0 \uC9C0\uCD9C\uB3C4 \uAC19\uC774 \uB298\uC5B4\uB098\uB294 \uB2EC\uC784.",
      chance: "\uC0AC\uB78C\uC744 \uD1B5\uD574 \uB4E4\uC5B4\uC624\uB294 \uC77C\uC740 \uBC18\uAC11\uAC8C \uBC1B\uAE30.",
      caution: "\uCE74\uB4DC\uAC12\uACFC \uBAA8\uC784\uBE44\uAC00 \uC0C8\uAE30 \uC26C\uC6C0. \uD55C\uB3C4 \uBA3C\uC800 \uC815\uD574\uB450\uAE30."
    },
    \uC2DD\uC2E0: {
      head: "\uB9D0\uC774 \uC798 \uD480\uB9AC\uB294 \uB2EC",
      body: "\uD3B8\uD558\uAC8C \uB300\uD654\uAC00 \uC774\uC5B4\uC9C0\uACE0 \uBA39\uACE0 \uB178\uB294 \uC790\uB9AC\uAC00 \uC798 \uB9DE\uB294 \uB2EC\uC784.",
      chance: "\uBBF8\uB904\uB454 \uC57D\uC18D, \uC18C\uAC1C\uD305, \uBAA8\uC784\uC740 \uC774\uBC88 \uB2EC\uC774 \uC88B\uC74C.",
      caution: "\uD3B8\uD55C \uB370 \uBE60\uC838 \uC77C\uC774 \uBC00\uB9AC\uC9C0 \uC54A\uAC8C \uD558\uAE30."
    },
    \uC0C1\uAD00: {
      head: "\uB9D0\uC774 \uC138\uC9C0\uB294 \uB2EC",
      body: "\uD558\uACE0 \uC2F6\uC740 \uB9D0\uC774 \uB9CE\uC544\uC9C0\uACE0 \uC0C8\uB85C \uC2DC\uB3C4\uD558\uACE0 \uC2F6\uC5B4\uC9C0\uB294 \uB2EC\uC784.",
      chance: "\uB0B4 \uC758\uACAC\uC744 \uC815\uB9AC\uD574\uC11C \uB9D0\uD560 \uC790\uB9AC. \uC0C8 \uC544\uC774\uB514\uC5B4 \uD558\uB098 \uAEBC\uB0B4\uAE30.",
      caution: "\uC717\uC0AC\uB78C \uC55E\uC5D0\uC11C \uC989\uC11D\uC73C\uB85C \uBC18\uBC15\uD558\uC9C0 \uC54A\uAE30. \uBB38\uC7A5\uC73C\uB85C \uC815\uB9AC\uD574\uC11C \uB9D0\uD558\uAE30."
    },
    \uBE44\uACAC: {
      head: "\uB3D9\uB8CC\uC640 \uBD99\uB294 \uB2EC",
      body: "\uAC19\uC774 \uD558\uB294 \uC77C\uC774 \uB298\uACE0 \uB0B4 \uC790\uB9AC\uB97C \uB098\uB204\uB294 \uB2EC\uC784.",
      chance: "\uC5ED\uD560\uC744 \uBA3C\uC800 \uC815\uD574\uB450\uACE0 \uC2DC\uC791\uD558\uBA74 \uD3B8\uD568.",
      caution: "\uB9D0 \uC548 \uD558\uACE0 \uC591\uBCF4\uD558\uBA74 \uC11C\uC6B4\uD568\uC774 \uC313\uC784."
    },
    \uAC81\uC7AC: {
      head: "\uACBD\uC7C1\uC774 \uBD99\uB294 \uB2EC",
      body: "\uBE44\uC2B7\uD55C \uC790\uB9AC\uC5D0\uC11C \uACA8\uB8E8\uB294 \uC77C\uC774 \uC0DD\uAE30\uB294 \uB2EC\uC784.",
      chance: "\uB0B4 \uC2E4\uB825\uC744 \uBCF4\uC5EC\uC8FC\uB294 \uC790\uB9AC\uC5D0\uC11C \uD798\uC744 \uC4F0\uAE30.",
      caution: "\uBE4C\uB824\uC8FC\uACE0 \uBABB \uBC1B\uB294 \uB3C8\uC774 \uC0DD\uAE30\uAE30 \uC26C\uC6C0. \uB3C8\uAC70\uB798\uB294 \uC774\uBC88 \uB2EC \uB118\uAE30\uAE30."
    },
    \uC815\uC778: {
      head: "\uC26C\uBA74\uC11C \uCC44\uC6B0\uB294 \uB2EC",
      body: "\uBC30\uC6B0\uACE0 \uC815\uB9AC\uD558\uAE30 \uC88B\uACE0, \uBAB8\uC744 \uCC59\uAE30\uAE30 \uC88B\uC740 \uB2EC\uC784.",
      chance: "\uACF5\uBD80\xB7\uB3C5\uC11C\xB7\uAC74\uAC15 \uCC59\uAE30\uAE30. \uBBF8\uB904\uB454 \uAC80\uC9C4.",
      caution: "\uC0DD\uAC01\uB9CC \uD558\uB2E4 \uD558\uB8E8\uAC00 \uAC00\uAE30 \uC26C\uC6C0. \uD558\uB098\uB9CC \uC815\uD574\uC11C \uD558\uAE30."
    },
    \uD3B8\uC778: {
      head: "\uD63C\uC790 \uD30C\uACE0\uB4DC\uB294 \uB2EC",
      body: "\uC9D1\uC911\uC740 \uC798 \uB418\uB294\uB370 \uC0AC\uB78C \uB9CC\uB098\uAE30\uAC00 \uADC0\uCC2E\uC544\uC9C0\uB294 \uB2EC\uC784.",
      chance: "\uD63C\uC790 \uD558\uB294 \uC791\uC5C5, \uAE30\uD68D, \uC815\uB9AC\uC5D0 \uBAB0\uC544\uC11C \uC4F0\uAE30.",
      caution: "\uC5F0\uB77D\uC744 \uBBF8\uB8E8\uBA74 \uAD00\uACC4\uAC00 \uC2DD\uC74C. \uB2F5\uC7A5\uB9CC\uC774\uB77C\uB3C4 \uD558\uAE30."
    }
  };
  var DAY_BRANCH_FLOW = {
    \uC721\uD569: { line: "\uC62C\uD574\xB7\uC774\uBC88 \uB2EC \uC0AC\uB78C \uC778\uC5F0\uC774 \uC790\uC5F0\uC2A4\uB7FD\uAC8C \uBD99\uB294 \uC790\uB9AC\uC784.", good: true },
    \uC0BC\uD569: { line: "\uC5EC\uB7EC \uC0AC\uB78C\uC774 \uD55C \uBC29\uD5A5\uC73C\uB85C \uBAA8\uC774\uB294 \uC790\uB9AC\uC784.", good: true },
    \uD569: { line: "\uAD00\uACC4\uAC00 \uBB36\uC774\uB294 \uC790\uB9AC\uB77C \uC57D\uC18D\uC774 \uC0DD\uAE30\uAE30 \uC26C\uC6C0.", good: true },
    \uCDA9: { line: "\uB0B4 \uC790\uB9AC\uAC00 \uD754\uB4E4\uB9AC\uB294 \uC790\uB9AC\uC784. \uC774\uC0AC\xB7\uC774\uC9C1 \uAC19\uC740 \uBCC0\uD654\uAC00 \uC790\uC5F0\uC2A4\uB7EC\uC6C0.", good: false },
    \uD615: { line: "\uC608\uBBFC\uD574\uC9C0\uB294 \uC790\uB9AC\uC784. \uC0AC\uC18C\uD55C \uB9D0\uC5D0 \uD06C\uAC8C \uBC18\uC751\uD558\uAE30 \uC26C\uC6C0.", good: false },
    \uD30C: { line: "\uC740\uADFC\uD788 \uAC78\uB9AC\uB294 \uC790\uB9AC\uC784. \uC57D\uC18D\uC774 \uC5B4\uAE0B\uB098\uAE30 \uC26C\uC6C0.", good: false },
    \uD574: { line: "\uC18D\uC73C\uB85C \uC0C1\uD558\uB294 \uC790\uB9AC\uC784. \uB9D0 \uC548 \uD55C \uC11C\uC6B4\uD568\uC744 \uC624\uB798 \uB450\uC9C0 \uC54A\uAE30.", good: false },
    \uBB34\uAD00: { line: "\uB0B4 \uC790\uB9AC\uC640 \uBD80\uB52A\uD788\uC9C0 \uC54A\uB294 \uC790\uB9AC\uC784. \uD558\uB358 \uB300\uB85C \uAC00\uBA74 \uB428.", good: true }
  };
  var RELATION_PLAIN = {
    \uC721\uD569: "\uC11C\uB85C \uB2F9\uAE30\uB294 \uC790\uB9AC",
    \uC0BC\uD569: "\uD55C \uBC29\uD5A5\uC73C\uB85C \uBAA8\uC774\uB294 \uC790\uB9AC",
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
      desc: "\uAC19\uC740 \uAE30\uC6B4\uC774 \uB098\uB780\uD788 \uC120 \uAC83. \uB0B4 \uD798\uACFC \uB0B4 \uBAAB\uC744 \uB73B\uD568."
    },
    \uAC81\uC7AC: {
      plain: "\uD310\uC744 \uD0A4\uC6B0\uB294 \uC2B9\uBD80\uC0AC \uAE30\uC9C8",
      desc: "\uB0B4 \uAC83\uACFC \uB0A8\uC758 \uAC83\uC744 \uAC00\uB9AC\uC9C0 \uC54A\uACE0 \uD06C\uAC8C \uC4F0\uB294 \uAE30\uC6B4."
    },
    \uC2DD\uC2E0: {
      plain: "\uD3B8\uD558\uAC8C \uB9CC\uB4E4\uC5B4 \uB0B4\uB193\uB294 \uC7AC\uC8FC",
      desc: "\uB0B4 \uC548\uC5D0\uC11C \uD3B8\uC548\uD558\uAC8C \uB098\uC624\uB294 \uC7AC\uC8FC. \uBA39\uACE0\uC0AC\uB294 \uAE30\uC220."
    },
    \uC0C1\uAD00: {
      plain: "\uD1A1 \uC3D8\uB294 \uC7AC\uC8FC\uC640 \uB9D0\uC19C\uC528",
      desc: "\uAE30\uC874 \uD2C0\uC744 \uAC74\uB4DC\uB9AC\uBA70 \uB4DC\uB7EC\uB0B4\uB294 \uC7AC\uC8FC. \uB9D0\uACFC \uD45C\uD604 \uCABD."
    },
    \uD3B8\uC7AC: {
      plain: "\uD06C\uAC8C \uAD74\uB9AC\uB294 \uB3C8\uACFC \uC778\uB9E5 \uAC10\uAC01",
      desc: "\uD55C \uACF3\uC5D0 \uBB36\uC774\uC9C0 \uC54A\uACE0 \uB113\uAC8C \uB3C4\uB294 \uB3C8. \uC0AC\uB78C\uC744 \uD1B5\uD574 \uC624\uB294 \uB3C8."
    },
    \uC815\uC7AC: {
      plain: "\uC190\uC5D0 \uC950\uB294 \uB3C8\uACFC \uC131\uC2E4\uD568",
      desc: "\uC815\uD574\uC9C4 \uB9CC\uD07C \uAFB8\uC900\uD788 \uB4E4\uC5B4\uC624\uB294 \uB3C8. \uB0B4 \uC190\uC73C\uB85C \uC313\uB294 \uBAAB."
    },
    \uD3B8\uAD00: {
      plain: "\uBC00\uC5B4\uBD99\uC774\uB294 \uCE74\uB9AC\uC2A4\uB9C8",
      desc: "\uAC15\uD558\uAC8C \uB204\uB974\uB294 \uD798. \uB098\uB97C \uBAB0\uC544\uBD99\uC5EC \uC138\uC6B0\uB294 \uCABD."
    },
    \uC815\uAD00: {
      plain: "\uD2C0 \uC548\uC5D0\uC11C \uC778\uC815\uBC1B\uB294 \uBAA8\uBC94\uC0DD \uAE30\uC9C8",
      desc: "\uB098\uB97C \uBC18\uB4EF\uD558\uAC8C \uC138\uC6B0\uB294 \uADDC\uCE59\uACFC \uC790\uB9AC. \uD3C9\uAC00\uBC1B\uB294 \uBAAB."
    },
    \uD3B8\uC778: {
      plain: "\uB0A8\uB2E4\uB978 \uB208\uACFC \uC9C1\uAC10",
      desc: "\uB0A8\uACFC \uB2E4\uB978 \uBC29\uC2DD\uC73C\uB85C \uBC1B\uC544\uB4E4\uC774\uB294 \uBC30\uC6C0. \uD63C\uC790 \uD30C\uACE0\uB4DC\uB294 \uCABD."
    },
    \uC815\uC778: {
      plain: "\uBC1B\uC544\uB4E4\uC774\uACE0 \uD488\uB294 \uBC30\uC6C0",
      desc: "\uB098\uB97C \uCC44\uC6CC\uC8FC\uB294 \uBC30\uC6C0\uACFC \uBCF4\uD638. \uB4A4\uC5D0\uC11C \uBC1B\uCCD0\uC8FC\uB294 \uC0AC\uB78C."
    }
  };
  var PILLAR_POSITION = {
    year: {
      label: "\uC5F0\uC8FC",
      stage: "\uCD08\uB144\uAE30 \xB7 \uC9D1\uC548 \xB7 \uBD80\uBAA8\uB2D8 \xB7 \uCCAB\uC778\uC0C1",
      lead: "\uD0DC\uC5B4\uB098\uC11C \uC0AC\uD68C\uC5D0 \uB098\uC624\uAE30 \uC804\uAE4C\uC9C0\uC758 \uBC14\uD0D5. \uC9D1\uC548 \uBD84\uC704\uAE30\uC640 \uC5B4\uB978\uB4E4\uC774 \uB0A8\uAE34 \uAC83, \uCC98\uC74C \uB9CC\uB09C \uC0AC\uB78C\uC774 \uB098\uB97C \uBCF4\uACE0 \uB290\uB07C\uB294 \uC778\uC0C1\uC774 \uC5EC\uAE30 \uB2F4\uACA8\uC694."
    },
    month: {
      label: "\uC6D4\uC8FC",
      stage: "\uCCAD\uB144\uAE30 \xB7 \uC9C1\uC7A5 \xB7 \uC0AC\uD68C\uC0DD\uD65C",
      lead: "\uC0AC\uD68C\uC5D0 \uB098\uC628 \uB4A4\uC758 \uC790\uB9AC. \uC5B4\uB5A4 \uC77C\uC5D0\uC11C \uD798\uC774 \uB098\uACE0, \uC9C1\uC7A5\uC5D0\uC11C \uB0B4\uAC00 \uBB34\uC2A8 \uC5ED\uD560\uC744 \uB9E1\uAC8C \uB418\uB294\uC9C0\uAC00 \uC5EC\uAE30\uC11C \uBCF4\uC5EC\uC694."
    },
    day: {
      label: "\uC77C\uC8FC",
      stage: "\uB098 \uBCF8\uC778 \xB7 \uBC30\uC6B0\uC790 \xB7 \uC18D\uB9C8\uC74C",
      lead: "\uAE30\uC900\uC774 \uB418\uB294 \uC790\uB9AC. \uC704 \uAE00\uC790\uB294 \uB098 \uC790\uC2E0\uC774\uACE0, \uC544\uB798 \uAE00\uC790\uB294 \uB098\uC640 \uAC00\uC7A5 \uAC00\uAE4C\uC774 \uBD99\uB294 \uC0AC\uB78C\uACFC \uB0B4 \uC18D\uB9C8\uC74C\uC744 \uB9D0\uD574\uC694."
    },
    hour: {
      label: "\uC2DC\uC8FC",
      stage: "\uB9D0\uB144\uAE30 \xB7 \uC790\uB140 \xB7 \uC544\uBB34\uB3C4 \uBAA8\uB97C \uB54C\uC758 \uACB0\uC2E4",
      lead: "\uD63C\uC790 \uC788\uC744 \uB54C, \uADF8\uB9AC\uACE0 \uB0B4\uAC00 \uB9CC\uB4E0 \uAC83\uC5D0\uC11C \uB4DC\uB7EC\uB098\uB294 \uC790\uB9AC. \uC0AC\uB78C\uB4E4\uC774 \uBAA8\uB974\uB294 \uB0B4 \uC9C4\uC9DC \uBAA8\uC2B5\uC774 \uC5EC\uAE30 \uC788\uC5B4\uC694."
    }
  };
  var TEN_GOD_AT = {
    year: {
      \uBE44\uACAC: '\uC5B4\uB9B4 \uB54C\uBD80\uD130 \uB0B4 \uC8FC\uC7A5\uC774 \uB610\uB837\uD588\uB358 \uCABD. \uC9D1\uC548\uC5D0 \uB098\uC640 \uBE44\uC2B7\uD558\uAC8C \uACE0\uC9D1 \uC13C \uC5B4\uB978\uC774 \uC788\uC5B4\uC11C \uADF8\uAC78 \uBCF4\uACE0 \uC790\uB780 \uACBD\uC6B0\uAC00 \uB9CE\uC74C. \uCC98\uC74C \uBCF4\uB294 \uC0AC\uB78C\uC5D0\uAC8C\uB3C4 "\uD63C\uC790 \uC798\uD560 \uAC83 \uAC19\uB2E4"\uB294 \uC778\uC0C1\uC744 \uC90C.',
      \uAC81\uC7AC: "\uC9D1\uC548\uC774 \uB109\uB109\uD558\uC9C0 \uC54A\uC544\uB3C4 \uD06C\uAC8C \uAD74\uB9AC\uB294 \uC5B4\uB978 \uBC11\uC5D0\uC11C \uC790\uB780 \uACBD\uC6B0\uAC00 \uB9CE\uC74C. \uC5B4\uB9B4 \uB54C\uBD80\uD130 \uB0A8\uC5D0\uAC8C \uC798 \uBCA0\uD480\uC5B4\uC11C \uC778\uC0C1\uC740 \uC88B\uC9C0\uB9CC, \uC815\uC791 \uB0B4 \uBAAB\uC740 \uB098\uC911\uC5D0 \uCC59\uAE30\uB294 \uC2B5\uAD00\uC774 \uBD99\uC74C.",
      \uC2DD\uC2E0: "\uC5B4\uB9B4 \uB54C\uBD80\uD130 \uC88B\uC544\uD558\uB294 \uAC78 \uC624\uB798 \uBD99\uC7A1\uACE0 \uC788\uC5C8\uB358 \uCABD. \uC9D1\uC548\uC5D0\uC11C \uBA39\uACE0 \uB9CC\uB4DC\uB294 \uBD84\uC704\uAE30\uB97C \uBCF4\uACE0 \uC790\uB77C\uC11C \uC190\uC73C\uB85C \uD558\uB294 \uC77C\uC5D0 \uAC70\uBD80\uAC10\uC774 \uC5C6\uC74C. \uCCAB\uC778\uC0C1\uC740 \uC21C\uD558\uACE0 \uD3B8\uC548\uD55C \uCABD.",
      \uC0C1\uAD00: '\uC5B4\uB9B4 \uB54C \uB9D0\uB85C \uC5B4\uB978\uC744 \uB2F9\uD669\uC2DC\uD0A8 \uC801\uC774 \uC788\uB294 \uCABD. \uB208\uC5D0 \uB744\uB294 \uC7AC\uC8FC\uAC00 \uC788\uC5B4\uC11C \uCC98\uC74C \uB9CC\uB09C \uC0AC\uB78C\uB3C4 "\uC13C\uB370 \uC7AC\uBC0C\uB2E4"\uB294 \uC778\uC0C1\uC744 \uBC1B\uC74C. \uB300\uC2E0 \uC138\uAC8C \uB098\uAC00\uBA74 \uC5B4\uB978\uB4E4 \uC0AC\uC774\uC5D0\uC11C \uBBF8\uC6B4 \uC18C\uB9AC\uB97C \uB4E3\uAE30 \uC26C\uC6C0.',
      \uD3B8\uC7AC: "\uC9D1\uC548\uC5D0 \uB3C8\uC744 \uD06C\uAC8C \uAD74\uB9B0 \uC5B4\uB978\uC774 \uC788\uAC70\uB098, \uC5B4\uB9B4 \uB54C \uC774\uC0AC\xB7\uC5EC\uD589\uC774 \uC7A6\uC558\uB358 \uCABD. \uCCAB\uC778\uC0C1\uC774 \uC2DC\uC6D0\uD558\uACE0 \uD1B5\uC774 \uCEE4 \uBCF4\uC5EC\uC11C \uCC98\uC74C \uB9CC\uB09C \uC0AC\uB78C\uC774 \uBD80\uB2F4 \uC5C6\uC774 \uB2E4\uAC00\uC634.",
      \uC815\uC7AC: '\uC5B4\uB9B4 \uB54C\uBD80\uD130 \uACC4\uD68D\uD45C\uB97C \uC9C0\uD0A4\uB294 \uCABD. \uC9D1\uC548\uC774 \uC548\uC815\uC801\uC774\uC5C8\uACE0, \uC5B4\uB978\uB4E4\uC774 "\uC800 \uC560\uB294 \uC57C\uBB34\uC9C0\uB2E4"\uACE0 \uB9D0\uD588\uB358 \uC790\uB9AC. \uCCAB\uC778\uC0C1\uC774 \uBC18\uB4EF\uD574\uC11C \uBBFF\uC74C\uC774 \uAC10.',
      \uD3B8\uAD00: "\uADDC\uCE59\uC774 \uC13C \uC9D1\uC5D0\uC11C \uC790\uB790\uAC70\uB098, \uBAB8\uC73C\uB85C \uBD80\uB52A\uD788\uB294 \uC77C\uC744 \uC77C\uCC0D \uACAA\uC740 \uCABD. \uCCAB\uC778\uC0C1\uC774 \uAC15\uD558\uACE0 \uC27D\uAC8C \uC548 \uBB3C\uB7EC\uC124 \uAC83 \uAC19\uC544 \uBCF4\uC784. \uB300\uC2E0 \uAE34\uC7A5\uD55C \uD2F0\uAC00 \uB098\uC11C \uC5B4\uB978\uB4E4\uC774 \uBA3C\uC800 \uB2E4\uAC00\uC624\uAE30 \uC5B4\uB824\uC6CC\uD568.",
      \uC815\uAD00: '\uC5B4\uB978\uB4E4\uC774 \uAE30\uB300\uD558\uB294 \uBAA8\uBC94\uC0DD \uC790\uB9AC. \uC9D1\uC548 \uBD84\uC704\uAE30\uAC00 \uBC18\uB4EF\uD574\uC11C "\uADF8 \uC9D1 \uC560"\uB77C\uB294 \uC778\uC0C1\uC774 \uBA3C\uC800 \uBD99\uC74C. \uB300\uC2E0 \uC5B4\uB9B4 \uB54C\uBD80\uD130 \uB0A8\uC758 \uAE30\uC900\uC5D0 \uB9DE\uCD94\uB294 \uC2B5\uAD00\uC774 \uC0DD\uAE30\uAE30 \uC26C\uC6C0.',
      \uD3B8\uC778: "\uC5B4\uB9B4 \uB54C \uD63C\uC790 \uB178\uB294 \uC2DC\uAC04\uC774 \uB9CE\uC558\uB358 \uCABD. \uB0A8\uB4E4\uC774 \uC548 \uBCF4\uB294 \uAC78 \uC624\uB798 \uB4E4\uC5EC\uB2E4\uBCF4\uB294 \uC2B5\uAD00\uC774 \uC774\uB54C \uC0DD\uAE40. \uCCAB\uC778\uC0C1\uC740 \uCC28\uBD84\uD55C\uB370 \uC5B4\uB518\uAC00 \uB0A8\uB2E4\uB978 \uB290\uB08C\uC744 \uC90C.",
      \uC815\uC778: '\uBC1B\uCCD0\uC8FC\uB294 \uC5B4\uB978\uC774 \uC788\uB294 \uC790\uB9AC. \uBD80\uBAA8\xB7\uC870\uBD80\uBAA8\uC758 \uB3C4\uC6C0\uC744 \uBC1B\uACE0 \uC790\uB780 \uACBD\uC6B0\uAC00 \uB9CE\uACE0, \uCC98\uC74C \uB9CC\uB09C \uC0AC\uB78C\uB3C4 "\uCC59\uACA8\uC918\uC57C \uD560 \uAC83 \uAC19\uB2E4"\uACE0 \uB290\uB08C. \uB300\uC2E0 \uBC1B\uB294 \uB370 \uC775\uC219\uD574\uC9C0\uBA74 \uC2A4\uC2A4\uB85C \uB098\uC11C\uAE30\uAC00 \uB2A6\uC5B4\uC9D0.'
    },
    month: {
      \uBE44\uACAC: "\uC9C1\uC7A5\uC5D0\uC11C \uB0B4 \uBAAB\uC744 \uC9C1\uC811 \uCC59\uAE30\uB294 \uD3B8. \uB204\uAC00 \uC2DC\uCF1C\uC11C \uD558\uB294 \uC77C\uBCF4\uB2E4 \uB0B4\uAC00 \uC815\uD55C \uBC29\uC2DD\uC73C\uB85C \uC77C\uD560 \uB54C \uC131\uACFC\uAC00 \uB0A8\uC74C. \uB3D9\uB8CC\uC640 \uD798\uC774 \uBE44\uC2B7\uBE44\uC2B7\uD558\uBA74 \uC740\uADFC\uD788 \uACAC\uC81C\uAC00 \uC0DD\uAE30\uB2C8, \uB0B4 \uACF5\uC740 \uB9D0\uB85C \uB0A8\uAE30\uB294 \uAC8C \uC88B\uC74C.",
      \uAC81\uC7AC: "\uD310\uC774 \uD074\uC218\uB85D \uD798\uC774 \uB098\uB294 \uC9C1\uC7A5 \uC0DD\uD65C. \uC601\uC5C5\xB7\uACBD\uC7C1\xB7\uB3D9\uC5C5\uCC98\uB7FC \uC0AC\uB78C\uACFC \uBD80\uB52A\uD788\uB294 \uC790\uB9AC\uC5D0\uC11C \uC874\uC7AC\uAC10\uC774 \uCEE4\uC9D0. \uB300\uC2E0 \uACC4\uC0B0 \uC5C6\uC774 \uBA3C\uC800 \uB098\uC11C\uBA74 \uC190\uD574\uAC00 \uB0B4 \uBAAB\uC73C\uB85C \uB3CC\uC544\uC624\uB2C8, \uC2DC\uC791 \uC804\uC5D0 \uBAAB\uBD80\uD130 \uC815\uD574\uB450\uB294 \uAC8C \uC88B\uC74C.",
      \uC2DD\uC2E0: "\uB0B4\uAC00 \uC88B\uC544\uD558\uB294 \uAC78 \uC77C\uB85C \uBC14\uAFB8\uB294 \uC790\uB9AC. \uAFB8\uC900\uD788 \uB9CC\uB4E4\uACE0 \uC313\uB294 \uC77C\uC5D0\uC11C \uC131\uACFC\uAC00 \uB0A8\uACE0, \uC0AC\uB78C\uC5D0\uAC8C \uBA39\uC774\uACE0 \uBCF4\uC5EC\uC8FC\uB294 \uC77C\uC774 \uC798 \uBD99\uC74C. \uB300\uC2E0 \uD3B8\uD55C \uCABD\uB9CC \uACE0\uB974\uBA74 \uD310\uC774 \uC548 \uCEE4\uC9C0\uB2C8, \uD55C \uBC88\uC740 \uD06C\uAC8C \uB0B4\uB193\uC544\uC57C \uD568.",
      \uC0C1\uAD00: "\uC9C1\uC7A5\uC5D0\uC11C \uBB38\uC81C\uB97C \uBA3C\uC800 \uCC3E\uC544\uB0B4\uB294 \uC790\uB9AC. \uB0A8\uC774 \uBABB \uBCF8 \uAC78 \uC9DA\uC5B4\uC11C \uB9D0\uD560 \uB54C \uD3C9\uAC00\uAC00 \uBD99\uC74C. \uB300\uC2E0 \uB9DE\uB294 \uB9D0\uB3C4 \uC138\uAC8C \uD558\uBA74 \uC0AC\uB78C\uC774 \uC0C1\uD558\uB2C8, \uACB0\uB860\uB9CC \uB9D0\uD558\uACE0 \uC774\uC720\uB294 \uBB3B\uB294 \uCABD\uC774 \uC624\uB798 \uAC10.",
      \uD3B8\uC7AC: "\uB3C8\uC774 \uC0AC\uB78C\uACFC \uD750\uB984\uC744 \uB530\uB77C\uC624\uB294 \uC790\uB9AC. \uD55C \uC790\uB9AC\uC5D0 \uC549\uC544 \uC788\uB294 \uC77C\uBCF4\uB2E4 \uC5EC\uAE30\uC800\uAE30 \uB2E4\uB2C8\uBA70 \uD310\uC744 \uBCF4\uB294 \uC77C\uC774 \uC798 \uB9DE\uC74C. \uB300\uC2E0 \uB4E4\uC5B4\uC624\uB294 \uB9CC\uD07C \uC0C8\uB294 \uB3C8\uB3C4 \uCEE4\uC11C, \uD1B5\uC7A5\uC744 \uB098\uB220\uB450\uBA74 \uD6E8\uC52C \uB0A8\uC74C.",
      \uC815\uC7AC: "\uC815\uD574\uC9C4 \uB9CC\uD07C \uAFB8\uC900\uD788 \uBC84\uB294 \uC77C\uC774 \uB9DE\uB294 \uC790\uB9AC. \uC6D4\uAE09\xB7\uACC4\uC57D\xB7\uAD00\uB9AC\uCC98\uB7FC \uAE30\uC900\uC774 \uC788\uB294 \uC77C\uC5D0\uC11C \uC624\uB798 \uAC10. \uB300\uC2E0 \uD070 \uAE30\uD68C\uAC00 \uC640\uB3C4 \uC548\uC804\uD55C \uCABD\uB9CC \uACE0\uB974\uAE30 \uC26C\uC6B0\uB2C8, \uD55C \uBC88\uC740 \uACC4\uC0B0\uD574\uC11C \uD06C\uAC8C \uC7A1\uC544\uC57C \uD568.",
      \uD3B8\uAD00: "\uC555\uBC15\uC774 \uD070 \uC790\uB9AC\uC5D0\uC11C \uC624\uD788\uB824 \uD798\uC774 \uB098\uB294 \uD3B8. \uC5B4\uB824\uC6B4 \uC77C\xB7\uB9C8\uAC10\xB7\uCC45\uC784\uC774 \uAC78\uB9B0 \uC790\uB9AC\uC5D0\uC11C \uD3C9\uAC00\uAC00 \uBD99\uC74C. \uB300\uC2E0 \uC2A4\uC2A4\uB85C\uB97C \uB108\uBB34 \uBAB0\uC544\uBD99\uC5EC\uC11C \uC26C\uB294 \uB54C\uB97C \uB193\uCE58\uAE30 \uC26C\uC6B0\uB2C8, \uC77C\uBD80\uB7EC \uBE44\uC6B0\uB294 \uB0A0\uC774 \uD544\uC694\uD568.",
      \uC815\uAD00: "\uADDC\uCE59\uACFC \uD3C9\uAC00\uAC00 \uC788\uB294 \uC870\uC9C1\uC5D0\uC11C \uC778\uC815\uBC1B\uB294 \uC790\uB9AC. \uC9C1\uD568\xB7\uCC45\uC784\xB7\uC808\uCC28\uAC00 \uC788\uB294 \uC790\uB9AC\uC5D0\uC11C \uC2E0\uB8B0\uB97C \uC5BB\uC74C. \uB300\uC2E0 \uB0A8\uC758 \uAE30\uC900\uC5D0 \uB098\uB97C \uB9DE\uCD94\uB2E4 \uC9C0\uCE58\uAE30 \uC26C\uC6B0\uB2C8, \uB0B4\uAC00 \uC911\uC694\uD558\uAC8C \uC5EC\uAE30\uB294 \uAE30\uC900\uC744 \uB530\uB85C \uC801\uC5B4\uB450\uB294 \uAC8C \uC88B\uC74C.",
      \uD3B8\uC778: "\uB0A8\uACFC \uB2E4\uB978 \uBC29\uC2DD\uC73C\uB85C \uC77C\uC744 \uD478\uB294 \uC790\uB9AC. \uBD84\uC11D\xB7\uAE30\uD68D\xB7\uC5F0\uAD6C\uCC98\uB7FC \uD63C\uC790 \uD30C\uACE0\uB4DC\uB294 \uC77C\uC5D0\uC11C \uAC15\uD568. \uB300\uC2E0 \uD63C\uC790 \uACB0\uB860\uC744 \uB0B4\uACE0 \uB9D0\uC744 \uC548 \uD574\uC11C \uB3D9\uB8CC\uAC00 \uB530\uB77C\uC624\uC9C0 \uBABB\uD558\uAE30 \uC26C\uC6B0\uB2C8, \uC911\uAC04\uC5D0 \uD55C \uBC88 \uACF5\uC720\uD574\uC57C \uD568.",
      \uC815\uC778: "\uBC30\uC6B0\uACE0 \uB3C4\uC6C0\uBC1B\uB294 \uC77C\uC5D0\uC11C \uC131\uACFC\uAC00 \uB0A8. \uC870\uC9C1\uC5D0\uC11C \uB204\uAC00 \uAC00\uB974\uCCD0\uC8FC\uACE0 \uB4A4\uC5D0\uC11C \uBC00\uC5B4\uC8FC\uBA74 \uBE60\uB974\uAC8C \uD07C. \uB300\uC2E0 \uBC30\uC6B0\uB294 \uB370\uC11C \uBA48\uCD94\uACE0 \uC9C1\uC811 \uD574\uBCF4\uC9C0 \uC54A\uC73C\uBA74 \uADF8 \uC9C0\uC2DD\uC774 \uB0B4 \uAC83\uC774 \uC548 \uB418\uB2C8, \uBC30\uC6B4 \uAC78 \uBC14\uB85C \uD55C \uBC88 \uC368\uBA39\uC5B4\uC57C \uD568."
    },
    day: {
      \uBE44\uACAC: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C\uB3C4 \uC120\uC744 \uAE0B\uB294 \uD3B8. \uC606\uC5D0 \uC788\uB294 \uC0AC\uB78C\uACFC\uB294 \uCE5C\uAD6C\uCC98\uB7FC \uC9C0\uB0B4\uB294 \uAC8C \uD3B8\uD558\uACE0, \uBC30\uC6B0\uC790\uC640\uB3C4 \uC11C\uB85C \uAC04\uC12D \uC5C6\uC774 \uAC01\uC790 \uC790\uB9AC\uB97C \uC9C0\uD0AC \uB54C \uC624\uB798 \uAC10. \uB300\uC2E0 \uB0B4 \uC18D\uC744 \uB9D0\uD558\uC9C0 \uC54A\uC73C\uBA74 \uC11C\uC6B4\uD568\uC774 \uC313\uC784.",
      \uAC81\uC7AC: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C \uC544\uB08C\uC5C6\uC774 \uC4F0\uB294 \uD3B8. \uC88B\uC544\uD558\uB294 \uC0AC\uB78C\uC5D0\uAC8C\uB294 \uC2DC\uAC04\uB3C4 \uB3C8\uB3C4 \uBA3C\uC800 \uB0B4\uB193\uC74C. \uB300\uC2E0 \uB0B4 \uAC83\uC744 \uACC4\uC18D \uB0B4\uC8FC\uB2E4 \uBCF4\uBA74 \uC815\uC791 \uB0B4 \uC790\uB9AC\uAC00 \uBE44\uC5B4 \uBC84\uB9AC\uB2C8, \uB098\uB97C \uC704\uD55C \uBAAB\uB3C4 \uB530\uB85C \uB0A8\uACA8\uB46C\uC57C \uD568.",
      \uC2DD\uC2E0: "\uACC1\uC5D0 \uC788\uB294 \uC0AC\uB78C\uC744 \uD3B8\uD558\uAC8C \uB9CC\uB4DC\uB294 \uD798. \uB9D0\uC218\uB294 \uC801\uC5B4\uB3C4 \uD568\uAED8 \uC788\uC73C\uBA74 \uAE34\uC7A5\uC774 \uD480\uB9AC\uB294 \uC0AC\uB78C. \uBC30\uC6B0\uC790\uC5D0\uAC8C \uC798 \uBA39\uC774\uACE0 \uCC59\uAE30\uB294 \uCABD\uC774\uB77C, \uADF8\uAC8C \uB098\uC758 \uD45C\uD604\uC774\uB77C\uB294 \uAC78 \uC54C\uC544\uC8FC\uB294 \uC0AC\uB78C\uC774 \uB9DE\uC74C.",
      \uC0C1\uAD00: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C \uC194\uC9C1\uD55C \uD3B8. \uC88B\uC740 \uB9D0\uB3C4 \uC11C\uC6B4\uD55C \uB9D0\uB3C4 \uADF8\uB300\uB85C \uD558\uB294 \uCABD\uC774\uB77C, \uC18D\uC744 \uBAA8\uB974\uB294 \uC0AC\uB78C\uBCF4\uB2E4 \uB0B4 \uB9D0\uC744 \uBC84\uD2F8 \uC218 \uC788\uB294 \uC0AC\uB78C\uC774 \uB9DE\uC74C. \uB9D0\uD558\uACE0 \uB098\uC11C \uD55C \uBC88 \uB354 \uCC59\uACA8\uC8FC\uBA74 \uD6E8\uC52C \uD3B8\uD574\uC9D0.",
      \uD3B8\uC7AC: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C \uC2DC\uC6D0\uD558\uAC8C \uC4F0\uB294 \uCABD. \uD568\uAED8 \uC788\uB294 \uC0AC\uB78C\uC774 \uD3B8\uD558\uAC8C \uC4F0\uB3C4\uB85D \uBA3C\uC800 \uB0B4\uB193\uB294 \uD3B8\uC774\uB77C \uC0AC\uB78C\uC774 \uB04A\uAE30\uC9C0 \uC54A\uC74C. \uBC30\uC6B0\uC790\uC5D0\uAC8C\uB294 \uC148\uBCF4\uB2E4 \uB9C8\uC74C\uC744 \uB9D0\uB85C \uAEBC\uB0B4\uB294 \uAC8C \uC911\uC694\uD568.",
      \uC815\uC7AC: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C \uC57D\uC18D\uC744 \uC9C0\uD0A4\uB294 \uCABD. \uB9D0\uBCF4\uB2E4 \uD589\uB3D9\uC73C\uB85C \uCC59\uAE30\uACE0, \uD55C\uBC88 \uC815\uD55C \uAD00\uACC4\uB294 \uC624\uB798 \uAC10. \uB300\uC2E0 \uD45C\uD604\uC774 \uC801\uC5B4\uC11C \uC0C1\uB300\uAC00 \uC11C\uC6B4\uD574\uD560 \uC218 \uC788\uC73C\uB2C8, \uB9C8\uC74C\uC740 \uD55C \uBC88\uC529 \uB9D0\uB85C \uAEBC\uB0B4\uC57C \uD568.",
      \uD3B8\uAD00: '\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C\uB3C4 \uAE34\uC7A5\uC744 \uB2A6\uCD94\uAE30 \uC5B4\uB824\uC6B4 \uCABD. \uB9C8\uC74C\uC744 \uC5F4\uAE30\uAE4C\uC9C0 \uC2DC\uAC04\uC774 \uAC78\uB9AC\uC9C0\uB9CC \uD55C\uBC88 \uC5F4\uBA74 \uB05D\uAE4C\uC9C0 \uAC00\uB294 \uD3B8. \uBC30\uC6B0\uC790\uC5D0\uAC8C\uB294 \uB2E4\uADF8\uCE58\uB294 \uB9D0\uBCF4\uB2E4 "\uACE0\uB9D9\uB2E4" \uD55C\uB9C8\uB514\uAC00 \uD6E8\uC52C \uD06C\uAC8C \uB0A8\uC74C.',
      \uC815\uAD00: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C \uC608\uC758\uB97C \uC9C0\uD0A4\uB294 \uCABD. \uD568\uBD80\uB85C \uB9D0\uD558\uC9C0 \uC54A\uACE0 \uC120\uC744 \uC9C0\uCF1C\uC11C \uBBFF\uC74C\uC774 \uAC10. \uB300\uC2E0 \uADF8 \uC120\uC774 \uB108\uBB34 \uB192\uC73C\uBA74 \uC0C1\uB300\uAC00 \uBCBD\uC73C\uB85C \uB290\uB07C\uB2C8, \uAC00\uB054\uC740 \uBA3C\uC800 \uB2E4\uAC00\uAC00\uC57C \uC815\uC774 \uBD99\uC74C.",
      \uD3B8\uC778: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C\uB3C4 \uC18D\uC744 \uB2E4 \uBCF4\uC774\uC9C0 \uC54A\uB294 \uCABD. \uD63C\uC790 \uC788\uB294 \uC2DC\uAC04\uC774 \uD544\uC694\uD558\uACE0, \uADF8\uAC78 \uC774\uD574\uD574 \uC8FC\uB294 \uC0AC\uB78C\uC774 \uB9DE\uC74C. \uB300\uC2E0 \uC124\uBA85\uC744 \uC544\uB07C\uBA74 \uC0C1\uB300\uB294 \uB098\uB97C \uBAA8\uB978\uB2E4\uACE0 \uB290\uB07C\uB2C8, \uC870\uAE08\uC529 \uB9D0\uD574\uC8FC\uB294 \uC5F0\uC2B5\uC774 \uD544\uC694\uD568.",
      \uC815\uC778: "\uAC00\uAE4C\uC6B4 \uC0AC\uB78C\uC5D0\uAC8C \uB2E4 \uBC1B\uC544\uC8FC\uB294 \uCABD. \uC0C1\uB300\uAC00 \uD798\uB4E4\uBA74 \uBA3C\uC800 \uCC59\uAE30\uACE0, \uADF8\uAC8C \uC790\uC5F0\uC2A4\uB7EC\uC6C0. \uB300\uC2E0 \uB2E4 \uBC1B\uC544\uC8FC\uB2E4 \uC9C0\uCE58\uAE30 \uC26C\uC6B0\uB2C8, \uC548 \uBC1B\uB294 \uC5F0\uC2B5\uB3C4 \uD544\uC694\uD568."
    },
    hour: {
      \uBE44\uACAC: "\uD63C\uC790 \uC788\uC744 \uB54C \uC81C\uC77C \uD3B8\uD55C \uC0AC\uB78C. \uB0A8\uC774 \uBD10\uC8FC\uC9C0 \uC54A\uC544\uB3C4 \uB0B4 \uAE30\uC900\uB300\uB85C \uB05D\uAE4C\uC9C0 \uD574\uB450\uB294 \uD798\uC774 \uC788\uC5B4\uC11C, \uB2A6\uAC8C \uC2DC\uC791\uD55C \uC77C\uC5D0\uC11C\uB3C4 \uACB0\uACFC\uAC00 \uB0A8\uC74C. \uB300\uC2E0 \uB05D\uAE4C\uC9C0 \uD63C\uC790 \uD558\uB824\uB2E4 \uAC19\uC774 \uD560 \uC0AC\uB78C\uC744 \uB193\uCE58\uAE30 \uC26C\uC6C0.",
      \uAC81\uC7AC: "\uB0A8\uC5D0\uAC8C \uB9D0\uD558\uC9C0 \uC54A\uACE0 \uD06C\uAC8C \uD55C\uBC88 \uBC8C\uC774\uB294 \uCABD. \uC870\uC6A9\uD788 \uC900\uBE44\uD588\uB2E4\uAC00 \uD310\uC744 \uD0A4\uC6B0\uB294 \uB370 \uC7AC\uC8FC\uAC00 \uC788\uC74C. \uB300\uC2E0 \uC695\uC2EC\uC774 \uC55E\uC11C\uBA74 \uB9C8\uC9C0\uB9C9\uC5D0 \uC815\uB9AC\uD558\uB294 \uD798\uC774 \uC57D\uD574\uC9C0\uB2C8, \uB05D\uB9FA\uB294 \uC0AC\uB78C\uC744 \uACC1\uC5D0 \uB450\uB294 \uAC8C \uC88B\uC74C.",
      \uC2DD\uC2E0: "\uD63C\uC790 \uC870\uC6A9\uD788 \uBB34\uC5B8\uAC00\uB97C \uACC4\uC18D \uB9CC\uB4DC\uB294 \uC0AC\uB78C. \uCDE8\uBBF8\uB85C \uC2DC\uC791\uD55C \uAC8C \uC624\uB798 \uC313\uC5EC \uACB0\uC2E4\uB85C \uB0A8\uB294 \uC790\uB9AC. \uB300\uC2E0 \uB9CC\uB4E4\uAE30\uB9CC \uD558\uACE0 \uB0B4\uB193\uC9C0 \uC54A\uC73C\uBA74 \uC544\uBB34\uB3C4 \uBAA8\uB974\uB2C8, \uBCF4\uC5EC\uC8FC\uB294 \uC790\uB9AC\uB97C \uC77C\uBD80\uB7EC \uB9CC\uB4E4\uC5B4\uC57C \uD568.",
      \uC0C1\uAD00: "\uD63C\uC790 \uC788\uC744 \uB54C \uBA38\uB9BF\uC18D\uC774 \uC81C\uC77C \uBC14\uC05C \uC0AC\uB78C. \uB0A8\uC774 \uC548 \uBCF4\uB294 \uAC01\uB3C4\uB85C \uC0DD\uAC01\uD558\uB2E4\uAC00 \uB4A4\uB2A6\uAC8C \uACB0\uACFC\uB85C \uB098\uC634. \uB300\uC2E0 \uC0DD\uAC01\uC774 \uB9D0\uB85C\uB9CC \uB3CC\uB2E4 \uB05D\uB098\uAE30 \uC26C\uC6B0\uB2C8, \uD558\uB098\uB97C \uACE8\uB77C \uC801\uC5B4\uB450\uB294 \uC2B5\uAD00\uC774 \uD544\uC694\uD568.",
      \uD3B8\uC7AC: "\uD63C\uC790 \uC788\uC744 \uB54C\uB3C4 \uBB54\uAC00 \uAD74\uB9AC\uACE0 \uC788\uC5B4\uC57C \uAE30\uC6B4\uC774 \uB098\uB294 \uCABD. \uC0AC\uB78C\uC744 \uD1B5\uD574 \uC77C\uC774 \uB4E4\uC5B4\uC624\uB294 \uC790\uB9AC\uB77C, \uC870\uC6A9\uD788 \uC549\uC544 \uC788\uB294 \uAC83\uBCF4\uB2E4 \uBB54\uAC00 \uAD74\uB9AC\uACE0 \uC788\uC744 \uB54C \uC0B4\uC544 \uC788\uC74C. \uB300\uC2E0 \uB9C8\uC9C0\uB9C9\uAE4C\uC9C0 \uC815\uB9AC\uD574 \uC904 \uC0AC\uB78C\uC744 \uB0A8\uACA8\uB46C\uC57C \uD568.",
      \uC815\uC7AC: "\uC870\uC6A9\uD788 \uBAA8\uC544\uC11C \uB0A8\uAE30\uB294 \uC0AC\uB78C. \uD2F0 \uC548 \uB098\uAC8C \uC900\uBE44\uD574 \uB450\uC5C8\uB2E4\uAC00 \uD544\uC694\uD55C \uB54C \uAEBC\uB0B4 \uC4F0\uB294 \uC790\uB9AC. \uB300\uC2E0 \uBAA8\uC73C\uAE30\uB9CC \uD558\uACE0 \uC4F0\uC9C0 \uC54A\uC73C\uBA74 \uC7AC\uBBF8\uAC00 \uC5C6\uC73C\uB2C8, \uBC88 \uB9CC\uD07C \uB098\uB97C \uC704\uD574 \uC4F0\uB294 \uC5F0\uC2B5\uC774 \uD544\uC694\uD568.",
      \uD3B8\uAD00: "\uD63C\uC790 \uC788\uC744 \uB54C \uC2A4\uC2A4\uB85C\uB97C \uC81C\uC77C \uC2EC\uD558\uAC8C \uCC44\uCC0D\uC9C8\uD558\uB294 \uC0AC\uB78C. \uC544\uBB34\uB3C4 \uC548 \uBCFC \uB54C\uB3C4 \uAE30\uC900\uC744 \uB0AE\uCD94\uC9C0 \uC54A\uC544\uC11C \uACB0\uACFC\uB294 \uB0A8\uC9C0\uB9CC, \uB9C8\uC74C\uC740 \uC790\uC8FC \uC9C0\uCE68. \uB300\uC2E0 \uC798\uD55C \uAC78 \uC2A4\uC2A4\uB85C \uC778\uC815\uD574 \uC8FC\uBA74 \uC624\uB798 \uAC10.",
      \uC815\uAD00: "\uC544\uBB34\uB3C4 \uC548 \uBCFC \uB54C\uB3C4 \uC2A4\uC2A4\uB85C \uC120\uC744 \uC9C0\uD0A4\uB294 \uC0AC\uB78C. \uD63C\uC790 \uC788\uC744 \uB54C\uC758 \uD0DC\uB3C4\uAC00 \uACB0\uAD6D \uB0B4 \uACB0\uACFC\uB97C \uB9CC\uB4DC\uB294 \uC790\uB9AC. \uB300\uC2E0 \uB0A8\uC5D0\uAC8C \uBCF4\uC774\uC9C0 \uC54A\uB294\uB2E4\uACE0 \uB300\uCDA9 \uD558\uBA74 \uADF8\uAC8C \uC624\uB798 \uB0A8\uC73C\uB2C8, \uD63C\uC790 \uD558\uB294 \uC77C\uC744 \uC81C\uC77C \uC870\uC2EC\uD574\uC57C \uD568.",
      \uD3B8\uC778: "\uD63C\uC790 \uC624\uB798 \uD30C\uACE0\uB4E4\uC5B4 \uB0A8\uB2E4\uB978 \uACB0\uB860\uC5D0 \uB2FF\uB294 \uC0AC\uB78C. \uB2A6\uAC8C \uC2DC\uC791\uD574\uB3C4 \uAE4A\uC774\uAC00 \uB0A8\uB294 \uC790\uB9AC. \uB300\uC2E0 \uC644\uBCBD\uD574\uC9C8 \uB54C\uAE4C\uC9C0 \uBBF8\uB8E8\uBA74 \uC544\uBB34\uAC83\uB3C4 \uC548 \uB0A8\uC73C\uB2C8, \uB2E4 \uB418\uAE30 \uC804\uC5D0 \uC77C\uB2E8 \uB0B4\uB193\uC544\uC57C \uD568.",
      \uC815\uC778: "\uC870\uC6A9\uD788 \uB3CC\uBCF4\uACE0 \uAC00\uB974\uCE58\uB294 \uC0AC\uB78C. \uB4A4\uC5D0\uC11C \uB204\uAD70\uAC00\uB97C \uD0A4\uC6CC\uB0B4\uB294 \uB370 \uBCF4\uB78C\uC744 \uB290\uB07C\uB294 \uC790\uB9AC. \uB300\uC2E0 \uB0A8\uC744 \uCC59\uAE30\uB2E4 \uB0B4 \uBAAB\uC744 \uB193\uCE58\uAE30 \uC26C\uC6B0\uB2C8, \uB0B4\uAC00 \uBC1B\uC744 \uAC83\uB3C4 \uB9D0\uB85C \uCC59\uACA8\uC57C \uD568."
    }
  };
  var DAY_STEM_SELF = {
    \uAC11: { plain: "\uD070 \uB098\uBB34\uCC98\uB7FC \uC704\uB85C \uACE7\uAC8C \uBED7\uB294 \uC0AC\uB78C", read: "\uD63C\uC790\uC11C\uB3C4 \uBC29\uD5A5\uC774 \uB69C\uB837\uD558\uACE0, \uD55C\uBC88 \uC815\uD558\uBA74 \uACE7\uAC8C \uBC00\uACE0 \uB098\uAC00\uB294 \uCABD. \uB300\uC2E0 \uD718\uC5B4\uC57C \uD560 \uB54C \uBABB \uD718\uC5B4\uC11C \uBD80\uB52A\uD788\uAE30 \uC26C\uC6C0." },
    \uC744: { plain: "\uB369\uAD74\uCC98\uB7FC \uD718\uC5B4\uB3C4 \uC548 \uB04A\uAE30\uB294 \uC0AC\uB78C", read: "\uC790\uB9AC\uAC00 \uC5C6\uC73C\uBA74 \uB2E4\uB978 \uAC83\uC5D0 \uBD99\uC5B4\uC11C \uC62C\uB77C\uAC00\uB294 \uC7AC\uC8FC\uAC00 \uC788\uC74C. \uBD80\uB4DC\uB7EC\uC6CC \uBCF4\uC774\uC9C0\uB9CC \uB05D\uAE4C\uC9C0 \uC0B4\uC544\uB0A8\uB294 \uCABD. \uB300\uC2E0 \uAE30\uB308 \uACF3\uC774 \uC5C6\uC73C\uBA74 \uBC29\uD5A5\uC744 \uC783\uAE30 \uC26C\uC6C0." },
    \uBCD1: { plain: "\uD55C\uB0AE \uD0DC\uC591\uCC98\uB7FC \uBE5B\uC744 \uD06C\uAC8C \uBFCC\uB9AC\uB294 \uC0AC\uB78C", read: "\uC228\uAE30\uC9C0 \uC54A\uACE0 \uB4DC\uB7EC\uB0B4\uB294 \uCABD\uC774\uB77C \uC0AC\uB78C\uC774 \uBA3C\uC800 \uBAA8\uC5EC\uB4E6. \uB300\uC2E0 \uC5D0\uB108\uC9C0\uB97C \uB2E4 \uC4F0\uACE0 \uB098\uBA74 \uD145 \uBE44\uC5B4\uC11C, \uD63C\uC790 \uCDA9\uC804\uD558\uB294 \uC2DC\uAC04\uC774 \uAF2D \uD544\uC694\uD568." },
    \uC815: { plain: "\uCD1B\uBD88\uCC98\uB7FC \uAC00\uAE4C\uC6B4 \uACF3\uC744 \uB370\uC6B0\uB294 \uC0AC\uB78C", read: "\uBA40\uB9AC \uC788\uB294 \uC0AC\uB78C\uBCF4\uB2E4 \uACC1\uC5D0 \uC788\uB294 \uC0AC\uB78C\uC744 \uCC59\uAE30\uB294 \uCABD. \uC791\uC9C0\uB9CC \uC624\uB798 \uAC00\uB294 \uC628\uB3C4\uAC00 \uC788\uC74C. \uB300\uC2E0 \uADF8 \uC628\uB3C4\uAC00 \uC548 \uBCF4\uC774\uB294 \uC0AC\uB78C\uC5D0\uAC8C\uB294 \uBB34\uC2EC\uD574 \uBCF4\uC77C \uC218 \uC788\uC74C." },
    \uBB34: { plain: "\uD070 \uC0B0\uCC98\uB7FC \uC790\uB9AC\uB97C \uC9C0\uD0A4\uB294 \uC0AC\uB78C", read: "\uC27D\uAC8C \uD754\uB4E4\uB9AC\uC9C0 \uC54A\uACE0 \uADF8 \uC790\uB9AC\uB97C \uC9C0\uD0A4\uB294 \uAC8C \uD798. \uC0AC\uB78C\uB4E4\uC774 \uAE30\uB300\uB294 \uCABD. \uB300\uC2E0 \uC18D\uC744 \uC798 \uC548 \uBCF4\uC5EC\uC11C \uB2F5\uB2F5\uD558\uB2E4\uB294 \uB9D0\uC744 \uB4E3\uAE30 \uC26C\uC6C0." },
    \uAE30: { plain: "\uAE30\uB984\uC9C4 \uBC2D\uCC98\uB7FC \uB0A8\uC744 \uD0A4\uC6B0\uB294 \uC0AC\uB78C", read: "\uB0B4 \uC55E\uC5D0 \uC788\uB294 \uC0AC\uB78C\uC744 \uC790\uB77C\uAC8C \uD558\uB294 \uC7AC\uC8FC\uAC00 \uC788\uC74C. \uB4A4\uC5D0\uC11C \uCC59\uAE30\uB294 \uCABD. \uB300\uC2E0 \uB0B4 \uBAAB\uC744 \uCC59\uAE30\uB294 \uB370\uB294 \uC11C\uD234\uB7EC\uC11C \uC190\uD574\uB97C \uBCF4\uAE30 \uC26C\uC6C0." },
    \uACBD: { plain: "\uBC14\uC704\uCC98\uB7FC \uB2E8\uB2E8\uD558\uAC8C \uBC84\uD2F0\uB294 \uC0AC\uB78C", read: "\uD55C\uBC88 \uC815\uD55C \uAC78 \uC27D\uAC8C \uC548 \uBC14\uAFB8\uACE0 \uB05D\uAE4C\uC9C0 \uBC84\uD300. \uB300\uC2E0 \uB2E8\uB2E8\uD55C \uAC8C \uACE0\uC9D1\uC73C\uB85C \uBCF4\uC5EC\uC11C, \uB9D0\uC744 \uBD80\uB4DC\uB7FD\uAC8C \uD558\uB294 \uC5F0\uC2B5\uC774 \uD544\uC694\uD568." },
    \uC2E0: { plain: "\uBCBC\uB9B0 \uCE7C\uCC98\uB7FC \uB05D\uC744 \uC815\uB9AC\uD558\uB294 \uC0AC\uB78C", read: "\uC815\uD655\uD558\uACE0 \uB9C8\uBB34\uB9AC\uAC00 \uAE54\uB054\uD55C \uCABD. \uC5B4\uC124\uD508 \uAC78 \uBABB \uACAC\uB38C\uC11C \uAE30\uC900\uC774 \uB192\uC74C. \uB300\uC2E0 \uADF8 \uAE30\uC900\uC744 \uB0A8\uC5D0\uAC8C\uB3C4 \uB300\uBA74 \uC0AC\uB78C\uC774 \uAE34\uC7A5\uD568." },
    \uC784: { plain: "\uD070 \uBC14\uB2E4\uCC98\uB7FC \uB113\uAC8C \uD488\uB294 \uC0AC\uB78C", read: "\uD06C\uAC8C \uBC1B\uC544\uB4E4\uC774\uACE0 \uD06C\uAC8C \uD758\uB824\uBCF4\uB0B4\uB294 \uCABD\uC774\uB77C \uC2A4\uCF00\uC77C\uC774 \uD07C. \uB300\uC2E0 \uB113\uC5B4\uC11C \uC5B4\uB514\uC5D0 \uC9D1\uC911\uD560\uC9C0 \uB0B4\uAC00 \uC815\uD574\uC57C \uD568." },
    \uACC4: { plain: "\uC774\uC2AC\uBE44\uCC98\uB7FC \uC870\uC6A9\uD788 \uC2A4\uBA70\uB4DC\uB294 \uC0AC\uB78C", read: "\uC18C\uB9AC \uC5C6\uC774 \uC624\uB798 \uC2A4\uBA70\uB4E4\uC5B4 \uACB0\uAD6D \uC790\uB9AC\uB97C \uB9CC\uB4DC\uB294 \uCABD. \uB208\uC5D0 \uC798 \uC548 \uB744\uC9C0\uB9CC \uBE60\uC838\uB098\uAC00\uBA74 \uC544\uC26C\uC6C0\uC774 \uD07C. \uB300\uC2E0 \uB9D0\uC744 \uC544\uAEF4\uC11C \uC18D\uC744 \uBAA8\uB974\uAC8C \uD568." }
  };

  // src/core/sajuDetail.js
  var WORK_TIP = {
    \uBAA9: "\uC0C8\uB85C \uC2DC\uC791\uD558\uB294 \uC790\uB9AC\uC5D0\uC11C \uBA3C\uC800 \uC190 \uB4DC\uB294 \uCABD\uC774 \uC720\uB9AC\uD568. \uBC8C\uC778 \uC77C\uC740 \uD558\uB098\uB9CC \uB05D\uB0B4\uB3C4 \uAC12\uC774 \uB0A8\uC74C.",
    \uD654: "\uC0AC\uB78C \uC55E\uC5D0 \uC11C\uB294 \uC790\uB9AC\uC5D0\uC11C \uC874\uC7AC\uAC10\uC774 \uCEE4\uC9D0. \uBC1C\uD45C\xB7\uC601\uC5C5\uCC98\uB7FC \uB4DC\uB7EC\uB098\uB294 \uC77C\uC774 \uC798 \uBD99\uC74C.",
    \uD1A0: "\uC911\uAC04\uC5D0\uC11C \uC815\uB9AC\uD558\uB294 \uC5ED\uD560\uC774 \uBD99\uC73C\uBA74 \uC624\uB798 \uAC10. \uB300\uC2E0 \uB0B4 \uACF5\uC744 \uB9D0\uB85C \uB0A8\uACA8\uC57C \uC778\uC815\uBC1B\uC74C.",
    \uAE08: "\uAE30\uC900\uC744 \uC138\uC6CC \uC790\uB974\uB294 \uC77C\uC5D0\uC11C \uD3C9\uAC00\uAC00 \uBD99\uC74C. \uC560\uB9E4\uD55C \uAC78 \uC815\uB9AC\uD558\uB294 \uC790\uB9AC\uAC00 \uB9DE\uC74C.",
    \uC218: "\uC870\uC6A9\uD788 \uC624\uB798 \uBCF4\uB294 \uC790\uB9AC\uC5D0\uC11C \uAC15\uD568. \uBD84\uC11D\xB7\uAE30\uD68D\uCC98\uB7FC \uC2DC\uAC04\uC774 \uD544\uC694\uD55C \uC77C\uC774 \uB9DE\uC74C."
  };
  var MONEY_TIP = {
    \uBAA9: "\uAD50\uC721\xB7\uC131\uC7A5\uCC98\uB7FC \uD0A4\uC6B0\uB294 \uCABD\uC5D0 \uB3C8\uC744 \uC4F0\uBA74 \uB2E4\uC2DC \uB3CC\uC544\uC634.",
    \uD654: "\uC0AC\uB78C\xB7\uCF58\uD150\uCE20\uCC98\uB7FC \uB4DC\uB7EC\uB098\uB294 \uAC83\uC5D0 \uC4F4 \uB3C8\uC774 \uC81C\uC77C \uC798 \uB3CC\uC544\uC634.",
    \uD1A0: "\uBD80\uB3D9\uC0B0\xB7\uC0DD\uD65C \uAE30\uBC18\uCC98\uB7FC \uB208\uC5D0 \uBCF4\uC774\uB294 \uC790\uC0B0\uC774 \uB9DE\uC74C.",
    \uAE08: "\uACC4\uC57D\xB7\uAC70\uB798\uCC98\uB7FC \uC815\uB9AC\uB418\uB294 \uB3C8\uC774 \uB9DE\uC74C. \uB300\uC2E0 \uC870\uAC74\uC740 \uAF2D \uBB38\uC11C\uB85C.",
    \uC218: "\uC815\uBCF4\xB7\uD750\uB984\uC744 \uC77D\uC5B4\uC11C \uBC84\uB294 \uCABD\uC774 \uB9DE\uC74C. \uB300\uC2E0 \uC0C8\uB294 \uC9C0\uCD9C\uC744 \uBA3C\uC800 \uB9C9\uAE30."
  };
  var PEOPLE_TIP = {
    \uBE44\uAC81: "\uB0B4 \uBAAB\uC744 \uB9D0\uB85C \uCC59\uACA8\uC57C \uC624\uB798 \uAC10. \uB9D0 \uC548 \uD558\uACE0 \uC591\uBCF4\uD558\uBA74 \uC11C\uC6B4\uD568\uC774 \uC313\uC784.",
    \uC2DD\uC0C1: "\uB9D0\uC774 \uC55E\uC11C\uBA74 \uC0C1\uB300 \uC18D\uB3C4\uB97C \uB193\uCE68. \uD55C \uBC88 \uBB3C\uC5B4\uBCF4\uACE0 \uB9D0\uD558\uBA74 \uD6E8\uC52C \uD3B8\uD568.",
    \uC778\uC131: "\uB2E4 \uBC1B\uC544\uC8FC\uB2E4 \uC9C0\uCE68. \uC548 \uBC1B\uB294 \uC5F0\uC2B5\uC774 \uD544\uC694\uD568.",
    \uAD00\uC131: "\uC120\uC744 \uC9C0\uD0A4\uB294 \uAC8C \uC7A5\uC810\uC778\uB370, \uAC00\uB054\uC740 \uBA3C\uC800 \uB2E4\uAC00\uAC00\uC57C \uC815\uC774 \uBD99\uC74C.",
    \uC7AC\uC131: "\uC4F8\uBAA8\uB85C\uB9CC \uC0AC\uB78C\uC744 \uBCF4\uBA74 \uC815\uC774 \uC548 \uB0A8\uC74C. \uC544\uBB34\uAC83\uB3C4 \uC548 \uD558\uB294 \uC2DC\uAC04\uB3C4 \uD544\uC694\uD568.",
    \uADE0\uD615: "\uBA3C\uC800 \uC5F0\uB77D\uD558\uB294 \uCABD\uC774 \uC774\uAE40. \uAE30\uB2E4\uB9AC\uBA74 \uAD00\uACC4\uAC00 \uC2DD\uC74C."
  };
  var ratioOf = (n, total) => Math.round(n / (total || 1) * 100);
  function workKey(g) {
    const top = Math.max(...GOD_GROUPS.map((k) => g[k]));
    if (top < 2) return "\uADE0\uD615";
    return GOD_GROUPS.find((k) => g[k] === top);
  }
  function moneyKey(g) {
    if (g.\uC7AC\uC131 >= 2) return "\uC7AC\uC131";
    if (g.\uC2DD\uC0C1 >= 1 && g.\uC7AC\uC131 >= 1) return "\uC2DD\uC0C1";
    if (g.\uBE44\uAC81 >= 3) return "\uBE44\uAC81";
    if (g.\uC778\uC131 >= 2) return "\uC778\uC131";
    if (g.\uAD00\uC131 >= 2) return "\uAD00\uC131";
    return "\uADE0\uD615";
  }
  function loveKey(g, gender) {
    const spouse = gender === "M" ? "\uC7AC\uC131" : "\uAD00\uC131";
    if (g[spouse] >= 2) return spouse;
    if (g.\uC2DD\uC0C1 >= 2) return "\uC2DD\uC0C1";
    if (g.\uC778\uC131 >= 2) return "\uC778\uC131";
    if (g.\uBE44\uAC81 >= 2) return "\uBE44\uAC81";
    return "\uADE0\uD615";
  }
  function peopleKey(g) {
    if (g.\uBE44\uAC81 >= 3) return "\uBE44\uAC81";
    if (g.\uC2DD\uC0C1 >= 2) return "\uC2DD\uC0C1";
    if (g.\uC778\uC131 >= 2) return "\uC778\uC131";
    if (g.\uAD00\uC131 >= 2) return "\uAD00\uC131";
    if (g.\uC7AC\uC131 >= 2) return "\uC7AC\uC131";
    return "\uADE0\uD615";
  }
  function buildSajuDetail(me, flow) {
    var _a;
    const el = me.dayElement || "\uBAA9";
    const stem = me.dayStem || "\uAC11";
    const stemImg = STEM_IMAGE[stem] || STEM_IMAGE.\uAC11;
    const total = me.godTotal || 7;
    const g = me.godCount || { \uBE44\uAC81: 0, \uC2DD\uC0C1: 0, \uC7AC\uC131: 0, \uAD00\uC131: 0, \uC778\uC131: 0 };
    const pillars = (me.pillarsDetail || []).map((p) => {
      const s = STEM_IMAGE[p.stem] || {};
      const b = BRANCH_IMAGE[p.branch] || {};
      return {
        key: p.key,
        label: p.label,
        stem: p.stem,
        branch: p.branch,
        stemHanja: s.hanja || "",
        branchHanja: b.hanja || "",
        stemImage: s.image || "",
        branchImage: b.image || "",
        stemElement: p.stemElement,
        branchElement: p.branchElement,
        stemGod: p.stemGod,
        branchGod: p.branchGod,
        isDay: p.key === "day"
      };
    });
    const PILLAR_KEYS = ["year", "month", "day", "hour"];
    const byKey = Object.fromEntries(pillars.map((p) => [p.key, p]));
    const panels = {};
    PILLAR_KEYS.forEach((key) => {
      const pos = PILLAR_POSITION[key];
      const p = byKey[key];
      if (!pos) return;
      if (!p) {
        panels[key] = { key, label: pos.label, stage: pos.stage, lead: pos.lead, empty: true, rows: [] };
        return;
      }
      const rows = [];
      if (key === "day") {
        const self = DAY_STEM_SELF[p.stem] || DAY_STEM_SELF.\uAC11;
        rows.push({
          tag: "\uC704 \uAE00\uC790",
          name: "\uC77C\uAC04 \xB7 \uB098 \uBCF8\uC778",
          plain: self.plain,
          desc: `${p.stem} \xB7 ${(STEM_IMAGE[p.stem] || {}).image || ""}`,
          read: self.read
        });
      } else {
        const god = p.stemGod || tenGod(stem, p.stem);
        const m = TEN_GOD_MEANING[god];
        if (m) {
          rows.push({
            tag: "\uC704 \uAE00\uC790",
            name: god,
            plain: m.plain,
            desc: m.desc,
            read: (TEN_GOD_AT[key] || {})[god] || ""
          });
        }
      }
      const branchGod = p.branchGod;
      const bm = TEN_GOD_MEANING[branchGod];
      if (bm) {
        rows.push({
          tag: key === "day" ? "\uC544\uB798 \uAE00\uC790 \xB7 \uBC30\uC6B0\uC790 \uC790\uB9AC" : "\uC544\uB798 \uAE00\uC790",
          name: branchGod,
          plain: bm.plain,
          desc: bm.desc,
          read: (TEN_GOD_AT[key] || {})[branchGod] || ""
        });
      }
      panels[key] = { key, label: pos.label, stage: pos.stage, lead: pos.lead, empty: false, rows };
    });
    const elementTotal = ELEMENTS.reduce((acc, e) => acc + (me.elementCount[e] || 0), 0) || 1;
    const bars = ELEMENTS.map((e) => ({
      e,
      label: ELEMENT_LABEL[e],
      n: me.elementCount[e] || 0,
      pct: ratioOf(me.elementCount[e] || 0, elementTotal),
      color: ELEMENT_COLOR[e],
      soft: ELEMENT_SOFT[e],
      status: me.elementCount[e] === 0 ? "none" : me.elementCount[e] === 1 ? "thin" : "ok"
    }));
    const strongEl = me.dominant || "\uBAA9";
    const weakEl = me.lacking || "\uC218";
    const zeroEls = ELEMENTS.filter((e) => (me.elementCount[e] || 0) === 0);
    const weakAlso = zeroEls.filter((e) => e !== weakEl).map((e) => ELEMENT_LABEL[e]);
    const godBars = GOD_GROUPS.map((k) => ({
      group: k,
      label: GOD_GROUP_LABEL[k].label,
      short: GOD_GROUP_LABEL[k].short,
      n: g[k],
      pct: ratioOf(g[k], total)
    }));
    const godTop = workKey(g);
    const relationLines = (me.relations || []).map((r) => ({
      type: r.type,
      text: `${r.a}\xB7${r.b} ${RELATION_PLAIN[r.type] || ""}`
    }));
    const hasClash = (me.relations || []).some((r) => ["\uCDA9", "\uD615", "\uD30C", "\uD574"].includes(r.type));
    const hasTie = (me.relations || []).some((r) => ["\uC721\uD569", "\uC0BC\uD569", "\uD569"].includes(r.type));
    const wKey = workKey(g);
    const mKey = moneyKey(g);
    const lKey = loveKey(g, me.gender);
    const pKey = peopleKey(g);
    const workTip = hasClash ? "\uC77C\uD558\uB294 \uC790\uB9AC\uAC00 \uC790\uC8FC \uBC14\uB00C\uB294 \uD3B8\uC784. \uC62E\uAE38 \uB54C\uB9C8\uB2E4 \uBC30\uC6B4 \uAC78 \uC801\uC5B4\uB450\uBA74 \uB2E4\uC74C \uC790\uB9AC\uC5D0\uC11C \uAC12\uC774 \uC624\uB984." : hasTie ? "\uC0AC\uB78C\uC744 \uD1B5\uD574 \uC77C\uC774 \uB4E4\uC5B4\uC624\uB294 \uD3B8\uC784. \uD63C\uC790 \uC900\uBE44\uD558\uAE30\uBCF4\uB2E4 \uBA3C\uC800 \uB9D0 \uAEBC\uB0B4\uB294 \uAC8C \uBE60\uB984." : WORK_TIP[el];
    const loveTip = me.gender === "M" && g.\uC7AC\uC131 === 0 ? "\uD45C\uD604\uC740 \uC11C\uD234\uB7EC\uB3C4 \uD589\uB3D9\uC73C\uB85C \uCC59\uAE30\uB294 \uCABD\uC784. \uB9D0\uBCF4\uB2E4 \uC624\uB798 \uACC1\uC5D0 \uC788\uB294 \uAC8C \uB098\uC758 \uC560\uC815\uC784. \uC0C1\uB300\uAC00 \uADF8\uAC78 \uC54C\uC544\uBCF4\uAC8C \uD3C9\uC18C\uC5D0 \uD55C \uBC88\uC529 \uB9D0\uB85C \uD574\uC8FC\uAE30." : me.gender !== "M" && g.\uAD00\uC131 === 0 ? "\uAC04\uC12D \uC5C6\uC774 \uB0B4 \uC790\uB9AC\uB97C \uC874\uC911\uD574\uC8FC\uB294 \uC0AC\uB78C\uC774 \uB9DE\uC74C. \uAD6C\uC18D\uD558\uB294 \uC21C\uAC04 \uB9C8\uC74C\uC774 \uB2EB\uD798." : hasTie ? "\uACC1\uC5D0 \uC788\uB294 \uC0AC\uB78C\uACFC \uC790\uC5F0\uC2A4\uB7FD\uAC8C \uC774\uC5B4\uC9C0\uB294 \uD3B8\uC784. \uCC98\uC74C \uBCF4\uB294 \uC0AC\uB78C\uBCF4\uB2E4 \uB450\uC138 \uBC88 \uB9CC\uB09C \uC0AC\uB78C\uC774 \uB2F5\uC784." : hasClash ? "\uAC00\uAE4C\uC6CC\uC9C8\uC218\uB85D \uBD80\uB52A\uD788\uAE30 \uC26C\uC6C0. \uAC70\uB9AC\uB97C \uC870\uAE08 \uB450\uB294 \uAC8C \uC624\uD788\uB824 \uC624\uB798 \uAC10." : "\uC88B\uC544\uD558\uB294 \uB9C8\uC74C\uC740 \uB9D0\uB85C \uD574\uC57C \uC804\uB2EC\uB428. \uB208\uCE58\uB85C \uC54C\uC544\uC8FC\uAE38 \uAE30\uB2E4\uB9AC\uBA74 \uB193\uCE68.";
    const areas = [
      { key: "work", title: "\uC77C \xB7 \uCEE4\uB9AC\uC5B4", icon: "bolt", head: AREA_WORK[wKey].head, body: AREA_WORK[wKey].body, tip: workTip },
      { key: "money", title: "\uC7AC\uBB3C \xB7 \uB3C8", icon: "won", head: AREA_MONEY[mKey].head, body: AREA_MONEY[mKey].body, tip: MONEY_TIP[el] },
      { key: "love", title: "\uC5F0\uC560 \xB7 \uC778\uC5F0", icon: "heart", head: AREA_LOVE[lKey].head, body: AREA_LOVE[lKey].body, tip: loveTip },
      { key: "people", title: "\uB300\uC778 \xB7 \uAD00\uACC4", icon: "friends", head: AREA_PEOPLE[pKey].head, body: AREA_PEOPLE[pKey].body, tip: PEOPLE_TIP[pKey] }
    ];
    const packFlow = (piece, pool) => {
      const c = pool[piece.stemGod] || pool.\uC815\uC778;
      const brLine = DAY_BRANCH_FLOW[piece.branchRelation] || DAY_BRANCH_FLOW.\uBB34\uAD00;
      return {
        label: piece.label,
        pillar: piece.pillar,
        stemGod: piece.stemGod,
        element: piece.stemElement,
        head: c.head,
        body: c.body,
        chance: c.chance,
        caution: c.caution,
        branchLine: brLine.line,
        branchGood: brLine.good,
        branchRelation: piece.branchRelation
      };
    };
    return {
      stem,
      stemImage: stemImg.image || "",
      stemVerb: stemImg.verb || "",
      stemHanja: stemImg.hanja || "",
      dayPoint: `${stemImg.verb || ""} ${stemImg.image || ""}`.trim(),
      dayElement: el,
      dayElementLabel: ELEMENT_LABEL[el] || el,
      pillars,
      panels,
      hasHour: Boolean(me.time),
      bars,
      strong: { e: strongEl, label: ELEMENT_LABEL[strongEl], text: ELEMENT_TRAIT[strongEl].strong },
      weak: {
        e: weakEl,
        label: ELEMENT_LABEL[weakEl],
        text: ELEMENT_TRAIT[weakEl].lack,
        fills: ELEMENT_TRAIT[weakEl].fills,
        also: weakAlso
      },
      godBars,
      godTop,
      godTopLabel: ((_a = GOD_GROUP_LABEL[godTop]) == null ? void 0 : _a.label) || "\uADE0\uD615",
      relations: relationLines,
      areas,
      year: packFlow(flow.year, YEAR_FLOW),
      month: packFlow(flow.month, MONTH_FLOW)
    };
  }

  // src/content/todayHub.js
  var HUB_LINE = {
    in: [
      "\uC624\uB298\uC740 \uBC1B\uB294 \uCABD\uC774 \uC774\uB4DD. \uBBF8\uB904\uB454 \uBD80\uD0C1 \uD558\uB098\uB294 \uC624\uB298 \uAEBC\uB0B4\uAE30.",
      "\uC2DC\uD0A4\uC9C0 \uC54A\uC544\uB3C4 \uAD74\uB7EC\uAC00\uB294 \uB0A0. \uC815\uB9AC\uD574\uB454 \uAC83 \uD558\uB098\uB9CC \uB05D\uB0B4\uAE30."
    ],
    out: [
      "\uC624\uB298\uC740 \uB0B4 \uD798\uC774 \uBC16\uC73C\uB85C \uB098\uAC10. \uB2E4 \uD574\uC8FC\uC9C0 \uB9D0\uACE0 \uD558\uB098\uB294 \uB0B4 \uBAAB\uC73C\uB85C.",
      "\uC6C0\uC9C1\uC774\uBA74 \uB418\uB294\uB370 \uB0A8 \uCC59\uAE30\uB2E4 \uC9C0\uCE68. \uC911\uAC04\uC5D0 \uD55C \uBC88 \uB04A\uC5B4 \uC26C\uAE30."
    ],
    same: [
      "\uC624\uB298\uC740 \uD798 \uBE7C\uB3C4 \uB428. \uD558\uB358 \uC21C\uC11C\uB300\uB85C \uAC00\uBA74 \uC54C\uC544\uC11C \uAD74\uB7EC\uAC10.",
      "\uD06C\uAC8C \uBC8C\uC774\uC9C0 \uB9D0\uACE0 \uD558\uB098\uB9CC \uB9C8\uBB34\uB9AC. \uADF8\uAC8C \uC81C\uC77C \uB0A8\uC74C."
    ],
    press: [
      "\uC624\uB298\uC740 \uB9D0 \uC904\uC774\uACE0 \uACB0\uC815 \uBBF8\uB8E8\uAE30. \uB2F5\uC7A5\uC740 \uD55C \uBC15\uC790 \uB4A4\uC5D0.",
      "\uC608\uBBFC\uD574\uC9C0\uB294 \uB0A0. \uB9DE\uBC1B\uC9C0 \uB9D0\uACE0 \uD55C \uBC88 \uB450\uACE0 \uBCF4\uAE30."
    ],
    push: [
      "\uC624\uB298\uC740 \uD55C \uAC1C\uB9CC \uACE8\uB77C \uB05D\uAE4C\uC9C0 \uBC00\uAE30. \uC5EC\uB7EC \uAC1C\uB294 \uB2E4 \uBC18\uCBE4 \uBA48\uCDA4.",
      "\uB0B4\uAC00 \uBC29\uD5A5\uC744 \uC7A1\uC544\uC57C \uD480\uB9BC. \uC560\uB9E4\uD558\uAC8C \uB0A8\uC740 \uD558\uB098 \uC9C0\uAE08 \uC815\uB9AC."
    ]
  };
  var HUB_DECISION = {
    in: {
      code: "O",
      label: "\uBC00\uC5B4\uB3C4 \uB428",
      lines: [
        "\uC624\uB298 \uACB0\uC815\uC740 \uADF8 \uC790\uB9AC\uC5D0\uC11C. \uD750\uB984\uC774 \uB0B4 \uD3B8\uC774\uB77C \uBC00\uBA74 \uBD99\uC74C.",
        "\uBD80\uD0C1\xB7\uC5F0\uB77D\xB7\uACC4\uC57D \uB2E4 \uAEBC\uB0B4\uB3C4 \uB428. \uC870\uAC74\uB9CC \uD55C \uBC88 \uD655\uC778\uD558\uAE30."
      ]
    },
    out: {
      code: "\u25B3",
      label: "\uBC18\uB9CC \uBC00\uAE30",
      lines: [
        "\uACB0\uC815\uC740 \uB418\uB294\uB370 \uB0B4\uAC00 \uB2E4 \uC9CA\uC5B4\uC9D0. \uC870\uAC74 \uD558\uB098\uB294 \uB0B4 \uCABD\uC73C\uB85C.",
        "\uBC00\uBA74 \uB418\uB294\uB370 \uB0A8\uB294 \uAC8C \uC801\uC74C. \uB0B4 \uBAAB\uC744 \uBA3C\uC800 \uCC59\uAE30\uACE0 \uB9D0\uD558\uAE30."
      ]
    },
    same: {
      code: "\u25B3",
      label: "\uADF8\uB300\uB85C \uAC00\uAE30",
      lines: [
        "\uD070 \uACB0\uC815\uC740 \uAD73\uC774. \uD558\uB358 \uAC78 \uB9C8\uBB34\uB9AC\uD558\uB294 \uCABD\uC774 \uB0A8\uC74C.",
        "\uC0C8\uB85C \uC815\uD558\uAE30\uBCF4\uB2E4 \uD655\uC778\uD558\uACE0 \uB118\uAE30\uAE30. \uC2E4\uC218\uB9CC \uC548 \uD558\uBA74 \uB428."
      ]
    },
    press: {
      code: "X",
      label: "\uC624\uB298\uC740 \uC811\uAE30",
      lines: [
        "\uC911\uC694\uD55C \uACB0\uC815\xB7\uACC4\uC57D\uC740 \uB0B4\uC77C\uB85C. \uC624\uB298 \uB0B4\uB9AC\uBA74 \uB4A4\uC5D0 \uD6C4\uD68C\uD568.",
        "\uC9C0\uAE08\uC740 \uBC00\uC9C0 \uB9D0\uACE0 \uD558\uB8E8 \uB450\uAE30. \uAE09\uD55C \uBD88 \uD558\uB098\uB9CC \uB044\uAE30."
      ]
    },
    push: {
      code: "\u25B3",
      label: "\uD558\uB098\uB9CC \uBC00\uAE30",
      lines: [
        "\uC5EC\uB7EC \uAC1C \uB9D0\uACE0 \uD558\uB098\uB9CC. \uC624\uB298\uC740 \uACE0\uB974\uB294 \uAC8C \uBC18\uC784.",
        "\uBC29\uD5A5\uC740 \uB0B4\uAC00 \uC7A1\uB418, \uC870\uAC74\uC740 \uAE00\uB85C \uB0A8\uAE30\uAE30."
      ]
    }
  };
  var HUB_MISTAKE = {
    in: ["\uBC1B\uC740 \uD638\uC758 \uC0AC\uC591\uD558\uAE30", "\uD63C\uC790 \uB2E4 \uD558\uB824 \uB4E4\uAE30"],
    out: ["\uB0A8 \uC77C \uB2E4 \uB5A0\uB9E1\uAE30", "\uD53C\uACE4\uD55C \uB0A0 \uC57D\uC18D \uC7A1\uAE30"],
    same: ["\uB0A8\uACFC \uBE44\uAD50\uD558\uAE30", "\uAD73\uC774 \uC0C8\uB85C \uBC8C\uC774\uAE30"],
    press: ["\uD765\uBD84\uD55C \uCC44\uB85C \uACB0\uC81C\uD558\uAE30", "\uADF8 \uC790\uB9AC\uC5D0\uC11C \uBC18\uBC15\uD558\uAE30"],
    push: ["\uB9D0\uB85C \uC774\uAE30\uB824 \uB4E4\uAE30", "\uC870\uAC74\uC744 \uB9D0\uB85C\uB9CC \uB118\uAE30\uAE30"]
  };
  var HUB_MOVE = {
    in: ["\uBBF8\uB904\uB454 \uBD80\uD0C1 \uD558\uB098 \uAEBC\uB0B4\uAE30", "\uBC1B\uC744 \uB3C8 \uD55C \uBC88 \uBB3C\uC5B4\uBCF4\uAE30"],
    out: ["\uB0B4 \uBAAB \uD558\uB098 \uB0A8\uACA8\uB450\uAE30", "\uC81C\uC77C \uBB34\uAC70\uC6B4 \uAC83 \uD558\uB098\uB9CC \uB05D\uB0B4\uAE30"],
    same: ["\uD558\uB358 \uC77C \uD558\uB098 \uB9C8\uBB34\uB9AC\uD558\uAE30", "\uAD6C\uB3C5 \uD558\uB098 \uC815\uB9AC\uD558\uAE30"],
    press: ["\uB2F5\uC7A5 \uD55C \uBC15\uC790 \uB2A6\uAC8C \uBCF4\uB0B4\uAE30", "\uAE09\uD55C \uBD88 \uD558\uB098\uB9CC \uB044\uACE0 \uD1F4\uADFC"],
    push: ["\uC560\uB9E4\uD558\uAC8C \uB0A8\uC740 \uC77C \uD558\uB098 \uC815\uB9AC", "\uACB0\uB860\uB9CC \uC9E7\uAC8C \uB9D0\uD558\uACE0 \uB118\uAE30\uAE30"]
  };
  var WEEK_POS = [
    "\uC774\uBC88 \uC8FC \uB9C8\uC9C0\uB9C9 \uB0A0. \uC624\uB298\uC740 \uCC44\uC6B0\uAE30\uBCF4\uB2E4 \uC815\uB9AC\uD574\uC11C \uC8FC\uB97C \uB2EB\uB294 \uCABD\uC774 \uD3B8\uD568.",
    "\uC774\uBC88 \uC8FC \uCCAB\uB0A0. \uBB58 \uBC00\uACE0 \uBB58 \uBC84\uB9B4\uC9C0 \uC624\uB298 \uC815\uD558\uBA74 \uD55C \uC8FC\uAC00 \uAC00\uBCBC\uC6CC\uC9D0.",
    "\uC8FC \uCD08\uBC18, \uD798\uC774 \uC544\uC9C1 \uB0A8\uC544 \uC788\uB294 \uB0A0. \uBB34\uAC70\uC6B4 \uAC83 \uD558\uB098\uB97C \uC9C0\uAE08 \uCE58\uBA74 \uB4A4\uAC00 \uD3B8\uD568.",
    "\uC8FC \uC911\uAC04 \uACE0\uBE44. \uC5EC\uAE30\uC11C \uD55C \uBC88 \uC228 \uACE0\uB974\uBA74 \uB0A8\uC740 \uC0AC\uD758\uC774 \uB2E4\uB984.",
    "\uC8FC \uD6C4\uBC18\uC73C\uB85C \uB118\uC5B4\uAC00\uB294 \uB0A0. \uC18D\uB3C4\uAC00 \uBD99\uC73C\uB2C8 \uBBF8\uB904\uB454 \uC5F0\uB77D\uC744 \uC624\uB298.",
    "\uC8FC \uB9C8\uBB34\uB9AC. \uC0C8\uB85C \uBC8C\uC774\uC9C0 \uB9D0\uACE0 \uB05D\uB0BC \uAC83\uB9CC \uB05D\uB0B4\uAE30.",
    "\uC8FC\uB9D0 \uCCAB\uB0A0. \uC77C \uC598\uAE30\uB294 \uC7A0\uAE50 \uB0B4\uB824\uB193\uACE0 \uBAB8\uBD80\uD130 \uCC59\uAE30\uAE30."
  ];
  var WEEK_TAIL = {
    in: [
      "\uC8FC \uD750\uB984\uB3C4 \uB0B4 \uCABD\uC73C\uB85C \uAE30\uC6B8\uC5B4 \uC788\uC5B4\uC11C \uC624\uB298 \uBC8C\uC778 \uC77C\uC774 \uB2E4\uC74C \uB0A0\uAE4C\uC9C0 \uB530\uB77C\uC634.",
      "\uC774\uBC88 \uC8FC \uB0A8\uC740 \uB0A0 \uC911\uC5D0 \uC624\uB298 \uC190\uC774 \uC81C\uC77C \uC798 \uBD99\uC74C. \uBBF8\uB8E8\uC9C0 \uB9D0\uAE30."
    ],
    out: [
      "\uC8FC \uC911\uBC18\uC73C\uB85C \uAC08\uC218\uB85D \uB0B4\uAC00 \uC9C0\uCCD0 \uC788\uC5B4\uC11C \uC624\uB298\uC740 \uB0A8\uB294 \uD798\uC744 \uB0A8\uACA8\uB450\uB294 \uAC8C \uC911\uC694\uD568.",
      "\uC774\uBC88 \uC8FC\uB294 \uB0B4\uAC00 \uAD74\uB9AC\uB294 \uCABD. \uC624\uB298 \uB2E4 \uC368\uBC84\uB9AC\uBA74 \uBAA9\uC694\uC77C\uC774 \uD798\uB4E6."
    ],
    same: [
      "\uC8FC \uD750\uB984\uB3C4 \uD3C9\uC774\uD574\uC11C \uC624\uB298 \uD06C\uAC8C \uBC14\uAFB8\uC9C0 \uB9D0\uACE0 \uADF8\uB300\uB85C \uAC00\uB294 \uAC8C \uB9DE\uC74C.",
      "\uC774\uBC88 \uC8FC\uB294 \uD06C\uAC8C \uD280\uB294 \uB0A0\uC774 \uC5C6\uC74C. \uC624\uB298 \uBB34\uB09C\uD558\uAC8C \uB118\uAE30\uBA74 \uB428."
    ],
    press: [
      "\uC774\uBC88 \uC8FC \uC911\uAC04\uC5D0 \uD55C \uBC88 \uB20C\uB9AC\uB294 \uAD6C\uAC04\uC774 \uC788\uC74C. \uC624\uB298\uC774 \uADF8\uB0A0\uC774\uB2C8 \uD798 \uBE7C\uACE0 \uAC00\uAE30.",
      "\uC8FC \uD750\uB984\uC774 \uBB34\uAC70\uC6C0. \uC624\uB298 \uBC84\uD2F0\uBA74 \uB4A4\uAC00 \uD480\uB9BC."
    ],
    push: [
      "\uC774\uBC88 \uC8FC\uB294 \uB0B4\uAC00 \uBC00\uC5B4\uC57C \uAD74\uB7EC\uAC10. \uC624\uB298 \uD558\uB098\uB9CC \uBC00\uC5B4\uB450\uBA74 \uB098\uBA38\uC9C0\uAC00 \uB530\uB77C\uC634.",
      "\uC8FC \uD750\uB984\uC774 \uB0B4 \uC190\uC5D0 \uB2EC\uB824 \uC788\uC74C. \uC624\uB298 \uBC29\uD5A5\uB9CC \uC7A1\uC73C\uBA74 \uB428."
    ]
  };
  var HUB_TIME = {
    in: {
      morning: [
        "\uC624\uC804\uC774 \uC81C\uC77C \uAE68\uB057\uD568. \uBB34\uAC70\uC6B4 \uAC83 \uD558\uB098\uB97C \uC5EC\uAE30\uC11C \uCE58\uC6B0\uAE30.",
        "\uC624\uC804\uC5D0 \uC5F0\uB77D \uD558\uB098. \uBA3C\uC800 \uAEBC\uB0B4\uB294 \uCABD\uC774 \uC720\uB9AC\uD568."
      ],
      afternoon: [
        "\uC624\uD6C4\uC5D4 \uBC1B\uC740 \uAC78 \uC815\uB9AC\uD558\uB294 \uC2DC\uAC04. \uC0C8\uB85C \uBC8C\uC774\uBA74 \uC800\uB141\uC774 \uC0B0\uB9CC\uD574\uC9D0.",
        "\uC624\uD6C4\uC5D4 \uC0AC\uB78C\uD55C\uD14C \uAE30\uB300\uB3C4 \uB428. \uD63C\uC790 \uBD99\uC7A1\uACE0 \uC788\uC73C\uBA74 \uB2A6\uC5B4\uC9D0."
      ],
      night: [
        "\uBC24\uC5D4 \uC695\uC2EC\uB0B4\uC9C0 \uB9D0\uACE0 \uB9C8\uBB34\uB9AC\uB9CC. \uB0B4\uC77C \uD560 \uC77C \uD55C \uC904 \uC801\uACE0 \uB044\uAE30.",
        "\uBC24\uC5D0 \uD558\uB098 \uB354 \uD558\uB824\uB2E4 \uD558\uB8E8\uAC00 \uAE38\uC5B4\uC9D0. \uC624\uB298\uC740 \uC5EC\uAE30\uC11C \uC811\uAE30."
      ]
    },
    out: {
      morning: [
        "\uC624\uC804\uC5D0 \uC81C\uC77C \uBB34\uAC70\uC6B4 \uAC83 \uD558\uB098. \uC774\uAC78 \uB05D\uB0B4\uBA74 \uD558\uB8E8\uAC00 \uBC18\uC740 \uB05D\uB0A8.",
        "\uC624\uC804\uC5D4 \uD63C\uC790 \uD558\uB294 \uC77C\uBD80\uD130. \uC0AC\uB78C \uB9CC\uB098\uBA74 \uD798\uC774 \uBA3C\uC800 \uB098\uAC10."
      ],
      afternoon: [
        "\uC624\uD6C4\uC5D4 \uC124\uBA85\uD560 \uC77C\uC774 \uBAB0\uB9BC. \uB9D0\uB85C \uB2E4 \uD558\uC9C0 \uB9D0\uACE0 \uD55C \uC7A5\uC73C\uB85C \uBCF4\uC5EC\uC8FC\uAE30.",
        "\uC624\uD6C4\uC5D4 \uC9DC\uC99D\uC774 \uC62C\uB77C\uC624\uAE30 \uC26C\uC6C0. \uB2F5\uC7A5\uC740 \uD55C \uBC15\uC790 \uB450\uACE0."
      ],
      night: [
        "\uBC24\uC5D4 \uD145 \uBE54. \uC57D\uC18D\uC744 \uC7A1\uC558\uB2E4\uBA74 \uC77C\uCC0D \uBE60\uC9C0\uACE0, \uC548 \uC7A1\uC558\uC73C\uBA74 \uC9D1\uC5D0 \uC788\uAE30.",
        "\uBC24\uC5D0 \uB0A8 \uCC59\uAE30\uBA74 \uB098\uB9CC \uC190\uD574. \uC624\uB298\uC740 \uB0B4 \uAC83\uBD80\uD130 \uCC59\uAE30\uAE30."
      ]
    },
    same: {
      morning: [
        "\uC624\uC804\uC740 \uD3C9\uC18C\uB300\uB85C. \uC21C\uC11C \uBC14\uAFB8\uBA74 \uC190\uC774 \uB180\uC74C.",
        "\uC624\uC804\uC5D0 \uD574\uC57C \uD560 \uAC83 \uD558\uB098\uB9CC \uC815\uD574\uB450\uBA74 \uB098\uBA38\uC9C0\uB294 \uB530\uB77C\uC634."
      ],
      afternoon: [
        "\uC624\uD6C4\uC5D4 \uD655\uC778\uD558\uB294 \uC2DC\uAC04. \uC0C8\uB85C \uC2DC\uC791\uD558\uAE30\uC5D4 \uB2A6\uC74C.",
        "\uC624\uD6C4\uC5D0 \uC2E4\uC218 \uD558\uB098\uB9CC \uB9C9\uC73C\uBA74 \uC624\uB298\uC740 \uC774\uB4DD."
      ],
      night: [
        "\uBC24\uC5D4 \uAC00\uBCCD\uAC8C. \uD070 \uC598\uAE30\uB294 \uB0B4\uC77C\uB85C.",
        "\uBC24\uC5D0 \uC815\uB9AC \uD558\uB098\uB9CC \uD558\uACE0 \uC77C\uCC0D \uB044\uAE30."
      ]
    },
    press: {
      morning: [
        "\uC624\uC804\uC5D4 \uB9D0\uC218 \uC904\uC774\uAE30. \uC544\uC9C1 \uC544\uBB34 \uC77C\uB3C4 \uC548 \uD130\uC84C\uC744 \uB54C \uC870\uC6A9\uD55C \uAC8C \uB0AB\uB2E4.",
        "\uC624\uC804\uC5D0 \uC608\uBBFC\uD55C \uC598\uAE30\uB294 \uAEBC\uB0B4\uC9C0 \uC54A\uAE30."
      ],
      afternoon: [
        "\uC624\uD6C4\uC5D4 \uAC10\uC815\uC774 \uC62C\uB77C\uC634. \uD68C\uC758\uC5D0\uC11C \uC989\uC11D \uBC18\uBC15 \uC0BC\uAC00\uAE30.",
        "\uC624\uD6C4\uC5D4 \uACB0\uB860\uBD80\uD130 \uB9D0\uD558\uC9C0 \uB9D0\uACE0 \uD55C \uBC88 \uBB3C\uC5B4\uBCF4\uAE30."
      ],
      night: [
        "\uBC24\uC5D4 \uC0AC\uB78C \uB9CE\uC740 \uC790\uB9AC \uD53C\uD558\uAE30. \uB9D0 \uD55C\uB9C8\uB514\uAC00 \uB2E4\uC74C \uB0A0\uAE4C\uC9C0 \uAC10.",
        "\uBC24\uC5D0 \uC220\uC790\uB9AC \uC7A1\uC73C\uBA74 \uB9D0\uC774 \uC138\uAC8C \uB098\uAC10. \uC624\uB298\uC740 \uD55C \uC794\uC73C\uB85C \uB05D\uB0B4\uAE30."
      ]
    },
    push: {
      morning: [
        "\uC624\uC804\uC5D0 \uBC29\uD5A5\uBD80\uD130 \uC815\uD558\uAE30. \uBB58 \uBC00\uC9C0 \uC815\uD558\uBA74 \uC624\uD6C4\uAC00 \uD3B8\uD568.",
        "\uC624\uC804\uC5D4 \uBBF8\uB904\uB454 \uC77C \uD558\uB098\uB97C \uAEBC\uB0B4\uB193\uAE30. \uC800\uB141\uC5D4 \uC190 \uC548 \uB310."
      ],
      afternoon: [
        "\uC624\uD6C4\uC5D4 \uBC00\uC5B4\uBD99\uC774\uB294 \uC2DC\uAC04. \uD55C \uAC1C\uB9CC \uACE8\uB77C \uB05D\uAE4C\uC9C0.",
        "\uC624\uD6C4\uC5D0 \uC870\uAC74 \uC598\uAE30 \uB098\uC624\uBA74 \uADF8 \uC790\uB9AC\uC5D0\uC11C \uC815\uB9AC\uD558\uAE30."
      ],
      night: [
        "\uBC24\uC5D4 \uB2E4\uC74C \uB0A0 \uC21C\uC11C\uB9CC \uC815\uD558\uACE0 \uB044\uAE30.",
        "\uBC24\uC5D0 \uD558\uB098 \uB354 \uBD99\uC7A1\uC73C\uBA74 \uB0B4\uC77C\uC774 \uBC00\uB9BC. \uC624\uB298\uC740 \uC811\uAE30."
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
      "\uADF8 \uC2DC\uAC04\uC5D0 \uBD80\uD0C1\xB7\uC5F0\uB77D \uBA3C\uC800 \uD558\uAE30. \uC624\uB298\uC740 \uBA3C\uC800 \uAEBC\uB0B4\uB294 \uCABD\uC774 \uC774\uAE40.",
      "\uADF8 \uC2DC\uAC04\uC5D0 \uC81C\uC77C \uBB34\uAC70\uC6B4 \uAC83 \uD558\uB098. \uC9D1\uC911\uC774 \uC81C\uC77C \uC798 \uBD99\uC74C."
    ],
    out: [
      "\uADF8 \uC2DC\uAC04\uC5D4 \uD63C\uC790 \uD558\uB294 \uC77C. \uC0AC\uB78C \uB9CC\uB098\uBA74 \uD798\uC774 \uC0C8\uC5B4 \uB098\uAC10.",
      "\uADF8 \uC2DC\uAC04\uC5D0 \uD558\uB098\uB9CC \uB05D\uB0B4\uAE30. \uC695\uC2EC\uB0B4\uBA74 \uB2E4\uC74C\uC774 \uC548 \uBD99\uC74C."
    ],
    same: [
      "\uADF8 \uC2DC\uAC04\uC5D0 \uD558\uB358 \uC77C \uB9C8\uBB34\uB9AC. \uC0C8\uB85C \uC2DC\uC791\uD558\uBA74 \uB298\uC5B4\uC9D0.",
      "\uADF8 \uC2DC\uAC04\uC5D0 \uD655\uC778 \uD558\uB098. \uC2E4\uC218 \uB9C9\uAE30\uC5D4 \uC774\uB54C\uAC00 \uC81C\uC77C \uC88B\uC74C."
    ],
    press: [
      "\uADF8 \uC2DC\uAC04\uC5D4 \uACB0\uC815\uD558\uC9C0 \uB9D0\uACE0 \uC815\uB9AC\uB9CC.",
      "\uADF8 \uC2DC\uAC04\uC5D0 \uB2F5\uC7A5 \uD55C \uBC88. \uADF8 \uC804\uC5D4 \uBCF4\uB0B4\uC9C0 \uC54A\uAE30."
    ],
    push: [
      "\uADF8 \uC2DC\uAC04\uC5D0 \uBC00\uC5B4\uC57C \uD560 \uD558\uB098\uB97C \uBD99\uC7A1\uAE30.",
      "\uADF8 \uC2DC\uAC04\uC5D0 \uC870\uAC74\xB7\uC77C\uC815 \uC815\uB9AC. \uB9D0\uB85C\uB9CC \uB118\uAE30\uBA74 \uC0C8\uAE30 \uC26C\uC6C0."
    ]
  };
  var TOMORROW = {
    in: [
      "\uB0B4\uC77C\uC740 \uAE30\uC6B4\uC774 \uB354 \uB4E4\uC5B4\uC634. \uC624\uB298 \uBBF8\uB8EC \uBD80\uD0C1\uC740 \uB0B4\uC77C\uC774 \uB354 \uC798 \uBC1B\uC544\uC9D0.",
      "\uB0B4\uC77C\uC740 \uD750\uB984\uC774 \uB0B4 \uCABD. \uC624\uB298 \uBC8C\uC778 \uAC78 \uB0B4\uC77C \uB9C8\uBB34\uB9AC\uD558\uBA74 \uC88B\uC74C."
    ],
    out: [
      "\uB0B4\uC77C\uC740 \uB0B4 \uD798\uC774 \uB354 \uB098\uAC10. \uC57D\uC18D\uC740 \uD558\uB098\uB9CC \uC7A1\uAE30.",
      "\uB0B4\uC77C\uC740 \uC124\uBA85\uD560 \uC77C\uC774 \uB298\uC5B4\uB0A8. \uC624\uB298 \uC815\uB9AC\uD574\uB450\uBA74 \uB0B4\uC77C \uD3B8\uD568."
    ],
    same: [
      "\uB0B4\uC77C\uC740 \uC624\uB298\uACFC \uBE44\uC2B7\uD568. \uC624\uB298 \uB9C8\uBB34\uB9AC\uD574\uB450\uBA74 \uB0B4\uC77C\uC774 \uADF8\uB0E5 \uC9C0\uB098\uAC10.",
      "\uB0B4\uC77C\uC740 \uBB34\uB09C\uD568. \uC624\uB298 \uC548 \uB05D\uB0B8 \uAC83 \uD558\uB098\uB9CC \uB0B4\uC77C\uB85C \uB118\uAE30\uAE30."
    ],
    press: [
      "\uB0B4\uC77C\uC740 \uB354 \uB20C\uB9BC. \uC911\uC694\uD55C \uACB0\uC815\uC740 \uC624\uB298\uBCF4\uB2E4 \uBAA8\uB808\uAC00 \uB098\uC74C.",
      "\uB0B4\uC77C\uC740 \uC608\uBBFC\uD574\uC9C0\uAE30 \uC26C\uC6C0. \uC624\uB298 \uB9D0\uD574\uB458 \uAC74 \uC624\uB298 \uB9D0\uD558\uAE30."
    ],
    push: [
      "\uB0B4\uC77C\uC740 \uB0B4\uAC00 \uBC00\uC5B4\uC57C \uD568. \uC624\uB298 \uBC29\uD5A5 \uD558\uB098 \uC815\uD574\uB450\uAE30.",
      "\uB0B4\uC77C\uC740 \uC815\uB9AC\uD558\uB294 \uB0A0. \uC624\uB298 \uBBF8\uB8EC \uAC83 \uD558\uB098\uB97C \uB0B4\uC77C\uB85C \uB118\uAE30\uAE30."
    ]
  };
  var WORK_TAIL = {
    in: [
      "\uC77C\uC740 \uC624\uC804\uC5D0 \uBAB0\uC544\uC11C. \uC624\uD6C4\uC5D4 \uD655\uC778\uB9CC \uD574\uB3C4 \uB428.",
      "\uD558\uB098\uB9CC \uACE8\uB77C\uB3C4 \uC798 \uD480\uB9BC. \uB300\uC2E0 \uD63C\uC790 \uD558\uC9C0 \uB9D0\uACE0 \uBB3C\uC5B4\uBCF4\uAE30."
    ],
    out: [
      "\uC77C\uC774 \uBAB0\uB9BC. \uC81C\uC77C \uBB34\uAC70\uC6B4 \uD558\uB098\uB9CC \uB05D\uB0B4\uACE0 \uB098\uBA38\uC9C0\uB294 \uB0B4\uC77C\uB85C.",
      "\uC124\uBA85\uD560 \uC77C\uC774 \uB9CE\uC544\uC9D0. \uD55C \uC7A5\uC73C\uB85C \uC815\uB9AC\uD574\uC11C \uBCF4\uC5EC\uC8FC\uAE30."
    ],
    same: [
      "\uD3C9\uC18C \uC18D\uB3C4\uB300\uB85C. \uC0C8\uB85C \uBC8C\uC774\uC9C0 \uB9D0\uACE0 \uB9C8\uBB34\uB9AC.",
      "\uB208\uC5D0 \uB744\uB294 \uC131\uACFC\uBCF4\uB2E4 \uC2E4\uC218 \uC5C6\uC774 \uAC00\uB294 \uAC8C \uC774\uB4DD."
    ],
    press: [
      "\uD68C\uC758\uC5D0\uC11C \uC989\uC11D \uBC18\uBC15 \uC0BC\uAC00\uAE30. \uB2F5\uC7A5\uC740 \uD55C \uBC15\uC790 \uB450\uACE0.",
      "\uC911\uC694\uD55C \uACB0\uC815\xB7\uACC4\uC57D\uC740 \uB0B4\uC77C\uB85C. \uAE09\uD55C \uBD88 \uD558\uB098\uB9CC \uB044\uAE30."
    ],
    push: [
      "\uCC98\uB9AC\uD560 \uC77C \uD558\uB098\uB9CC \uACE0\uB974\uAE30. \uC5EC\uB7EC \uAC1C\uB294 \uB2E4 \uBC18\uCBE4 \uBA48\uCDA4.",
      "\uB0B4\uAC00 \uBC29\uD5A5\uC744 \uC7A1\uC544\uC57C \uD480\uB9BC. \uC560\uB9E4\uD55C \uC77C \uD558\uB098 \uC9C0\uAE08 \uC815\uB9AC."
    ]
  };
  var WALLET = {
    in: [
      "\uB098\uAC00\uB294 \uB3C8\uBCF4\uB2E4 \uB4E4\uC5B4\uC624\uB294 \uB3C8\uC774 \uBA3C\uC800 \uBCF4\uC774\uB294 \uB0A0. \uC815\uC0B0\xB7\uD658\uAE09 \uD655\uC778.",
      "\uC791\uAC8C\uB77C\uB3C4 \uB4E4\uC5B4\uC624\uB294 \uAE38\uC774 \uC5F4\uB9BC. \uBC1B\uC744 \uB3C8\uC740 \uC624\uB298 \uBB3C\uC5B4\uBCF4\uAE30."
    ],
    out: [
      "\uC4F0\uB294 \uB3C8\uC774 \uB298\uC5B4\uB0A8. \uCE74\uB4DC \uD55C\uB3C4\uBD80\uD130 \uC815\uD574\uB193\uACE0 \uC2DC\uC791.",
      "\uB0A8 \uCC59\uAE30\uB2E4 \uC9C0\uCD9C\uC774 \uC0C8\uAE30 \uC26C\uC6C0. \uC624\uB298\uC740 \uD55C \uBC88\uB9CC \uC0AC\uC8FC\uAE30."
    ],
    same: [
      "\uB4E4\uC5B4\uC628 \uB9CC\uD07C \uB098\uAC10. \uACE0\uC815 \uC9C0\uCD9C \uD55C \uC904\uB9CC \uC810\uAC80.",
      "\uD070 \uACB0\uC815\uBCF4\uB2E4 \uC0DD\uD65C\uBE44 \uC815\uB9AC. \uAD6C\uB3C5 \uD558\uB098\uB9CC \uC815\uB9AC\uD574\uB3C4 \uB0A8\uC74C."
    ],
    press: [
      "\uD070 \uC9C0\uCD9C\uC740 \uD558\uB8E8 \uBBF8\uB8E8\uAE30. \uD765\uBD84\uD574\uC11C \uACB0\uC81C\uD558\uB294 \uAC74 \uC624\uB298 \uD53C\uD558\uAE30.",
      "\uC0C8\uB294 \uB3C8\uC774 \uB208\uC5D0 \uB754. \uACB0\uC81C \uB0B4\uC5ED \uD55C \uBC88 \uD6D1\uC5B4\uBCF4\uAE30."
    ],
    push: [
      "\uC870\uAC74\uC740 \uAF2D \uAE00\uB85C \uB0A8\uAE30\uAE30. \uB9D0\uB85C \uB118\uAE30\uBA74 \uC624\uB298 \uD55C \uAC74\uC740 \uC0D8.",
      "\uBBF8\uB904\uB454 \uC774\uCCB4\xB7\uC815\uC0B0 \uD558\uB098\uB294 \uC624\uB298 \uCC98\uB9AC. \uBBF8\uB8E8\uBA74 \uC78A\uC5B4\uBC84\uB9BC."
    ]
  };
  var FOCUS_METHOD = {
    in: [
      "\uD63C\uC790 \uC870\uC6A9\uD55C \uC790\uB9AC\uBCF4\uB2E4 \uC0AC\uB78C \uC788\uB294 \uCABD. \uBB3C\uC5B4\uBCFC \uC0AC\uB78C \uC606\uC790\uB9AC\uAC00 \uC798 \uB428.",
      "\uCC3D\uAC00 \uC790\uB9AC, \uBC1D\uC740 \uCABD. \uB2F5\uB2F5\uD55C \uC790\uB9AC\uC5D0\uC11C\uB294 \uC0DD\uAC01\uC774 \uC548 \uBD99\uC74C."
    ],
    out: [
      "\uC0AC\uB78C \uB9CE\uC740 \uC790\uB9AC\uB294 \uD53C\uD558\uAE30. \uBB38 \uB2EB\uACE0 \uD55C \uAC1C\uB9CC.",
      "\uC870\uC6A9\uD55C \uAD6C\uC11D, \uC54C\uB9BC \uB044\uACE0. \uB204\uAC00 \uB9D0 \uAC78\uBA74 \uD750\uB984\uC774 \uB04A\uAE40."
    ],
    same: [
      "\uD3C9\uC18C \uC790\uB9AC \uADF8\uB300\uB85C. \uBC14\uAFB8\uBA74 \uC624\uD788\uB824 \uC190\uC774 \uB180\uC74C.",
      "\uCC45\uC0C1\uB9CC \uD55C \uBC88 \uC815\uB9AC\uD558\uACE0 \uADF8\uB300\uB85C. \uC0C8 \uC790\uB9AC\uB294 \uC624\uB298 \uC548 \uB9DE\uC74C."
    ],
    press: [
      "\uBAA8\uB2C8\uD130 \uBC1D\uAE30 \uB0AE\uCD94\uACE0 \uC54C\uB9BC \uB044\uAE30. \uD55C \uAC1C\uB9CC \uB0A8\uAE30\uAE30.",
      "\uC0AC\uB78C \uC5C6\uB294 \uC790\uB9AC. \uB204\uAC00 \uC606\uC5D0 \uC549\uC73C\uBA74 \uD558\uB8E8\uAC00 \uB0A0\uC544\uAC10."
    ],
    push: [
      "\uD560 \uC77C \uD558\uB098\uB9CC \uD654\uBA74\uC5D0 \uB744\uC6B0\uAE30. \uB098\uBA38\uC9C0\uB294 \uB2EB\uC544\uB450\uAE30.",
      "\uC815\uB9AC\uB41C \uCC45\uC0C1. \uBB50\uAC00 \uB0A8\uC558\uB294\uC9C0 \uB208\uC5D0 \uBCF4\uC774\uB294 \uC790\uB9AC\uAC00 \uC88B\uC74C."
    ]
  };
  var DISTRACT = {
    in: [
      "\uC5F0\uB77D\uC774 \uC624\uBA74 \uBC14\uB85C \uB2F5\uD558\uACE0 \uB3CC\uC544\uC624\uAE30. \uBBF8\uB8E8\uBA74 \uBA38\uB9AC\uC5D0 \uB0A8\uC74C.",
      "\uB204\uAC00 \uBB3C\uC5B4\uBCF4\uB294 \uAC83\uC5D0 \uB2F5\uD558\uB2E4\uAC00 \uB0B4 \uC77C\uC774 \uBC00\uB9BC. \uACBD\uACC4 \uB450\uAE30."
    ],
    out: [
      "\uC606\uC5D0\uC11C \uBD80\uD0C1\uD558\uBA74 \uB2E4 \uBC1B\uC544\uC90C. \uC624\uB298\uC740 \uD558\uB098\uB294 \uC548 \uB41C\uB2E4\uACE0 \uB9D0\uD558\uAE30.",
      "\uC0AC\uB78C \uCC59\uAE30\uB2E4 \uC2DC\uAC04\uC774 \uAC10. \uB204\uAC00 \uB9D0 \uAC78\uBA74 5\uBD84\uB9CC."
    ],
    same: [
      "\uBCC4\uC77C \uC5C6\uC774 \uD758\uB7EC\uAC10. \uB300\uC2E0 \uD655\uC778 \uC548 \uD558\uACE0 \uB118\uAE30\uBA74 \uC2E4\uC218\uAC00 \uB0A8\uC74C.",
      "\uC9D1\uC911\uC740 \uB418\uB294\uB370 \uC18D\uB3C4\uAC00 \uC548 \uBD99\uC74C. \uD55C \uAC1C\uB9CC \uC815\uD574\uB450\uAE30."
    ],
    press: [
      "\uC54C\uB9BC \uD558\uB098\uC5D0 \uD558\uB8E8\uAC00 \uD754\uB4E4\uB9BC. \uC624\uC804\uC5D4 \uC54C\uB9BC \uB044\uAE30.",
      "\uC0AC\uC18C\uD55C \uB9D0\uC5D0 \uAC78\uB824\uC11C \uC77C\uC774 \uC548 \uC7A1\uD798. \uBA54\uBAA8\uD574\uB450\uACE0 \uB118\uAE30\uAE30."
    ],
    push: [
      "\uC5EC\uB7EC \uAC1C\uB97C \uB3D9\uC2DC\uC5D0 \uC7A1\uC73C\uBA74 \uB2E4 \uBA48\uCDA4. \uD558\uB098 \uB05D\uB0B4\uACE0 \uB2E4\uC74C.",
      "\uC870\uAC74\uC774 \uC548 \uC815\uD574\uC9C4 \uC77C\uC5D0 \uC2DC\uAC04\uC774 \uAC10. \uC624\uB298\uC740 \uC815\uD558\uACE0 \uC2DC\uC791."
    ]
  };
  var DISTRACT_MBTI = {
    E: "\uB204\uAC00 \uB9D0 \uAC78\uBA74 \uB04A\uAE30\uAE30 \uC26C\uC6C0. \uC774\uC5B4\uD3F0 \uB07C\uACE0 \uD55C \uC2DC\uAC04\uB9CC.",
    I: "\uD63C\uC790 \uC0DD\uAC01\uC774 \uAE38\uC5B4\uC9D0. 10\uBD84 \uD0C0\uC774\uBA38 \uAC78\uACE0 \uC190\uBD80\uD130 \uC6C0\uC9C1\uC774\uAE30.",
    N: "\uBA38\uB9BF\uC18D\uC5D0\uC11C \uB534 \uC0DD\uAC01\uC774 \uBA3C\uC800 \uC2DC\uC791\uB428. \uBA54\uBAA8\uC9C0\uC5D0 \uC801\uC5B4\uB450\uACE0 \uB3CC\uC544\uC624\uAE30.",
    S: "\uB514\uD14C\uC77C \uD558\uB098\uC5D0 \uAC78\uB9AC\uBA74 \uC2DC\uAC04\uC774 \uD1B5\uC9F8\uB85C \uAC10. 5\uBD84\uB9CC \uBCF4\uACE0 \uB118\uAE30\uAE30."
  };
  var GAP_INNER = {
    \uBAA9: "\uC0C8\uB85C \uBC8C\uC774\uACE0 \uBED7\uB294 \uCABD",
    \uD654: "\uB4DC\uB7EC\uB0B4\uACE0 \uB370\uC6B0\uB294 \uCABD",
    \uD1A0: "\uBC84\uD2F0\uACE0 \uC911\uC2EC \uC7A1\uB294 \uCABD",
    \uAE08: "\uC815\uB9AC\uD558\uACE0 \uB04A\uB294 \uCABD",
    \uC218: "\uC77D\uACE0 \uC2A4\uBA70\uB4DC\uB294 \uCABD"
  };
  var GAP_OUTER = {
    E: "\uC6C3\uC73C\uBA74\uC11C \uBA3C\uC800 \uB9D0 \uAC70\uB294 \uC5BC\uAD74",
    I: "\uC870\uC6A9\uD788 \uB4E3\uB294 \uC5BC\uAD74"
  };
  var GAP_TF = {
    T: "\uC18D\uC5D0\uC120 \uC774\uC720\uBD80\uD130 \uB530\uC9C0\uACE0 \uC788\uC74C",
    F: "\uC18D\uC5D0\uC120 \uC11C\uC6B4\uD55C \uC9C0\uC810\uC744 \uC138\uACE0 \uC788\uC74C"
  };
  var GAP_REL = {
    in: [
      '\uADF8\uB798\uC11C \uC624\uB298 "\uAD1C\uCC2E\uB2E4"\uACE0 \uD558\uBA74\uC11C \uC18D\uC73C\uB85C \uACC4\uC0B0\uC774 \uAE38\uC5B4\uC9D0. \uD55C \uBC88\uC740 \uC9C4\uC9DC \uB9C8\uC74C\uC744 \uB9D0\uD574\uBCF4\uAE30.',
      "\uC624\uB298\uC740 \uC6C3\uC73C\uBA74\uC11C \uB118\uAE30\uB294\uB370 \uC18D\uC5D0\uC120 \uC774\uBBF8 \uC815\uB9AC\uAC00 \uB05D\uB098 \uC788\uC74C. \uADF8 \uACB0\uB860\uC744 \uB2A6\uAC8C \uB9D0\uD558\uC9C0 \uB9D0\uAE30."
    ],
    out: [
      '\uC624\uB298\uC740 \uB2E4 \uBC1B\uC544\uC8FC\uB294 \uC5BC\uAD74\uC778\uB370 \uC18D\uC5D0\uC120 "\uC65C \uB098\uB9CC"\uC774 \uC313\uC784. \uD55C \uBC88\uC740 \uC120\uC744 \uB9D0\uD558\uAE30.',
      "\uBC16\uC5D0\uC120 \uCFE8\uD55C\uB370 \uC18D\uC5D0\uC120 \uAE30\uB300\uD558\uACE0 \uC788\uC74C. \uAE30\uB300\uB294 \uB9D0\uB85C \uD574\uC57C \uC804\uB2EC\uB428."
    ],
    same: [
      "\uC624\uB298\uC740 \uAC89\uACFC \uC18D\uC774 \uBE44\uC2B7\uD568. \uB300\uC2E0 \uD45C\uC815\uC774 \uC5C6\uB2E4\uACE0 \uC18D\uB3C4 \uC5C6\uB294 \uAC74 \uC544\uB2D8. \uD55C \uBC88 \uB9D0\uD574\uC8FC\uAE30.",
      "\uC624\uB298\uC740 \uD2F0\uAC00 \uC548 \uB098\uC11C \uC624\uD574\uBC1B\uAE30 \uC26C\uC6C0. \uC9E7\uAC8C\uB77C\uB3C4 \uB9D0\uD574\uB450\uAE30."
    ],
    press: [
      "\uC624\uB298\uC740 \uAC89\uC73C\uB860 \uC870\uC6A9\uD55C\uB370 \uC18D\uC5D0\uC120 \uC774\uBBF8 \uD654\uAC00 \uC313\uC784. \uB9D0\uB85C \uC548 \uD558\uBA74 \uB2E4\uC74C \uB0A0 \uD130\uC9D0.",
      "\uAC89\uC740 \uAD1C\uCC2E\uC740\uB370 \uC18D\uC740 \uC608\uBBFC\uD568. \uC624\uB298\uC740 \uB9D0 \uD55C\uB9C8\uB514\uB97C \uC544\uB07C\uBA74 \uC190\uD574."
    ],
    push: [
      "\uC624\uB298\uC740 \uAC89\uC73C\uB860 \uB2E8\uB2E8\uD55C\uB370 \uC18D\uC5D0\uC120 \uAE34\uC7A5\uD558\uACE0 \uC788\uC74C. \uB2E4 \uC548\uB2E4\uACE0 \uB9D0\uD558\uC9C0 \uB9D0\uAE30.",
      "\uBC16\uC5D0\uC120 \uBC00\uC5B4\uBD99\uC774\uB294\uB370 \uC18D\uC740 \uC870\uC2EC\uC2A4\uB7EC\uC6C0. \uD55C \uBC88 \uBB3C\uC5B4\uBCF4\uBA74 \uD480\uB9BC."
    ]
  };
  var TALK_TONE = {
    in: [
      "\uC9E7\uAC8C \uB358\uC9C0\uACE0 \uBB3C\uC74C\uD45C \uD558\uB098 \uBD99\uC774\uAE30. \uC624\uB298\uC740 \uADF8\uAC8C \uC798 \uBA39\uD798.",
      '"\uB0B4\uAC00 \uC880 \uB3C4\uC640\uC904\uAE4C?" \uD55C\uB9C8\uB514\uAC00 \uC81C\uC77C \uC798 \uBD99\uC74C.'
    ],
    out: [
      "\uACB0\uB860\uBD80\uD130 \uC9E7\uAC8C. \uC124\uBA85\uC774 \uAE38\uBA74 \uC624\uB298\uC740 \uC548 \uC77D\uD798.",
      "\uACE0\uB9D9\uB2E4\uB294 \uB9D0 \uD55C \uBC88. \uC624\uB298\uC740 \uADF8\uAC8C \uC81C\uC77C \uC138\uAC8C \uB4E4\uC5B4\uAC10."
    ],
    same: [
      "\uD3C9\uC18C \uB9D0\uD22C \uADF8\uB300\uB85C. \uAD73\uC774 \uBC14\uAFB8\uBA74 \uC5B4\uC0C9\uD574\uC9D0.",
      "\uB9AC\uC561\uC158 \uD06C\uAC8C. \uC624\uB298\uC740 \uAC00\uBCBC\uC6B4 \uD1A4\uC774 \uC798 \uD1B5\uD568."
    ],
    press: [
      '\uD55C \uBC88 \uBB3C\uC5B4\uBCF4\uACE0 \uB9D0\uD558\uAE30. "\uADF8\uAC70 \uC5B4\uB5BB\uAC8C \uB41C \uAC70\uC57C?"\uBD80\uD130.',
      "\uC774\uBAA8\uC9C0 \uD558\uB098 \uBD99\uC774\uAE30. \uC624\uB298\uC740 \uAE00\uC790\uB9CC \uBCF4\uB0B4\uBA74 \uC138\uAC8C \uC77D\uD798."
    ],
    push: [
      '\uACB0\uB860\uB9CC \uC9E7\uAC8C. "\uC774\uAC74 \uC774\uB807\uAC8C \uD558\uC790"\uB85C \uB05D\uB0B4\uAE30.',
      "\uBD80\uD0C1\uC740 \uD55C \uBC88\uC5D0 \uD558\uB098\uB9CC. \uB450 \uAC1C\uB294 \uC548 \uB4E4\uC5B4\uAC10."
    ]
  };
  var TALK_TF = {
    T: "\uACB0\uB860\uBD80\uD130 \uB9D0\uD574\uB3C4 \uC624\uB298\uC740 \uD1B5\uD568. \uB300\uC2E0 \uD55C \uBC88 \uBB3C\uC5B4\uBCF4\uACE0.",
    F: "\uAC10\uC815 \uD55C \uC904 \uBA3C\uC800 \uBD99\uC774\uBA74 \uAC19\uC740 \uB9D0\uB3C4 \uB2E4\uB974\uAC8C \uB4E4\uC5B4\uAC10."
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
      "\uC624\uB298 \uCF00\uBBF8\uAC00 \uC81C\uC77C \uC798 \uBD99\uB294 \uC0AC\uB78C. \uBA3C\uC800 \uB9D0 \uAC78\uC5B4\uB3C4 \uB428.",
      "\uC624\uB298 \uB300\uD654\uAC00 \uC798 \uD480\uB9AC\uB294 \uCABD. \uC9E7\uAC8C \uC5F0\uB77D\uD574\uBCF4\uAE30."
    ],
    caution: [
      "\uC624\uB298\uC740 \uACB0\uB860\uBD80\uD130 \uB9D0\uD558\uC9C0 \uB9D0\uAE30. \uD55C \uBC88 \uBB3C\uC5B4\uBCF4\uACE0 \uB9D0\uD558\uAE30.",
      "\uC624\uB298 \uB9D0\uC774 \uC5C7\uAC08\uB9AC\uAE30 \uC26C\uC6B4 \uCABD. \uC57D\uC18D\uC740 \uC2DC\uAC04\xB7\uC7A5\uC18C \uD55C \uBC88 \uB354."
    ]
  };
  var ATTRACT = {
    in: [
      "\uB04C\uB9AC\uB294 \uCABD\uC740 \uB9AC\uC561\uC158 \uD070 \uC0AC\uB78C. \uC624\uB298\uC740 \uADF8\uCABD\uC5D0 \uAE30\uBD84\uC774 \uC3E0\uB9BC.",
      "\uB9D0 \uC798\uD558\uACE0 \uC6C3\uAE34 \uCABD\uC5D0 \uB208\uC774 \uAC10. \uC624\uB298\uC740 \uADF8 \uC0AC\uB78C\uC774 \uB2F5\uCC98\uB7FC \uBCF4\uC784."
    ],
    out: [
      "\uB04C\uB9AC\uB294 \uCABD\uC740 \uD798\uB4E4 \uB54C \uC7A1\uC544\uC8FC\uB294 \uC0AC\uB78C. \uC624\uB298\uC740 \uADF8\uCABD\uC5D0 \uAE30\uB300\uACE0 \uC2F6\uC74C.",
      "\uB9D0 \uB9CE\uC740 \uCABD\uBCF4\uB2E4 \uD3B8\uD55C \uCABD\uC5D0 \uB04C\uB9BC. \uC624\uB298\uC740 \uADF8 \uC0AC\uB78C \uC606\uC774 \uB0AB\uB2E4."
    ],
    same: [
      "\uB04C\uB9AC\uB294 \uCABD\uC740 \uCDE8\uD5A5 \uBE44\uC2B7\uD55C \uC0AC\uB78C. \uC624\uB298\uC740 \uB9D0\uC774 \uC798 \uD1B5\uD568.",
      "\uD3B8\uD55C \uC0AC\uB78C\uC774 \uB2F5. \uC0C8\uB85C \uB9CC\uB098\uB294 \uC790\uB9AC\uBCF4\uB2E4 \uC544\uB294 \uC0AC\uB78C\uC774 \uB0AB\uB2E4."
    ],
    press: [
      "\uB04C\uB9AC\uB294 \uCABD\uC740 \uB9D0 \uC548 \uD574\uB3C4 \uC54C\uC544\uC8FC\uB294 \uC0AC\uB78C. \uC624\uB298\uC740 \uADF8 \uC0AC\uB78C\uC5D0\uAC8C \uAE30\uB300\uAE30.",
      "\uC870\uC6A9\uD55C \uC0AC\uB78C\uC774 \uD3B8\uD568. \uC624\uB298\uC740 \uB9D0 \uB9CE\uC740 \uCABD\uC774 \uD53C\uACE4\uD558\uAC8C \uB290\uAEF4\uC9D0."
    ],
    push: [
      "\uB04C\uB9AC\uB294 \uCABD\uC740 \uAC19\uC774 \uACB0\uC815\uD574\uC8FC\uB294 \uC0AC\uB78C. \uC624\uB298\uC740 \uD63C\uC790 \uC815\uD558\uBA74 \uC624\uB798 \uAC78\uB9BC.",
      "\uB2E8\uD638\uD55C \uC0AC\uB78C\uC774 \uB04C\uB9BC. \uC624\uB298\uC740 \uADF8 \uC0AC\uB78C \uB9D0\uC774 \uAE30\uC900\uC774 \uB418\uAE30 \uC26C\uC6C0."
    ]
  };
  var HELPFUL = {
    in: [
      "\uB3C4\uC6C0 \uB418\uB294 \uCABD\uC740 \uC77C\uC744 \uC544\uB294 \uC0AC\uB78C. \uC7A1\uB2F4\uBCF4\uB2E4 \uD655\uC778 \uD55C \uBC88\uC774 \uD558\uB8E8\uB97C \uC0B4\uB9BC.",
      "\uB3C4\uC6C0 \uB418\uB294 \uCABD\uC740 \uC870\uC6A9\uD788 \uCC59\uACA8\uC8FC\uB294 \uC0AC\uB78C. \uC624\uB298\uC740 \uADF8\uCABD \uB9D0\uC744 \uB4E4\uC5B4\uBCF4\uAE30."
    ],
    out: [
      "\uB3C4\uC6C0 \uB418\uB294 \uCABD\uC740 \uB0B4 \uC77C\uC744 \uB300\uC2E0\uD574\uC8FC\uB294 \uC0AC\uB78C\uC774 \uC544\uB2C8\uB77C, \uC548 \uD574\uB3C4 \uB418\uB294 \uC77C\uC744 \uC54C\uB824\uC8FC\uB294 \uC0AC\uB78C.",
      "\uB3C4\uC6C0 \uB418\uB294 \uCABD\uC740 \uC624\uB298 \uBC14\uC05C \uC0AC\uB78C. \uADF8 \uC0AC\uB78C \uC606\uC5D0 \uC788\uC73C\uBA74 \uB0B4 \uC77C\uB3C4 \uC815\uB9AC\uB428."
    ],
    same: [
      "\uB3C4\uC6C0 \uB418\uB294 \uCABD\uC740 \uD604\uC2E4\uC801\uC778 \uC0AC\uB78C. \uC624\uB298\uC740 \uAFC8 \uC598\uAE30\uBCF4\uB2E4 \uC77C\uC815 \uC598\uAE30\uAC00 \uC0B4\uB9BC.",
      "\uB3C4\uC6C0 \uB418\uB294 \uCABD\uC740 \uB9D0 \uC798 \uB4E3\uB294 \uC0AC\uB78C\uC774 \uC544\uB2C8\uB77C, \uD55C \uBC88 \uB354 \uD655\uC778\uD574\uC8FC\uB294 \uC0AC\uB78C."
    ],
    press: [
      "\uB3C4\uC6C0 \uB418\uB294 \uCABD\uC740 \uAC10\uC815 \uB9D0\uACE0 \uC0AC\uC2E4\uC744 \uB9D0\uD574\uC8FC\uB294 \uC0AC\uB78C.",
      "\uB3C4\uC6C0 \uB418\uB294 \uCABD\uC740 \uC624\uB298 \uB098\uB97C \uC548 \uAC74\uB4DC\uB9AC\uB294 \uC0AC\uB78C. \uADF8\uAC8C \uC81C\uC77C \uB3C4\uC6C0."
    ],
    push: [
      "\uB3C4\uC6C0 \uB418\uB294 \uCABD\uC740 \uC870\uAC74\uC744 \uC815\uB9AC\uD574\uC8FC\uB294 \uC0AC\uB78C. \uC624\uB298\uC740 \uADF8 \uC0AC\uB78C\uACFC \uD55C \uBC88 \uC549\uAE30.",
      "\uB3C4\uC6C0 \uB418\uB294 \uCABD\uC740 \uB9D0\uBCF4\uB2E4 \uC77C\uC744 \uD558\uB294 \uC0AC\uB78C. \uC624\uB298\uC740 \uADF8\uCABD\uC744 \uBCF4\uAE30."
    ]
  };
  var HANDLE = {
    in: [
      '"\uADF8\uAC70 \uB098\uC911\uC5D0 \uB2E4\uC2DC \uC598\uAE30\uD558\uC790"\uB85C \uD55C \uBC88 \uB118\uAE30\uAE30. \uC624\uB298\uC740 \uC548 \uBC1B\uC544\uB3C4 \uB428.',
      "\uC6C3\uACE0 \uB118\uAE30\uB418 \uD55C \uBC88\uC740 \uBD84\uBA85\uD788 \uB9D0\uD558\uAE30. \uC624\uB298\uC740 \uADF8\uAC8C \uBA39\uD798."
    ],
    out: [
      '\uB2E4 \uBC1B\uC544\uC8FC\uC9C0 \uB9D0\uACE0 "\uC774\uAC74 \uB0B4\uAC00 \uBABB \uD574" \uD55C\uB9C8\uB514. \uC624\uB298\uC740 \uC120\uC744 \uADF8\uC5B4\uC57C \uD3B8\uD568.',
      "\uD55C \uBC88 \uC228 \uC26C\uACE0 \uB2F5\uD558\uAE30. \uC624\uB298\uC740 \uBC14\uB85C \uBC1B\uC544\uC8FC\uBA74 \uB2E4\uC74C\uC5D0\uB3C4 \uC634."
    ],
    same: [
      '"\uADF8\uB7F4 \uC218 \uC788\uC9C0"\uB85C \uB118\uAE30\uAE30. \uC624\uB298\uC740 \uAD73\uC774 \uB530\uC9C8 \uC77C \uC544\uB2D8.',
      "\uD55C \uBC88 \uC6C3\uACE0 \uB118\uC5B4\uAC00\uAE30. \uC624\uB298\uC740 \uD06C\uAC8C \uB9CC\uB4E4\uBA74 \uC190\uD574."
    ],
    press: [
      '\uD55C \uBC15\uC790 \uC228 \uC26C\uACE0 "\uADF8\uAC74 \uB0B4\uC77C \uB2E4\uC2DC \uC598\uAE30\uD558\uC790". \uC624\uB298 \uB9DE\uBC1B\uC73C\uBA74 \uB450 \uBC30\uB85C \uCEE4\uC9D0.',
      "\uB9D0 \uB300\uC2E0 \uC790\uB9AC \uD53C\uD558\uAE30. \uC624\uB298\uC740 \uD654\uD574\uB3C4 \uBBF8\uB8E8\uB294 \uAC8C \uB098\uC74C."
    ],
    push: [
      '"\uADF8\uAC74 \uC774\uB807\uAC8C \uD558\uC790"\uB85C \uB05D\uB0B4\uAE30. \uAE38\uAC8C \uC124\uBA85\uD558\uBA74 \uC624\uB298\uC740 \uC548 \uBA39\uD798.',
      "\uD55C \uBC88\uC740 \uBD84\uBA85\uD788 \uB9D0\uD558\uACE0 \uB450 \uBC88\uC740 \uC548 \uB9D0\uD558\uAE30. \uADF8\uAC8C \uC624\uB298 \uB2F5."
    ]
  };
  var WORDS = {
    in: [
      '"\uB410\uC5B4, \uB098 \uD63C\uC790 \uD560\uAC8C" \u2014 \uC624\uB298\uC740 \uC774 \uB9D0\uC774 \uC81C\uC77C \uC190\uD574.',
      '"\uBCC4\uAC70 \uC544\uB2C8\uC57C" \u2014 \uBC1B\uC740 \uAC78 \uAE4E\uC544\uB0B4\uB9AC\uB294 \uB9D0. \uC624\uB298\uC740 \uC548 \uD558\uAE30.'
    ],
    out: [
      '"\uB124\uAC00 \uC54C\uC544\uC11C \uD574" \u2014 \uC624\uB298\uC740 \uC774 \uD55C\uB9C8\uB514\uAC00 \uAD00\uACC4\uB97C \uC138\uAC8C \uAE01\uC74C.',
      '"\uB098\uC911\uC5D0 \uD558\uC790" \u2014 \uC624\uB298\uC740 \uADF8 \uB098\uC911\uC774 \uC548 \uC634.'
    ],
    same: [
      '"\uB108\uB294 \uD56D\uC0C1 \uADF8\uB798" \u2014 \uC624\uB298\uC740 \uC774 \uB9D0\uC774 \uAD1C\uD788 \uCEE4\uC9D0.',
      '"\uC544\uBB34\uAC83\uB3C4 \uC544\uB2C8\uC57C" \u2014 \uAD73\uC774 \uB9D0 \uC548 \uD574\uB3C4 \uB428.'
    ],
    press: [
      '"\uC65C \uC774\uC81C \uB9D0\uD574?" \u2014 \uC624\uB298\uC740 \uC774 \uB9D0\uC774 \uC2F8\uC6C0 \uC2DC\uC791 \uBC84\uD2BC\uC784.',
      '"\uADF8\uAC78 \uC65C \uB098\uD55C\uD14C" \u2014 \uC624\uB298\uC740 \uC138\uAC8C \uB4E4\uB9BC. \uD55C \uBC88 \uBB3C\uC5B4\uBCF4\uAE30.'
    ],
    push: [
      '"\uB0B4 \uB9D0\uC774 \uB9DE\uC796\uC544" \u2014 \uC624\uB298\uC740 \uC774\uAE30\uB824\uB294 \uB9D0\uB85C \uB4E4\uB9BC.',
      '"\uC6D0\uB798 \uADF8\uB7F0 \uAC70\uC57C" \u2014 \uC124\uBA85 \uB300\uC2E0 \uB358\uC9C0\uB294 \uB9D0. \uC624\uB298\uC740 \uC548 \uD1B5\uD568.'
    ]
  };
  var CHANCE = {
    in: [
      "\uC5B4\uC81C \uD758\uB824 \uB4E4\uC740 \uC81C\uC548 \uD558\uB098\uAC00 \uB2E4\uC2DC \uB5A0\uC624\uB984. \uADF8 \uC0AC\uB78C\uC5D0\uAC8C \uD55C \uC904 \uB358\uC838\uBCF4\uAE30.",
      "\uBA54\uC77C\xB7\uBB38\uC790 \uD558\uB098\uAC00 \uBB3B\uD600 \uC788\uC74C. \uC624\uB298 \uD655\uC778\uD558\uBA74 \uB3C8\uC774\uB098 \uC77C\uB85C \uC774\uC5B4\uC9D0."
    ],
    out: [
      "\uB204\uAC00 \uB3C4\uC640\uC900\uB2E4\uACE0 \uD588\uB358 \uB9D0, \uC624\uB298 \uB2E4\uC2DC \uAEBC\uB0B4\uBA74 \uC9C4\uC9DC \uB428.",
      "\uB0B4\uAC00 \uBA3C\uC800 \uBB3C\uC5B4\uBCF8 \uC790\uB9AC\uC5D0\uC11C \uAE30\uD68C\uAC00 \uC0DD\uAE40. \uC624\uB298\uC740 \uBB3C\uC5B4\uBCF4\uB294 \uCABD."
    ],
    same: [
      "\uD070 \uAE30\uD68C\uB294 \uC544\uB2D8. \uB300\uC2E0 \uB193\uCE5C \uB2F5\uC7A5 \uD558\uB098\uAC00 \uB2E4\uC2DC \uC634.",
      "\uC624\uB298\uC740 \uC870\uC6A9\uD568. \uB208\uC5D0 \uC548 \uB744\uB294 \uD655\uC778 \uD558\uB098\uAC00 \uB098\uC911\uC5D0 \uC774\uB4DD."
    ],
    press: [
      "\uAE30\uD68C\uCC98\uB7FC \uBCF4\uC774\uB294 \uC81C\uC548\uC740 \uC624\uB298 \uAC70\uB974\uAE30. \uAE09\uD558\uB2E4\uACE0 \uD558\uBA74 \uB354 \uC758\uC2EC.",
      "\uC5F0\uB77D\uC774 \uC624\uBA74 \uBC14\uB85C \uB2F5\uD558\uC9C0 \uB9D0\uACE0 \uD558\uB8E8 \uB450\uAE30. \uC624\uB298\uC740 \uADF8\uAC8C \uC774\uB4DD."
    ],
    push: [
      "\uB0B4\uAC00 \uC815\uB9AC\uD574\uB454 \uAC83\uC774 \uAE30\uD68C\uB85C \uBC14\uB01C. \uBBF8\uB904\uB454 \uC81C\uC548 \uD558\uB098 \uB2E4\uC2DC \uBCF4\uAE30.",
      "\uB204\uAC00 \uBB3C\uC5B4\uBCF4\uBA74 \uC870\uAC74\uBD80\uD130. \uC624\uB298\uC740 \uB9D0\uD558\uB294 \uCABD\uC774 \uC774\uAE40."
    ]
  };
  var ACTIONS = {
    in: ["\uBBF8\uB904\uB454 \uBD80\uD0C1 \uD558\uB098 \uAEBC\uB0B4\uAE30", "\uBC1B\uC744 \uB3C8\xB7\uD658\uAE09 \uD655\uC778\uD558\uAE30", "\uB2F5\uC7A5 \uBBF8\uB8EC \uC0AC\uB78C\uC5D0\uAC8C \uD55C \uC904", "\uB0B4\uC77C \uD560 \uC77C \uD55C \uC904 \uC801\uAE30"],
    out: ["\uC81C\uC77C \uBB34\uAC70\uC6B4 \uC77C \uD558\uB098 \uB05D\uB0B4\uAE30", "\uB0B4 \uBAAB \uD558\uB098 \uB0A8\uACA8\uB450\uAE30", "\uC57D\uC18D \uD558\uB098\uB294 \uC904\uC774\uAE30", "\uBB3C \uD55C \uC794 \uB9C8\uC2DC\uACE0 5\uBD84 \uC26C\uAE30"],
    same: ["\uD558\uB358 \uC77C \uD558\uB098 \uB9C8\uBB34\uB9AC\uD558\uAE30", "\uAD6C\uB3C5 \uD558\uB098 \uC815\uB9AC\uD558\uAE30", "\uACB0\uC81C \uB0B4\uC5ED \uD55C \uBC88 \uBCF4\uAE30", "\uB0B4\uC77C \uC4F8 \uAC83 \uD558\uB098 \uCC59\uACA8\uB450\uAE30"],
    press: ["\uB2F5\uC7A5 \uD55C \uBC15\uC790 \uB2A6\uAC8C \uBCF4\uB0B4\uAE30", "\uD070 \uACB0\uC81C \uD558\uB098 \uBBF8\uB8E8\uAE30", "\uC608\uBBFC\uD55C \uC598\uAE30 \uC624\uB298 \uC548 \uAEBC\uB0B4\uAE30", "\uC7A0\uB4E4\uAE30 \uC804 \uD654\uBA74 10\uBD84 \uB044\uAE30"],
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
    in: "\uBC1B\uB294 \uB0A0\uC774\uB77C \uD3B8\uD55C \uAC78\uB85C. \uB9CE\uC774 \uBA39\uC73C\uBA74 \uC624\uD788\uB824 \uBB34\uAC70\uC6C0.",
    out: "\uAE30\uC6B4\uC774 \uB098\uAC00\uB294 \uB0A0\uC774\uB77C \uB2E8 \uAC70 \uD55C \uC870\uAC01\uC774 \uB3C4\uC6C0.",
    same: "\uD3C9\uC18C \uBA39\uB358 \uAC78\uB85C. \uC0C8\uB85C \uB3C4\uC804\uD558\uBA74 \uC18D\uC774 \uB180\uB78C.",
    press: "\uCC28\uAC00\uC6B4 \uAC83\uBCF4\uB2E4 \uB530\uB73B\uD55C \uAC83. \uC18D\uC774 \uD3B8\uD574\uC57C \uB9D0\uC774 \uBD80\uB4DC\uB7EC\uC6CC\uC9D0.",
    push: "\uCEE4\uD53C \uD55C \uC794\uBCF4\uB2E4 \uBB3C. \uC624\uB298\uC740 \uBAB8\uC774 \uBA3C\uC800 \uC9C0\uCE68."
  };
  var AMULET = {
    in: ["\uC624\uB298\uC740 \uBC1B\uC744 \uAC74 \uBC1B\uACE0, \uC0AC\uC591\uC740 \uD55C \uBC88\uB9CC.", "\uD55C \uBC88 \uB354 \uBB3C\uC5B4\uBCF4\uACE0 \uB9D0\uD558\uAE30. \uADF8\uAC8C \uC624\uB298 \uC81C\uC77C \uC13C \uD55C \uC218."],
    out: ["\uC624\uB298\uC740 \uB2E4 \uD574\uC8FC\uC9C0 \uB9D0\uACE0, \uD558\uB098\uB294 \uB0B4 \uBAAB\uC73C\uB85C.", "\uC26C\uB294 \uAC83\uB3C4 \uC77C\uC784. \uD55C \uBC88 \uB04A\uC5B4 \uC26C\uAE30."],
    same: ["\uD558\uB358 \uB300\uB85C. \uC624\uB298\uC740 \uADF8\uAC8C \uC81C\uC77C \uC148.", "\uD06C\uAC8C \uC548 \uBC8C\uB9AC\uACE0 \uD558\uB098\uB9CC \uB05D\uB0B4\uAE30."],
    press: ["\uB9D0 \uC904\uC774\uACE0, \uACB0\uC815\uC740 \uB0B4\uC77C.", "\uD55C \uBC15\uC790 \uB450\uACE0 \uB2F5\uD558\uAE30. \uADF8\uAC8C \uC624\uB298 \uBD80\uC801\uC784."],
    push: ["\uD55C \uAC1C\uB9CC \uACE8\uB77C \uB05D\uAE4C\uC9C0.", "\uC870\uAC74\uC740 \uAE00\uB85C, \uACB0\uB860\uC740 \uC9E7\uAC8C."]
  };
  var NIGHT = {
    in: [
      "\uC624\uB298 \uBC1B\uC740 \uAC83 \uC911 \uC81C\uC77C \uACE0\uB9C8\uC6E0\uB358 \uAC70 \uD558\uB098 \uC801\uAE30. \uADF8\uAC8C \uB0B4\uC77C\uB3C4 \uD1B5\uD568.",
      "\uC624\uB298 \uB3C4\uC640\uC900 \uC0AC\uB78C \uC774\uB984 \uD558\uB098 \uB5A0\uC62C\uB9AC\uAE30. \uB0B4\uC77C \uD55C\uB9C8\uB514 \uD558\uBA74 \uB428."
    ],
    out: [
      "\uC624\uB298 \uB0B4\uAC00 \uB2E4 \uD574\uC900 \uC77C \uC911\uC5D0 \uD558\uB098\uB294 \uB0B4\uC77C \uC548 \uD558\uAE30\uB85C \uC815\uD558\uAE30.",
      '"\uC65C \uB098\uB9CC"\uC774 \uB5A0\uC624\uB974\uBA74 \uADF8\uAC74 \uB0B4\uC77C \uB9D0\uD560 \uC77C. \uC624\uB298\uC740 \uC801\uC5B4\uB450\uAE30\uB9CC.'
    ],
    same: [
      "\uC624\uB298 \uC548 \uB05D\uB0B8 \uAC83 \uD558\uB098\uB9CC \uC801\uACE0 \uB044\uAE30. \uB098\uBA38\uC9C0\uB294 \uB0B4\uC77C\uB3C4 \uC548 \uD568.",
      "\uC624\uB298 \uC81C\uC77C \uD3B8\uD588\uB358 \uC21C\uAC04 \uD558\uB098. \uADF8\uAC70\uBA74 \uC624\uB298\uC740 \uCDA9\uBD84\uD568."
    ],
    press: [
      "\uC624\uB298 \uD654\uB09C \uC77C \uD558\uB098\uB9CC \uC801\uACE0 \uC9C0\uC6B0\uAE30. \uB9D0\uB85C \uAEBC\uB0B4\uC9C0 \uC54A\uAE30.",
      "\uC624\uB298 \uCC38\uC740 \uB9D0 \uD558\uB098. \uB0B4\uC77C\uB3C4 \uCC38\uC744\uC9C0 \uADF8\uB54C \uC815\uD558\uAE30."
    ],
    push: [
      "\uC624\uB298 \uBBFC \uAC83 \uC911\uC5D0 \uC548 \uB41C \uAC83 \uD558\uB098. \uB0B4\uC77C\uC740 \uADF8\uAC83\uB9CC.",
      "\uB0B4\uC77C \uC21C\uC11C \uC138 \uC904. \uADF8\uAC70\uBA74 \uC544\uCE68\uC774 \uAC00\uBCBC\uC6C0."
    ]
  };

  // src/core/todayHub.js
  var DAY_NAMES2 = ["\uC77C", "\uC6D4", "\uD654", "\uC218", "\uBAA9", "\uAE08", "\uD1A0"];
  var TIER_WORD = { good: "\uC88B\uC74C", flat: "\uBB34\uB09C\uD568", low: "\uB0AE\uC74C" };
  function hashStr2(s) {
    let h = 0;
    for (let i = 0; i < s.length; i += 1) h = (h * 31 + s.charCodeAt(i)) % 1000003;
    return h;
  }
  function dateLabelOf2(date) {
    return `${date.getMonth() + 1}\uC6D4 ${date.getDate()}\uC77C ${DAY_NAMES2[date.getDay()]}\uC694\uC77C`;
  }
  function addDays(date, n) {
    const d = new Date(date.getTime());
    d.setDate(d.getDate() + n);
    return d;
  }
  function timeRangeLabel(start, end) {
    const prefix = start < 12 ? "\uC624\uC804" : start < 18 ? "\uC624\uD6C4" : "\uBC24";
    const to12 = (h) => h > 12 ? h - 12 : h;
    return `${prefix} ${to12(start)}\uC2DC~${to12(end)}\uC2DC`;
  }
  function supporterOf(el) {
    return Object.keys(GENERATES).find((k) => GENERATES[k] === el) || "\uC218";
  }
  function presserOf(el) {
    return Object.keys(CONTROLS).find((k) => CONTROLS[k] === el) || "\uD654";
  }
  function buildTodayHub(me, iljin, self, daily, fortune, date = /* @__PURE__ */ new Date()) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i;
    const t = todayScore(me, iljin);
    const key = t.key;
    const seed = `${me.key}|${iljin.date}`;
    const pickFor = (pool2, tag) => pick(pool2, `${seed}|${tag}`);
    const mbti = normalizeMbti(me.mbti);
    const stemEl = iljin.stemElement;
    const branchEl = iljin.branchElement;
    const elementLabel = stemEl === branchEl ? `${ELEMENT_LABEL[stemEl]} \uAE30\uC6B4` : `${ELEMENT_LABEL[stemEl]} \xB7 ${ELEMENT_LABEL[branchEl]}`;
    const tomorrowIljin = computeTodayIljin(addDays(date, 1));
    const tm = todayScore(me, tomorrowIljin);
    const tomorrowLabel = `${tomorrowIljin.stem}${tomorrowIljin.branch}\uC77C`;
    const goodEl = supporterOf(me.dayElement);
    const badEl = presserOf(me.dayElement);
    const peopleBody = `\uC624\uB298\uC740 ${ELEMENT_WORD[goodEl]} \uC0AC\uB78C\uC774 \uC798 \uBD99\uACE0, ${ELEMENT_WORD[badEl]} \uC0AC\uB78C\uACFC\uB294 \uB9D0\uC774 \uC5C7\uAC08\uB9AC\uAE30 \uC26C\uC6C0.`;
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
    if ((daily == null ? void 0 : daily.worst) && daily.worst.person.id !== ((_a = daily.nice) == null ? void 0 : _a.person.id)) {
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
    const checks = [0, 1, 2].map((i) => ({ id: `c${i + 1}`, text: pool[(start + i) % pool.length] }));
    const lacking = me.lacking || "\uC218";
    const food = FOOD[lacking];
    const decision = HUB_DECISION[key];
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
            body: `${((_c = (_b = fortune == null ? void 0 : fortune.points) == null ? void 0 : _b[0]) == null ? void 0 : _c.v) || ""} ${pickFor(WORK_TAIL[key], "work")}`.trim()
          },
          {
            key: "money",
            title: "\uC9C0\uAC11 \uC870\uC2EC\uD560 \uC21C\uAC04",
            body: `${((_e = (_d = fortune == null ? void 0 : fortune.points) == null ? void 0 : _d[1]) == null ? void 0 : _e.v) || ""} ${pickFor(WALLET[key], "money")}`.trim()
          },
          {
            key: "focus",
            title: "\uC624\uB298 \uC9D1\uC911 \uC798 \uB418\uB294 \uC790\uB9AC",
            body: `\uC790\uB9AC\uB294 ${((_f = fortune == null ? void 0 : fortune.lucky) == null ? void 0 : _f.place) || "\uC870\uC6A9\uD55C \uC790\uB9AC"}. ${pickFor(FOCUS_METHOD[key], "focus")}`
          },
          {
            key: "distract",
            title: "\uC77C\uD558\uB2E4 \uB534\uAE38 \uC0C8\uB294 \uD3EC\uC778\uD2B8",
            body: `${pickFor(DISTRACT[key], "distract")}${mbti ? ` ${DISTRACT_MBTI[mbti[1]]}` : ""}`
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
            body: mbti ? `\uC18D\uC740 ${GAP_INNER[me.dayElement]}\uC778\uB370 \uBC16\uC5D0\uC11C\uB294 ${GAP_OUTER[mbti[0]]}. ${GAP_TF[mbti[2]]}. ${pickFor(GAP_REL[key], "gap")}` : `\uC18D\uC740 ${GAP_INNER[me.dayElement]}\uC778\uB370 \uBC16\uC5D0\uC11C\uB294 \uAD1C\uCC2E\uC740 \uCC99 \uB118\uAE30\uB294 \uC5BC\uAD74. ${pickFor(GAP_REL[key], "gap")}`
          },
          {
            key: "talk",
            title: "\uC624\uB298 \uC798 \uBA39\uD788\uB294 \uD1A1 \uB9D0\uD22C",
            body: `${pickFor(TALK_TONE[key], "talk")}${mbti ? ` ${TALK_TF[mbti[2]]}` : ""}`
          },
          {
            key: "people-match",
            title: "\uC624\uB298 \uC798 \uBD99\uB294 \uC0AC\uB78C \xB7 \uD53C\uD560 \uC0AC\uB78C",
            body: peopleBody,
            links,
            empty: links.length ? "" : "\uB0B4 \uC0AC\uB78C\uB4E4\uC744 \uB4F1\uB85D\uD558\uBA74 \uC624\uB298 \uB204\uAD6C\uB791 \uC798 \uBD99\uB294\uC9C0 \uC774\uB984\uC73C\uB85C \uC9DA\uC5B4\uC90C."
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
              { k: "\uC0C9", v: ((_g = fortune == null ? void 0 : fortune.lucky) == null ? void 0 : _g.color) || "\uD30C\uB791" },
              { k: "\uBC29\uD5A5", v: ((_h = fortune == null ? void 0 : fortune.lucky) == null ? void 0 : _h.direction) || "\uBD81\uCABD" },
              { k: "\uC790\uB9AC", v: ((_i = fortune == null ? void 0 : fortune.lucky) == null ? void 0 : _i.place) || "\uC870\uC6A9\uD55C \uC790\uB9AC" }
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
      score: t.score,
      tier: t.tier,
      tierWord: TIER_WORD[t.tier],
      summary: {
        headline: (fortune == null ? void 0 : fortune.headline) || "",
        line: pickFor(HUB_LINE[key], "line"),
        decision: {
          code: decision.code,
          label: decision.label,
          why: pickFor(decision.lines, "decision")
        },
        mistake: pickFor(HUB_MISTAKE[key], "mistake"),
        move: pickFor(HUB_MOVE[key], "move")
      },
      chapters,
      amulet: pickFor(AMULET[key], "amulet"),
      share: {
        name: me.name || "\uB098",
        headline: (fortune == null ? void 0 : fortune.headline) || "",
        amulet: pickFor(AMULET[key], "amulet"),
        score: t.score,
        tierWord: TIER_WORD[t.tier]
      }
    };
  }

  // src/content/group.js
  var MOOD_MAKER = {
    \uBAA9: "\uD310\uC744 \uD0A4\uC6B0\uB294 \uC0AC\uB78C",
    \uD654: "\uD150\uC158 \uC62C\uB9AC\uB294 \uC0AC\uB78C",
    \uD1A0: "\uC911\uAC04\uC5D0\uC11C \uC815\uB9AC\uD558\uB294 \uC0AC\uB78C",
    \uAE08: "\uAE54\uB054\uD558\uAC8C \uC120 \uAE0B\uB294 \uC0AC\uB78C",
    \uC218: "\uC870\uC6A9\uD788 \uBD84\uC704\uAE30 \uC77D\uB294 \uC0AC\uB78C"
  };
  var MOOD_MAKER_LINE = {
    \uBAA9: (n) => `${n}\uAC00 \uD310\uC744 \uD0A4\uC6B0\uB294 \uCABD. \uC774 \uC0AC\uB78C\uC774 \uC788\uC73C\uBA74 \uB300\uD654\uAC00 \uC548 \uB04A\uAE40.`,
    \uD654: (n) => `${n}\uAC00 \uD150\uC158\uC744 \uC62C\uB9AC\uB294 \uCABD. \uC774 \uC0AC\uB78C \uCEE8\uB514\uC158\uC5D0 \uBAA8\uC784 \uC628\uB3C4\uAC00 \uB2EC\uB9BC.`,
    \uD1A0: (n) => `${n}\uAC00 \uC911\uAC04\uC5D0\uC11C \uC815\uB9AC\uD558\uB294 \uCABD. \uC774 \uC0AC\uB78C \uC5C6\uC73C\uBA74 \uC598\uAE30\uAC00 \uC0B0\uC73C\uB85C \uAC10.`,
    \uAE08: (n) => `${n}\uAC00 \uD750\uB984\uC744 \uB04A\uC5B4\uC8FC\uB294 \uCABD. \uBD84\uC704\uAE30 \uD750\uB824\uC9C8 \uB54C \uC815\uB9AC\uD558\uB294 \uC5ED\uD560.`,
    \uC218: (n) => `${n}\uAC00 \uC870\uC6A9\uD788 \uBD84\uC704\uAE30 \uC77D\uB294 \uCABD. \uC774 \uC0AC\uB78C\uC774 \uB9D0\uD558\uBA74 \uB2E4\uB4E4 \uB4E4\uC74C.`
  };
  var ELEMENT_HOOK = {
    \uBAA9: "\uC0C8 \uD310 \uBC8C\uC774\uB294 \uC0AC\uB78C",
    \uD654: "\uD150\uC158 \uC62C\uB824\uC904 \uC0AC\uB78C",
    \uD1A0: "\uC911\uAC04\uC5D0\uC11C \uC815\uB9AC\uD574\uC904 \uC0AC\uB78C",
    \uAE08: "\uAE54\uB054\uD558\uAC8C \uC120 \uADF8\uC5B4\uC904 \uC0AC\uB78C",
    \uC218: "\uC870\uC6A9\uD788 \uB4E4\uC5B4\uC904 \uC0AC\uB78C"
  };
  var MBTI_HOOK = {
    E: "\uB9D0 \uAC78\uC5B4\uC904 \uC0AC\uB78C",
    I: "\uD55C \uBC15\uC790 \uC26C\uC5B4\uC904 \uC0AC\uB78C",
    N: "\uC5C9\uB6B1\uD55C \uC598\uAE30 \uD574\uC904 \uC0AC\uB78C",
    S: "\uD604\uC2E4\uC801\uC73C\uB85C \uC815\uB9AC\uD574\uC904 \uC0AC\uB78C",
    T: "\uD329\uD2B8\uB85C \uC815\uB9AC\uD574\uC904 \uC0AC\uB78C",
    F: "\uAE30\uBD84 \uBA3C\uC800 \uBD10\uC904 \uC0AC\uB78C",
    J: "\uACC4\uD68D \uC7A1\uC544\uC904 \uC0AC\uB78C",
    P: "\uC989\uD765\uC801\uC73C\uB85C \uC6C0\uC9C1\uC5EC\uC904 \uC0AC\uB78C"
  };
  var GROUP_LINE = [
    "\uC774 \uC870\uD569\uC740 \uC14B\uC774 \uBAA8\uC774\uBA74 \uD55C \uBA85\uC774 \uC870\uC6A9\uD574\uC9C0\uB294 \uAD6C\uB3C4\uAC00 \uB098\uC634. \uC870\uC6A9\uD55C \uC0AC\uB78C\uD55C\uD14C \uD55C \uBC88\uC529 \uB9D0\uC744 \uB118\uACA8\uC8FC\uBA74 \uD310\uC774 \uC88B\uC544\uC9D0.",
    "\uC5EC\uB7FF\uC774 \uBAA8\uC774\uBA74 \uB300\uD654\uAC00 \uB450 \uAC08\uB798\uB85C \uAC08\uB77C\uC9D0. \uAC08\uB77C\uC9C8 \uB54C \uD55C \uBA85\uC774 \uC815\uB9AC\uD574\uC8FC\uBA74 \uD6E8\uC52C \uD3B8\uD574\uC9D0.",
    "\uC774 \uC870\uD569\uC740 \uB137\uC774 \uB418\uBA74 \uB204\uAC00 \uBE60\uC838\uB3C4 \uD2F0\uAC00 \uB0A8. \uADF8\uB798\uC11C \uCD08\uB300\uD560 \uB54C \uD55C \uBA85 \uB354 \uBD80\uB974\uB294 \uAC8C \uC624\uD788\uB824 \uC88B\uC74C."
  ];

  // src/ui/dom.js
  var $ = (sel, root = document) => root.querySelector(sel);
  function esc(str = "") {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function birthLabel(p) {
    if (!(p == null ? void 0 : p.birth)) return "";
    const [y, m, d] = p.birth.split("-");
    const t = p.time ? ` ${p.time}` : "";
    return `${y}.${m}.${d}${t}`;
  }
  function initials(name = "") {
    return String(name).trim().slice(0, 1) || "?";
  }
  var AVATAR_COLORS = [
    "linear-gradient(135deg,#9AA6FF,#7C5CFF)",
    "linear-gradient(135deg,#FFB1B3,#FF5A5E)",
    "linear-gradient(135deg,#7FE0D2,#00C2A8)",
    "linear-gradient(135deg,#FFD08A,#FF9500)",
    "linear-gradient(135deg,#9FD2FF,#3182F6)",
    "linear-gradient(135deg,#D6B8FF,#A855F7)"
  ];
  function avatarStyle(name = "") {
    let h = 0;
    for (let i = 0; i < name.length; i += 1) h = (h * 31 + name.charCodeAt(i)) % 997;
    return AVATAR_COLORS[h % AVATAR_COLORS.length];
  }
  function avatar(name, cls = "") {
    return `<div class="avatar ${cls}" style="background:${avatarStyle(name)}">${esc(initials(name))}</div>`;
  }
  var toastTimer = null;
  function toast(msg) {
    let node = $("#toast");
    if (!node) {
      node = document.createElement("div");
      node.id = "toast";
      node.className = "toast";
      document.body.appendChild(node);
    }
    node.textContent = msg;
    node.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.classList.remove("on"), 1900);
  }
  function todayLabel(date = /* @__PURE__ */ new Date()) {
    const days = ["\uC77C", "\uC6D4", "\uD654", "\uC218", "\uBAA9", "\uAE08", "\uD1A0"];
    return `${date.getMonth() + 1}\uC6D4 ${date.getDate()}\uC77C ${days[date.getDay()]}\uC694\uC77C`;
  }
  function copyText(text) {
    var _a;
    if ((_a = navigator.clipboard) == null ? void 0 : _a.writeText) {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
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
    try {
      document.execCommand("copy");
    } catch (e) {
    }
    document.body.removeChild(ta);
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
    } catch (e) {
      return null;
    }
  }
  function inviteUrl(payload) {
    const base = location.protocol === "file:" ? location.href.split(/[?#]/)[0] : `${location.origin}${location.pathname}`;
    return `${base}?invite=${base64UrlEncode(payload)}`;
  }
  function readInvite2() {
    const q = new URLSearchParams(location.search).get("invite");
    if (q) return base64UrlDecode(q);
    const hash = location.hash.match(/invite=([^&]+)/);
    if (hash) return base64UrlDecode(hash[1]);
    return null;
  }

  // src/ui/views.js
  var MBTI_LIST = ["ISTJ", "ISFJ", "INFJ", "INTJ", "ISTP", "ISFP", "INFP", "INTP", "ESTP", "ESFP", "ENFP", "ENTP", "ESTJ", "ESFJ", "ENFJ", "ENTJ"];
  var TABS = [
    { key: "today", label: "\uC624\uB298", icon: "sun" },
    { key: "me", label: "\uB0B4 \uC0AC\uC8FC", icon: "user" },
    { key: "chemi", label: "\uCF00\uBBF8 \uD1A0\uD06C", icon: "chat" },
    { key: "people", label: "\uB0B4 \uC0AC\uB78C\uB4E4", icon: "people" }
  ];
  var ICONS = {
    sun: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/></svg>',
    edit: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4l10-10a2.8 2.8 0 0 0-4-4L4 16v4Z"/><path d="M13.5 6.5 17.5 10.5"/></svg>',
    people: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1"/><circle cx="9" cy="7" r="3.2"/><path d="M22 19v-1a4 4 0 0 0-3-3.87"/><path d="M16 4.13A4 4 0 0 1 16 11.6"/></svg>',
    chat: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9.6 9.6 0 0 1-3.3-.6L3 21l1.7-4.4A8.4 8.4 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5Z"/></svg>',
    user: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/></svg>',
    back: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    plus: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
    share: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4"/><path d="M7 9l5-5 5 5"/><path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg>',
    copy: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>',
    down: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    warn: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l9.5 17H2.5L12 3Z"/><path d="M12 9v5M12 17.5v.01"/></svg>',
    heart: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.7-9.3-9A5.2 5.2 0 0 1 12 6.6 5.2 5.2 0 0 1 21.3 12c-1.8 4.3-9.3 9-9.3 9Z"/></svg>',
    key: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="4.5"/><path d="M11.2 11.2 20 20M17 20l2-2M14.5 17.5l2-2"/></svg>',
    clock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
    bolt: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"/></svg>',
    lock: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10" width="14" height="10" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    coin: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 8.5 12 13l3.5-4.5M8.5 13.5h7"/></svg>',
    friends: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1"/><circle cx="9" cy="7" r="3.2"/><path d="M22 19v-1a4 4 0 0 0-3-3.87"/></svg>'
  };
  function ring(score, size = 92) {
    const r = size / 2 - 8;
    const c = 2 * Math.PI * r;
    const off = c * (1 - Math.max(0, Math.min(100, score)) / 100);
    const gid = `rg${Math.round(score)}${size}`;
    return `<div class="score-ring" style="width:${size}px;height:${size}px">
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FF8A8D"/><stop offset="100%" stop-color="#7C5CFF"/>
      </linearGradient></defs>
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="#F0F2F5" stroke-width="8"/>
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="url(#${gid})" stroke-width="8"
        stroke-linecap="round" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${off.toFixed(2)}"
        style="transition:stroke-dashoffset .5s ease"/>
    </svg>
    <div class="val" style="font-size:${size * 0.27}px">${score}<small>/100</small></div>
  </div>`;
  }
  function header(title, sub, right = "", opts = {}) {
    return `<div class="top" id="page-top">
    <div class="brand">
      ${opts.back ? `<button class="icon-btn" data-act="back" aria-label="\uB4A4\uB85C">${ICONS.back}</button>` : '<div class="brand-mark">\u2665</div>'}
      <div><h1>${esc(title)}</h1>${sub ? `<div class="sub">${esc(sub)}</div>` : ""}</div>
    </div>
    ${right ? `<div class="inline">${right}</div>` : ""}
  </div>`;
  }
  function nav(active) {
    return `<div class="nav">
    ${TABS.map((t) => `<button data-act="tab" data-tab="${t.key}" class="${active === t.key ? "on" : ""}">
      <span class="ni">${ICONS[t.icon]}</span>${t.label}
    </button>`).join("")}
  </div>`;
  }
  function mbtiOptions(selected) {
    return `<option value="">\uC798 \uBAA8\uB984</option>` + MBTI_LIST.map((m) => `<option value="${m}" ${selected === m ? "selected" : ""}>${m}</option>`).join("");
  }
  function genderSeg(prefix, value = "F") {
    return `<div class="seg" data-seg="${prefix}">
    <button type="button" data-act="gender" data-target="${prefix}" data-value="F" class="${value === "F" ? "on" : ""}">\uC5EC\uC131</button>
    <button type="button" data-act="gender" data-target="${prefix}" data-value="M" class="${value === "M" ? "on" : ""}">\uB0A8\uC131</button>
  </div>
  <input type="hidden" id="${prefix}-gender" value="${value}"/>`;
  }
  function timeField(prefix, value = "") {
    return `<div class="label">\uCD9C\uC0DD\uC2DC\uAC04 <span class="opt">\uBAA8\uB974\uBA74 \uBE44\uC6CC\uB3C4 \uB428</span></div>
    <div class="row">
      <input class="input" type="time" id="${prefix}-time" value="${value || ""}"/>
      <button type="button" class="btn line" style="flex:0 0 96px;height:48px;font-size:13px;border-radius:14px" data-act="time-none" data-target="${prefix}">
        \uC2DC\uAC04 \uBAA8\uB984
      </button>
    </div>`;
  }
  function mbtiChoiceGrid(target = "me", selected = "") {
    return `<div class="mbti-grid" data-mbti-grid="${target}">
    ${MBTI_LIST.map((m) => `<button type="button" class="mbti-cell ${m === selected ? "on" : ""}" data-act="pick-mbti" data-target="${target}" data-mbti="${m}">${m}</button>`).join("")}
  </div>`;
  }
  function lockCard({ attr, title, teasers, line, act, target, id, cta }) {
    return `<div class="lock" data-locked="${attr}">
    <div class="lock-top"><span class="lock-ic">${ICONS.lock}</span><span class="lock-title">${esc(title)}</span><span class="lock-badge">\uC7A0\uAE08</span></div>
    ${teasers.map((t) => `<div class="bullet"><span class="d"></span><span>${esc(t)}</span></div>`).join("")}
    <p class="lock-line">${esc(line)}</p>
    <button class="btn rose sm" data-act="${act}"${target ? ` data-target="${target}"` : ""}${id ? ` data-id="${id}"` : ""}>${esc(cta)}</button>
  </div>`;
  }
  function renderOnboarding(app2) {
    const me = app2.state.me || {};
    return `${header("\uCF00\uBBF8\uD1A1", "\uAC00\uC785 \uC5C6\uC774 \uBC14\uB85C")}
  <div class="page" data-page="onboarding">
    <div class="hero">
      <h1>\uC0DD\uC77C\uB9CC \uB123\uC73C\uBA74,<br/><span class="grad">\uB0B4 \uC0AC\uC8FC \uAE30\uBCF8 \uACB0\uACFC</span>\uAC00 \uBA3C\uC800</h1>
      <p>MBTI\uB294 \uBAB0\uB77C\uB3C4 \uB3FC\uC694. \uB098\uC911\uC5D0 \uB123\uC73C\uBA74 \uAC89\uACFC \uC18D\xB7\uC2E4\uC804 \uAD00\uACC4 \uB9E4\uB274\uC5BC\uAE4C\uC9C0 \uC5F4\uB824\uC694.</p>
    </div>

    <form id="form-start" autocomplete="off">
      <div class="card mt16">
        <div class="card-title">\uB0B4 \uC815\uBCF4 <span class="opt" style="font-size:11px;color:var(--ink-4);font-weight:600">\uC0DD\uC77C \uC678\uC5D0\uB294 \uC120\uD0DD</span></div>
        <div class="field">
          <div class="label">\uB0B4 \uBCC4\uBA85 <span class="opt">\uACB0\uACFC\uC5D0 \uC774 \uC774\uB984\uC73C\uB85C \uB098\uC634</span></div>
          <input class="input" id="me-name" placeholder="\uB098" value="${esc(me.name || "\uB098")}" maxlength="12"/>
        </div>
        <div class="field">
          <div class="label">\uC0DD\uB144\uC6D4\uC77C <span class="opt">\uC774\uAC70 \uD558\uB098\uB85C \uC0AC\uC8FC \uAE30\uBCF8 \uACB0\uACFC\uAC00 \uB098\uC634</span></div>
          <input class="input" type="date" id="me-birth" value="${me.birth || ""}" min="1900-01-01" max="2026-12-31"/>
        </div>
        <div class="field">${timeField("me", me.time || "")}</div>
        <div class="field">
          <div class="label">\uC131\uBCC4</div>
          ${genderSeg("me", me.gender || "F")}
        </div>
        <div class="field">
          <div class="label">\uB0B4 MBTI <span class="opt">\uC120\uD0DD \xB7 \uBAB0\uB77C\uB3C4 \uC9C0\uAE08 \uACB0\uACFC \uB098\uC634</span></div>
          <select class="select" id="me-mbti">${mbtiOptions(me.mbti || "")}</select>
        </div>
      </div>

      <div class="mt16">
        <button type="submit" class="btn rose">\uB0B4 \uC0AC\uC8FC \uACB0\uACFC \uBCF4\uAE30</button>
      </div>
      <p class="foot-note">\uC0DD\uC77C\uB9CC \uB123\uC73C\uBA74 \uC0AC\uC8FC \uAE30\uBCF8 \uB9AC\uD3EC\uD2B8\uAC00 \uBC14\uB85C \uC5F4\uB9AC\uACE0, MBTI\uB97C \uCD94\uAC00\uD558\uBA74 \uAC89\uACFC \uC18D \uAD50\uCC28 \uBD84\uC11D\xB7\uC2E4\uC804 \uAD00\uACC4 \uB9E4\uB274\uC5BC\uAE4C\uC9C0 \uC5F4\uB824\uC694. \uB0B4 \uC815\uBCF4\uB294 \uC774 \uAE30\uAE30\uC5D0\uB9CC \uC548\uC804\uD558\uAC8C \uC800\uC7A5\uB3FC\uC694.</p>
    </form>
  </div>`;
  }
  function renderPeople(app2) {
    var _a, _b, _c, _d, _e;
    const people = app2.people;
    const sel = app2.ui.selected || [];
    const sm = app2.ui.selectMode;
    const invite = inviteUrl({ n: ((_a = app2.state.me) == null ? void 0 : _a.name) || "\uB098", b: (_b = app2.state.me) == null ? void 0 : _b.birth, t: ((_c = app2.state.me) == null ? void 0 : _c.time) || "", g: ((_d = app2.state.me) == null ? void 0 : _d.gender) || "F", m: ((_e = app2.state.me) == null ? void 0 : _e.mbti) || "" });
    const daily = app2.daily;
    const right = `<button class="icon-btn" data-act="toggle-select" aria-label="\uBE44\uAD50" style="${sm ? "border-color:#FF5A5E;color:#FF5A5E" : ""}">
      ${sm ? ICONS.check : '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h10M4 12h16M4 17h7"/><circle cx="18" cy="7" r="1.6" fill="currentColor" stroke="none"/></svg>'}
    </button>
    <button class="icon-btn" data-act="open-add" aria-label="\uCD94\uAC00">${ICONS.plus}</button>`;
    return `${header("\uB0B4 \uC0AC\uB78C\uB4E4", `\uC800\uC7A5\uB41C \uC0AC\uB78C ${people.length}\uBA85`, right)}
  <div class="page" data-page="people">
    <div class="field" style="margin:0 0 4px">
      <input class="input" id="people-search" placeholder="\uC774\uB984\uC73C\uB85C \uCC3E\uAE30" style="height:46px"/>
    </div>

    ${(daily == null ? void 0 : daily.nice) ? `<div class="card card-flat" style="margin-top:12px" data-daily-match>
      <div class="card-title">\uC624\uB298\uC758 \uB9E4\uCE58 <span class="hint" style="font-weight:600;color:var(--ink-3);font-size:12px">${todayLabel(app2.todayDate)}</span></div>
      <div class="inline" style="gap:10px">
        ${avatar(daily.nice.person.name, "sm")}
        <div style="flex:1"><b style="font-size:14px">${esc(daily.nice.person.name)}</b>
          <div class="small muted">${DAILY_MATCH.nice.line(esc(daily.nice.person.name))}</div></div>
        <span class="chip rose">${daily.nice.score}</span>
      </div>
      ${daily.worst && daily.worst.person.id !== daily.nice.person.id ? `<div class="inline mt12" style="gap:10px">
        ${avatar(daily.worst.person.name, "sm")}
        <div style="flex:1"><b style="font-size:14px">${esc(daily.worst.person.name)}</b>
          <div class="small muted">${DAILY_MATCH.worst.line(esc(daily.worst.person.name))}</div></div>
        <span class="chip">${daily.worst.score}</span>
      </div>` : ""}
    </div>` : ""}

    <div class="section">
      <div class="section-title">
        <h2>${sm ? "\uB450 \uBA85 \uACE0\uB974\uBA74 1:1, \uC138 \uBA85 \uC774\uC0C1\uC774\uBA74 \uADF8\uB8F9" : "\uB0B4 \uC0AC\uB78C"}</h2>
        ${sm ? `<span class="hint">${sel.length}\uBA85 \uC120\uD0DD</span>` : ""}
      </div>
      ${people.length ? `<div class="list">
        ${people.map((p) => {
      var _a2;
      const on = sel.includes(p.id);
      const score = (_a2 = app2.scores) == null ? void 0 : _a2[p.id];
      return `<button class="person ${on ? "sel" : ""}" data-act="${sm ? "select" : "open-person"}" data-id="${p.id}" data-name="${esc(p.name)}">
          ${avatar(p.name)}
          <div class="meta">
            <div class="name">${esc(p.name)}</div>
            <div class="desc">${p.mbti ? `<span class="chip violet" style="height:21px;font-size:10.5px;padding:0 7px">${p.mbti}</span>` : '<span class="chip" style="height:21px;font-size:10.5px;padding:0 7px">MBTI \uBAA8\uB984</span>'}
              <span>${birthLabel(p)}</span>${p.time ? "" : " <span>\xB7 \uC2DC\uAC04 \uBAA8\uB984</span>"}</div>
          </div>
          ${sm ? `<span class="check ${on ? "on" : ""}">${on ? ICONS.check : ""}</span>` : score ? `<div class="score"><b>${score.score}</b><span>\uC624\uB298 \uCF00\uBBF8</span></div>` : ""}
        </button>`;
    }).join("")}
      </div>` : `<div class="empty" style="background:#fff;border-radius:20px;box-shadow:var(--shadow-soft)">
        <div class="ic">\u{1F48C}</div>
        <b>\uC544\uC9C1 \uC800\uC7A5\uB41C \uC0AC\uB78C\uC774 \uC5C6\uC5B4\uC694</b>
        <p>\uC0C1\uB300 \uC0DD\uC77C\uB9CC \uC54C\uBA74 1\uBD84\uC774\uBA74 \uB3FC\uC694.<br/>\uBAA8\uB974\uBA74 \uCD08\uB300 \uB9C1\uD06C\uB97C \uBCF4\uB0B4\uC11C \uBC1B\uC544\uB0B4\uBA74 \uB428.</p>
        <button class="btn soft sm" data-act="open-add" style="margin:0 auto">\uC0AC\uB78C \uCD94\uAC00\uD558\uAE30</button>
        <button class="btn-ghost" data-act="copy-invite" data-url="${esc(invite)}" style="margin-top:10px">\uCD08\uB300 \uB9C1\uD06C \uBCF5\uC0AC</button>
      </div>`}
    </div>
  </div>
  ${sm ? `<div class="action-bar">
    <button class="btn line" data-act="open-pair" ${sel.length === 2 ? "" : "disabled"} style="flex:1">1:1 \uCF00\uBBF8 \uBCF4\uAE30</button>
    <button class="btn rose" data-act="open-group" ${sel.length >= 3 ? "" : "disabled"} style="flex:1">\uADF8\uB8F9 \uD1A0\uD06C ${sel.length >= 3 ? `(${sel.length + 1}\uBA85)` : ""}</button>
  </div>` : ""}
  ${nav("people")}`;
  }
  function pairManualHtml(pair) {
    const { a, b } = pair;
    const full = pair.mbtiStage === "full";
    const bKnown = Boolean(pair.mbB);
    if (full) {
      return `<div class="card" data-pair-manual="full">
      <div class="wrap" style="margin-bottom:10px">
        <span class="chip violet">${pair.mbB} \xD7 ${pair.mbA}</span>
        <span class="chip line" data-fn-headline>${esc(pair.fn.headline)}</span>
      </div>
      <div class="lens" data-fn-synergy>
        <div class="who">\uC11C\uB85C \uBC1B\uCCD0\uC8FC\uB294 \uC9C0\uC810</div>
        ${pair.fn.synergy.map((t) => `<div class="bullet"><span class="d"></span><span>${esc(t)}</span></div>`).join("")}
      </div>
      ${pair.fn.friction.length ? `<div class="lens" data-fn-friction style="margin-top:8px;background:#FFF7F7">
        <div class="who" style="color:#D93B40">\uBD80\uB52A\uD788\uB294 \uC9C0\uC810</div>
        ${pair.fn.friction.map((t) => `<div class="bullet"><span class="d"></span><span>${esc(t)}</span></div>`).join("")}
      </div>` : ""}
    </div>
    <div class="talk" data-pair-manual="partner">
      <h3>${ICONS.bolt} ${esc(b.name)}\uB294 \uC774\uB807\uAC8C \uC6C0\uC9C1\uC784</h3>
      <div class="small muted" style="margin-bottom:8px">${esc(pair.manual.headline)}</div>
      ${pair.manual.rows.map((r) => `<div class="kv"><span class="k">${r.k}</span><span class="v">${esc(r.v)}</span></div>`).join("")}
    </div>
    <div class="talk warn" data-pair-manual="avoid">
      <h3>${ICONS.warn} \uC774\uB807\uAC8C \uD558\uBA74 \uBC14\uB85C \uB2EB\uD798</h3>
      <p>${esc(pair.manual.avoid)}</p>
    </div>
    <div class="talk good" data-pair-manual="approach">
      <h3>${ICONS.key} \uC774\uB807\uAC8C \uD558\uBA74 \uC5F4\uB9BC</h3>
      <p>${esc(pair.manual.approach)}</p>
      ${talkOf(pair, "usual").cheats.slice(1, 2).map((t) => `<div class="bullet"><span class="d"></span><span>${esc(t)}</span></div>`).join("")}
    </div>`;
    }
    if (bKnown) {
      return `<div class="talk" data-pair-manual="partner">
      <h3>${ICONS.bolt} ${esc(b.name)}\uB294 \uC774\uB807\uAC8C \uC6C0\uC9C1\uC784</h3>
      <div class="small muted" style="margin-bottom:8px">${esc(pair.manual.headline)}</div>
      ${pair.manual.rows.map((r) => `<div class="kv"><span class="k">${r.k}</span><span class="v">${esc(r.v)}</span></div>`).join("")}
    </div>
    <div class="talk good" data-pair-manual="approach">
      <h3>${ICONS.key} ${esc(b.name)}\uB97C \uC5EC\uB294 \uB9D0</h3>
      <p>${esc(pair.manual.approach)}</p>
      <p class="small muted" style="margin-top:8px">${esc(pair.manual.avoid)}</p>
    </div>
    ${a.id === "me" ? lockCard({
        attr: "pair-match",
        title: "\uB458\uC758 \uC791\uB3D9 \uBC29\uC2DD \uB9DE\uBB3C\uB9BC",
        teasers: ["\uB0B4\uAC00 \uAC89\uC73C\uB85C \uAD74\uB7EC\uAC00\uB294 \uBC29\uC2DD\uACFC \uC0C1\uB300 \uBC29\uC2DD\uC774 \uC5B4\uB514\uC11C \uB9DE\uBB3C\uB9AC\uB294\uC9C0", "\uC5B4\uB514\uC11C \uBD80\uB52A\uD788\uACE0, \uB204\uAC00 \uC5B4\uB5A4 \uC5ED\uD560\uC744 \uB9E1\uC73C\uBA74 \uD3B8\uD55C\uC9C0"],
        line: "\uB0B4 MBTI\uAE4C\uC9C0 \uB123\uC73C\uBA74 \uB458\uC758 8\uAE30\uB2A5 \uB9DE\uBB3C\uB9BC\uAE4C\uC9C0 \uC804\uBD80 \uC5F4\uB824\uC694.",
        act: "open-mbti-unlock",
        target: "me",
        cta: "\uB0B4 MBTI \uB123\uACE0 \uB9DE\uBB3C\uB9BC \uBCF4\uAE30"
      }) : lockCard({
        attr: "pair-match",
        title: "\uB458\uC758 \uC791\uB3D9 \uBC29\uC2DD \uB9DE\uBB3C\uB9BC",
        teasers: ["\uB450 \uC0AC\uB78C\uC774 \uAC89\uC73C\uB85C \uAD74\uB7EC\uAC00\uB294 \uBC29\uC2DD\uC774 \uC5B4\uB514\uC11C \uB9DE\uBB3C\uB9AC\uB294\uC9C0", "\uC5B4\uB514\uC11C \uBD80\uB52A\uD788\uACE0, \uB204\uAC00 \uC5B4\uB5A4 \uC5ED\uD560\uC744 \uB9E1\uC73C\uBA74 \uD3B8\uD55C\uC9C0"],
        line: `${a.name} MBTI\uAE4C\uC9C0 \uB123\uC73C\uBA74 \uB458\uC758 8\uAE30\uB2A5 \uB9DE\uBB3C\uB9BC\uAE4C\uC9C0 \uC804\uBD80 \uC5F4\uB824\uC694.`,
        act: "open-person-mbti",
        id: a.id,
        cta: `${a.name} MBTI \uB123\uACE0 \uB9DE\uBB3C\uB9BC \uBCF4\uAE30`
      })}`;
    }
    return lockCard({
      attr: "pair-manual",
      title: "\uC2E4\uC804 \uAD00\uACC4 \uB9E4\uB274\uC5BC",
      teasers: LOCK_TEASERS.pair,
      line: `${b.name} MBTI\uB97C \uCD94\uAC00\uD558\uBA74 \uD604\uC2E4 \uAC08\uB4F1\xB7\uC18C\uD1B5\xB7\uACF5\uB7B5 \uB9E4\uB274\uC5BC\uAE4C\uC9C0 \uC804\uBD80 \uC5F4\uB824\uC694.`,
      act: "open-person-mbti",
      id: b.id,
      cta: `${b.name} MBTI \uB123\uACE0 \uC5F4\uAE30`
    });
  }
  function renderChemi(app2) {
    var _a, _b, _c, _d;
    const pair = app2.pair;
    if (!pair) {
      return `${header("\uCF00\uBBF8 \uD1A0\uD06C", "\uC624\uB298 \uAE30\uC900")}
    <div class="page" data-page="chemi-empty">
      <div class="empty" style="background:#fff;border-radius:20px;box-shadow:var(--shadow-soft);margin-top:20px">
        <div class="ic">\u{1FAE7}</div>
        <b>\uC544\uC9C1 \uBCFC \uCF00\uBBF8\uAC00 \uC5C6\uC5B4\uC694</b>
        <p>\uC0C1\uB300\uB97C \uD55C \uBA85 \uCD94\uAC00\uD558\uBA74<br/>\uBC14\uB85C \uC218\uB2E4\uAC00 \uC2DC\uC791\uB3FC\uC694.</p>
        <button class="btn rose sm" data-act="open-add" style="margin:0 auto">\uC0C1\uB300 \uCD94\uAC00\uD558\uAE30</button>
      </div>
    </div>${nav("chemi")}`;
    }
    const { a, b, weights } = pair;
    const sit = app2.ui.situation;
    const talk = talkOf(pair, sit);
    const lens = lensOf(pair);
    return `${header("\uCF00\uBBF8 \uD1A0\uD06C", todayLabel(app2.todayDate))}
  <div class="page" data-page="chemi">
    <div class="pair-head" style="margin-top:2px">
      <div class="pair-person">${avatar(a.name, "lg")}<span class="n">${esc(a.name)}</span><span class="t">${mbtiLabel(a.mbti)}</span></div>
      <div class="vs">\xD7</div>
      <div class="pair-person">${avatar(b.name, "lg")}<span class="n">${esc(b.name)}</span><span class="t">${mbtiLabel(b.mbti)}</span></div>
    </div>

    <div class="card summary mt16">
      <div class="badges">
        <span class="chip rose" data-pair-weights>${esc(weights.badge)}</span>
        <span class="chip ${weights.mbti ? weights.mode === "4ju" ? "mint" : "amber" : "line"}">${esc(weights.label)}</span>
        <span class="chip line" data-pair-tone>${pair.tone.label}</span>
        <button class="chip chip-btn" data-act="open-edit-person" data-id="${b.id}">${esc(b.name)} \uC815\uBCF4 \uC218\uC815</button>
      </div>
      <div class="nick">${esc(pair.nickname)}</div>
      <div class="tag">${esc(pair.tag)}</div>
      <div class="score-row">
        ${ring(pair.score)}
        <div style="flex:1">
          <div class="fact">${esc(pair.factBomb)}</div>
        </div>
      </div>
      <div class="float-note">${ICONS.heart}<span>${pair.band.label} \xB7 ${pair.band.line}</span></div>
      <div class="float-note" style="margin-top:6px">${ICONS.clock}<span>\uC624\uB298 \uCF00\uBBF8 <b style="color:#191F28">${pair.todayScore}</b> \xB7 ${pair.todayBand.label} \u2014 ${((_a = pair.today) == null ? void 0 : _a.mood) || ""}</span></div>
      ${!pair.mbtiKnown ? `<div class="notice mt12" data-pair-hint>\uC9C0\uAE08\uC740 \uC0AC\uC8FC\uB9CC\uC73C\uB85C \uBCF8 \uCF00\uBBF8\uC608\uC694. ${esc(b.name)} MBTI\uB97C \uB123\uC73C\uBA74 \uC544\uB798 \uC2E4\uC804 \uB9E4\uB274\uC5BC\uAE4C\uC9C0 \uC5F4\uB824\uC694.</div>` : ""}
      <div class="row mt16">
        <button class="btn rose" data-act="open-share">${ICONS.share} \uACF5\uC720 \uCE74\uB4DC \uC800\uC7A5</button>
        <button class="btn line" data-act="open-invite" style="flex:0 0 116px">\uCD08\uB300 \uB9C1\uD06C</button>
      </div>
    </div>

    <div class="seg mt16" style="margin-bottom:12px">
      ${SITUATIONS.map((s) => `<button data-act="situation" data-key="${s.key}" class="${sit === s.key ? "on" : ""}">${s.label}</button>`).join("")}
    </div>

    <div class="talk">
      <h3>${ICONS.heart} \uB458\uC774 \uB9CC\uB098\uBA74 \uC2DC\uAC04 \uC21C\uC0AD</h3>
      <p>${esc(talk.point)}</p>
    </div>

    <div class="talk warn">
      <h3>${ICONS.warn} \uC774 \uB9D0 \uAEBC\uB0B4\uBA74 \uBD84\uC704\uAE30 \uC2F8\uD574\uC9D0</h3>
      ${talk.bans.map((t) => `<div class="bullet"><span class="d"></span><span>${esc(t)}</span></div>`).join("")}
    </div>

    <div class="talk good">
      <h3>${ICONS.key} \uC598 \uB9C8\uC74C \uC5EC\uB294 \uCE58\uD2B8\uD0A4</h3>
      ${talk.cheats.map((t) => `<div class="bullet"><span class="d"></span><span>${esc(t)}</span></div>`).join("")}
      ${talk.toneLine ? `<div class="kv" style="margin-top:10px"><span class="k">\uBC88\uC5ED</span><span class="v">"${esc(talk.toneLine)}"</span></div>` : ""}
    </div>

    <div class="talk">
      <h3>\uAC19\uC774 \uD558\uBA74 \uC7AC\uBC0C\uB294 \uAC83 / \uC2F8\uC6B0\uB294 \uAC83</h3>
      <div class="kv"><span class="k">\uC7AC\uBC0C\uC74C</span><span class="v">${esc(talk.doTogether)}</span></div>
      <div class="kv"><span class="k">\uC2F8\uC6C0</span><span class="v">${esc(talk.fightTogether)}</span></div>
    </div>

    <div class="talk">
      <h3>\uC624\uB298\uC758 \uB300\uD654 \uC8FC\uC81C \xB7 \uAC08 \uACF3</h3>
      <div class="kv"><span class="k">\uC8FC\uC81C</span><span class="v">${esc(((_b = pair.today) == null ? void 0 : _b.topic) || "")}</span></div>
      <div class="kv"><span class="k">\uAC08 \uACF3</span><span class="v">${esc(((_c = pair.today) == null ? void 0 : _c.place) || "")}</span></div>
      <div class="kv"><span class="k">\uC624\uB298 \uD1A4</span><span class="v">${esc(((_d = pair.today) == null ? void 0 : _d.relationLine) || "")}</span></div>
    </div>

    <div class="section" data-manual-section>
      <div class="section-title">
        <h2>\uC2E4\uC804 \uAD00\uACC4 \uB9E4\uB274\uC5BC</h2>
        <span class="hint">${pair.mbtiStage === "full" ? "\uC791\uB3D9 \uBC29\uC2DD \uB9DE\uBB3C\uB9BC" : "MBTI \uD574\uAE08"}</span>
      </div>
      ${pairManualHtml(pair)}
    </div>

    <div class="acc mt12 ${app2.ui.accOpen ? "open" : ""}">
      <button class="acc-head" data-act="toggle-acc">
        <span class="l"><b>\uC18D\uB9C8\uC74C \uBC88\uC5ED\uAE30</b><span>\uADFC\uB370 \uC598 \uC65C \uC800\uB807\uAC8C \uB9D0\uD560\uAE4C?</span></span>
        <span class="ar">${ICONS.down}</span>
      </button>
      <div class="acc-body">
        <div class="lens">
          <div class="who">\uB0B4 \uB80C\uC988</div>
          <p>${esc(lens.myLens)}</p>
        </div>
        <div class="lens">
          <div class="who">${esc(b.name)} \uB80C\uC988</div>
          <p>${esc(lens.theirLens)}</p>
        </div>
        <div class="lens hl">
          <div class="who">\uBC88\uC5ED\uB41C \uB9D0\uD558\uAE30</div>
          <p>"${esc(lens.translated)}"</p>
        </div>
        <div class="exp">
          <div class="who">\uD589\uB3D9 \uC2E4\uD5D8</div>
          <p>${esc(lens.experiment)}</p>
        </div>
      </div>
    </div>

    <div class="evidence">
      ${pair.chips.map((c) => `<span class="chip">${esc(c)}</span>`).join("")}
    </div>
    <p class="foot-note">\uC0AC\uC8FC\uB85C \uBF08\uB300\uC640 \uACB0\uC744 \uBCF4\uACE0, MBTI\uB85C \uC2E4\uC81C \uB9D0\uD22C\uC640 \uBC29\uC2DD\uC744 \uC5B9\uC5C8\uC5B4\uC694. \uC7AC\uBBF8\uB85C \uBCF4\uB294 \uCF58\uD150\uCE20\uC774\uACE0 \uC0AC\uB78C\uC744 \uB2E8\uC815\uD558\uC9C0 \uC54A\uC544\uC694.</p>
  </div>
  ${nav("chemi")}`;
  }
  function tenGodPanelHtml(sd, key) {
    const p = sd && sd.panels ? sd.panels[key] : null;
    if (!p) return "";
    const head = `<div class="tghead"><span class="tgpill">${esc(p.label)}</span><span class="tgstage">${esc(p.stage)}</span></div>
    <p class="tglead">${esc(p.lead)}</p>`;
    if (p.empty) {
      return `<div class="tengod tg-empty" data-tengod-panel data-pillar="${p.key}">
      ${head}
      <div class="tgempty">
        <p>\uCD9C\uC0DD\uC2DC\uAC04\uC744 \uC785\uB825\uD558\uBA74 \uB9D0\uB144 \xB7 \uC18D\uB9C8\uC74C \uC790\uB9AC \uD480\uC774\uAE4C\uC9C0 \uC5F4\uB824\uC694.</p>
        <button type="button" class="btn line sm" data-act="open-edit-me">\uCD9C\uC0DD\uC2DC\uAC04 \uC785\uB825\uD558\uAE30</button>
      </div>
    </div>`;
    }
    const rows = p.rows.map((r) => `<div class="tgrow">
      <div class="tgtag">${esc(r.tag)}</div>
      <div class="tgtop"><span class="tgname">${esc(r.name)}</span><span class="tgplain">${esc(r.plain)}</span></div>
      <p class="tgdesc">${esc(r.desc)}</p>
      <p class="tgread">${esc(r.read)}</p>
    </div>`).join("");
    return `<div class="tengod" data-tengod-panel data-pillar="${p.key}">
    ${head}
    <div class="tgrows">${rows}</div>
    <p class="tgfoot">\uAC19\uC740 \uC774\uB984\uC774\uB77C\uB3C4 \uC5B4\uB290 \uAE30\uB465\uC5D0 \uC549\uC558\uB290\uB0D0\uC5D0 \uB530\uB77C \uC4F0\uC784\uC774 \uB2EC\uB77C\uC838\uC694. \uC704 \uAE00\uC790\uB294 \uAC89\uC73C\uB85C \uB4DC\uB7EC\uB098\uB294 \uCABD, \uC544\uB798 \uAE00\uC790\uB294 \uC0DD\uD65C\uC5D0\uC11C \uC2E4\uC81C\uB85C \uC4F0\uC774\uB294 \uCABD\uC73C\uB85C \uC77D\uC73C\uBA74 \uC26C\uC6CC\uC694.</p>
  </div>`;
  }
  function pillarCell(label, hanja, hangul, image, element, extra = "") {
    return `<div class="pcell" style="background:${ELEMENT_SOFT[element] || "#F7F8FA"};${extra}">
    <div class="hj" style="color:${ELEMENT_COLOR[element] || "var(--ink)"}">${hanja}</div>
    <div class="hg">${hangul}</div>
    <div class="im">${esc(image)}</div>
  </div>`;
  }
  function wongukHtml(sd, openKey = "day") {
    const maxN = Math.max(...sd.bars.map((b) => b.n), 1);
    const maxG = Math.max(...sd.godBars.map((b) => b.n), 1);
    const open = sd.panels && sd.panels[openKey] ? openKey : "day";
    const pillars = sd.pillars.map((p) => `<button type="button" class="pillar ${p.isDay ? "day" : ""} ${p.key === open ? "on" : ""}" data-act="pillar" data-key="${p.key}" aria-pressed="${p.key === open}" aria-label="${p.label} \uB73B\uACFC \uC790\uB9AC \uD480\uC774 \uBCF4\uAE30">
      <div class="pos">${p.label}</div>
      ${pillarCell("", p.stemHanja, p.stem, p.stemImage, p.stemElement)}
      ${pillarCell("", p.branchHanja, p.branch, p.branchImage, p.branchElement)}
      <div class="pgod">${[p.stemGod, p.branchGod].filter(Boolean).join(" \xB7 ") || "\uB098"}</div>
    </button>`).join("");
    const unknown = sd.hasHour ? "" : `<button type="button" class="pillar unknown ${open === "hour" ? "on" : ""}" data-act="pillar" data-key="hour" aria-pressed="${open === "hour"}" aria-label="\uC2DC\uC8FC \uB73B\uACFC \uC790\uB9AC \uD480\uC774 \uBCF4\uAE30">
      <div class="pos">\uC2DC\uC8FC</div>
      <div class="pcell tall"><div class="hg">?</div><div class="im">\uC2DC\uAC04 \uBAA8\uB984</div></div>
    </button>`;
    const bars = sd.bars.map((b) => `<div class="ebar" data-element="${b.e}">
      <span class="el" style="color:${b.color}">${b.e}</span>
      <span class="track"><i style="width:${b.n === 0 ? 0 : Math.max(8, Math.round(b.n / maxN * 100))}%;background:${b.color}"></i></span>
      <span class="n">${b.n}</span>
    </div>`).join("");
    const godBars = sd.godBars.map((b) => `<div class="gbar" data-god="${b.group}">
      <span class="gl">${b.label}<small>${b.short}</small></span>
      <span class="track"><i style="width:${b.n === 0 ? 0 : Math.max(8, Math.round(b.n / maxG * 100))}%"></i></span>
      <span class="n">${b.n}</span>
    </div>`).join("");
    const rel = sd.relations.length ? sd.relations.map((r) => `<div class="bullet"><span class="d"></span><span>${esc(r.text)}</span></div>`).join("") : '<p class="small muted" style="margin:2px 0 0">\uD06C\uAC8C \uBD80\uB52A\uD788\uAC70\uB098 \uBB36\uC774\uB294 \uC790\uB9AC \uC5C6\uC774 \uB2F4\uBC31\uD558\uAC8C \uC774\uC5B4\uC9C4 \uC6D0\uAD6D\uC774\uC5D0\uC694.</p>';
    return `<div class="section" data-saju-wonguk>
    <div class="section-title"><h2>\uB0B4 \uC0AC\uC8FC \uC6D0\uAD6D</h2><span class="hint">\uD0DC\uC5B4\uB09C \uC21C\uAC04\uC758 \uAE00\uC790</span></div>
    <div class="card">
      <div class="day-point">\uB098\uB294 <b style="color:${ELEMENT_COLOR[sd.dayElement]}">${sd.stemHanja} ${esc(sd.stem)}</b> \xB7 ${esc(sd.dayPoint)} \xB7 ${esc(sd.dayElementLabel)}\uC758 \uAE30\uC6B4</div>
      <div class="pillars">${pillars}${unknown}</div>
      <p class="tg-hint">\uAE30\uB465\uC744 \uB204\uB974\uBA74 \uADF8 \uC790\uB9AC\uC758 \uAE00\uC790 \uB73B\uACFC \uD480\uC774\uAC00 \uC5F4\uB824\uC694</p>
      ${tenGodPanelHtml(sd, open)}
      ${sd.hasHour || open === "hour" ? "" : '<button class="btn line sm mt12" data-act="open-edit-me" data-hour-cta style="width:100%">\uCD9C\uC0DD\uC2DC\uAC04\uC744 \uB123\uC73C\uBA74 \uC2DC\uC8FC\uAE4C\uC9C0 \uCC44\uC6CC\uC838\uC694</button>'}
      <div class="divider"></div>
      <div class="card-title">\uC624\uD589 \uBC38\uB7F0\uC2A4 <span class="opt2">\uAC15\uD55C ${esc(sd.strong.label)} \xB7 \uBD80\uC871\uD55C ${esc(sd.weak.label)}</span></div>
      <div class="ebars">${bars}</div>
      <div class="enote">
        <div class="erow">
          <span class="etag" style="color:${ELEMENT_COLOR[sd.strong.e]};background:${ELEMENT_SOFT[sd.strong.e]}">\uAC00\uC7A5 \uAC15\uD55C \uAE30\uC6B4 \xB7 ${esc(sd.strong.label)}</span>
          <p>${esc(sd.strong.text)}</p>
        </div>
        <div class="erow">
          <span class="etag weak">\uBD80\uC871\uD55C \uAE30\uC6B4 \xB7 ${esc(sd.weak.label)}</span>
          <p>${esc(sd.weak.text)}${sd.weak.also && sd.weak.also.length ? ` ${sd.weak.also.join("\xB7")} \uAE30\uC6B4\uB3C4 \uD568\uAED8 \uBE44\uC5B4 \uC788\uC5B4\uC694.` : ""}</p>
          <div class="fills"><b>\uC77C\uC0C1\uC5D0\uC11C \uCC44\uC6B0\uB294 \uBC95</b>${sd.weak.fills.map((f) => `<span>${esc(f)}</span>`).join("")}</div>
        </div>
      </div>
      <div class="divider"></div>
      <div class="card-title">\uAE30\uC6B4\uC758 \uAD6C\uC131 <span class="opt2">\uB098 \xB7 \uD45C\uD604 \xB7 \uB3C8 \xB7 \uC77C \xB7 \uBC30\uC6C0</span></div>
      <div class="gbars">${godBars}</div>
      <div class="rel">
        <div class="rel-t">\uC6D0\uAD6D \uC548\uC5D0\uC11C \uC11C\uB85C \uC5BD\uD78C \uC790\uB9AC</div>
        ${rel}
      </div>
    </div>
  </div>`;
  }
  function areasHtml(sd) {
    return `<div class="section" data-saju-areas>
    <div class="section-title"><h2>\uC0AC\uC8FC\uAC00 \uBCF4\uB294 \uB124 \uAC00\uC9C0</h2><span class="hint">\uC77C \xB7 \uB3C8 \xB7 \uC5F0\uC560 \xB7 \uC0AC\uB78C</span></div>
    ${sd.areas.map((a) => `<div class="talk" data-saju-area="${a.key}" style="margin-top:10px">
      <h3>${ICONS[a.icon] || ICONS.heart} ${esc(a.title)}</h3>
      <div class="area-head">${esc(a.head)}</div>
      <p>${esc(a.body)}</p>
      <div class="bullet"><span class="d"></span><span>${esc(a.tip)}</span></div>
    </div>`).join("")}
  </div>`;
  }
  function flowHtml(sd) {
    const y = sd.year;
    const m = sd.month;
    return `<div class="section" data-saju-flow>
    <div class="section-title"><h2>\uC62C\uD574 \xB7 \uC774\uBC88 \uB2EC \uD750\uB984</h2><span class="hint">\uB0B4 \uC6D0\uAD6D\uACFC \uACB9\uCCD0\uC11C</span></div>
    <div class="card" data-saju-year>
      <div class="wrap"><span class="chip rose">${esc(y.label)}</span><span class="chip line">${esc(y.stemGod)}</span><span class="chip line">${esc(y.element)} \uAE30\uC6B4</span></div>
      <div class="flow-head">${esc(y.head)}</div>
      <p class="card-body" style="margin:4px 0 0">${esc(y.body)}</p>
      <div class="kv2"><span class="k">\uC7A1\uC744 \uAE30\uD68C</span><span class="v">${esc(y.chance)}</span></div>
      <div class="kv2"><span class="k">\uC870\uC2EC\uD560 \uC810</span><span class="v">${esc(y.caution)}</span></div>
      <div class="float-note">${ICONS.clock}<span>${esc(y.branchLine)}</span></div>
    </div>
    <div class="card mt12" data-saju-month style="margin-top:10px">
      <div class="wrap"><span class="chip violet">${esc(m.label)}</span><span class="chip line">${esc(m.stemGod)}</span></div>
      <div class="flow-head" style="font-size:16px">${esc(m.head)}</div>
      <p class="card-body" style="margin:4px 0 0">${esc(m.body)}</p>
      <div class="kv2"><span class="k">\uC7A1\uC744 \uAE30\uD68C</span><span class="v">${esc(m.chance)}</span></div>
      <div class="kv2"><span class="k">\uC870\uC2EC\uD560 \uC810</span><span class="v">${esc(m.caution)}</span></div>
      <div class="float-note">${ICONS.clock}<span>${esc(m.branchLine)}</span></div>
    </div>
  </div>`;
  }
  function hubItemHtml(item, app2) {
    var _a;
    const done = item.checks ? item.checks.filter((c) => {
      var _a2;
      return (_a2 = app2.checks) == null ? void 0 : _a2[c.id];
    }).length : 0;
    const title = `<div class="hub-k"><span>${esc(item.title)}</span>${item.checks ? `<span class="hub-count" data-check-count>${done}/${item.checks.length}</span>` : ""}</div>`;
    const chip = item.chip ? `<div class="hub-chip-line"><span class="chip rose">${esc(item.chip)}</span></div>` : "";
    const body = item.body ? `<div class="hub-v">${esc(item.body)}</div>` : "";
    const rows = item.rows ? `<div class="hub-rows">${item.rows.map((r) => `<div class="hub-row"><span class="hr-k">${esc(r.k)}</span><span class="hr-v">${esc(r.v)}</span></div>`).join("")}</div>` : "";
    const chips = item.chips ? `<div class="hub-chips">${item.chips.map((c) => `<span class="hub-chip"><b>${esc(c.k)}</b>${esc(c.v)}</span>`).join("")}</div>` : "";
    const links = ((_a = item.links) == null ? void 0 : _a.length) ? `<div class="hub-links">${item.links.map((l) => `<button class="hub-person ${l.role}" data-act="open-person" data-id="${l.id}" data-hub-person="${l.role}">
      <span class="hp-top"><b>${esc(l.name)}</b><span class="hp-score">${l.score}</span></span>
      <span class="hp-line">${esc(l.line)}</span>
    </button>`).join("")}</div>` : "";
    const empty = item.empty ? `<p class="hub-note">${esc(item.empty)}</p>` : "";
    const checks = item.checks ? `<div class="hub-checks">${item.checks.map((c) => {
      var _a2;
      const on = Boolean((_a2 = app2.checks) == null ? void 0 : _a2[c.id]);
      return `<button class="hub-check ${on ? "on" : ""}" data-act="check-item" data-check="${c.id}" aria-pressed="${on}">
        <span class="hbox">${on ? ICONS.check : ""}</span><span class="htxt">${esc(c.text)}</span></button>`;
    }).join("")}</div>` : "";
    const share = item.share ? `<button class="btn line sm hub-share" data-act="open-today-share">${ICONS.share} \uBD80\uC801 \uCE74\uB4DC\uB85C \uC800\uC7A5</button>` : "";
    return `<div class="hub-item" data-hub-item="${item.key}">
    ${title}${chip}${body}${rows}${chips}${links}${empty}${checks}${share}
  </div>`;
  }
  function hubChapterHtml(ch, app2) {
    return `<div class="section" data-hub-chapter="${ch.key}">
    <div class="section-title"><h2>${esc(ch.title)}</h2></div>
    <div class="card hub-card">${ch.items.map((item) => hubItemHtml(item, app2)).join("")}</div>
  </div>`;
  }
  function hubSummaryHtml(h) {
    const dec = h.summary.decision;
    const cls = dec.code === "O" ? "go" : dec.code === "X" ? "stop" : "half";
    return `<div class="card today-card hub-summary" data-hub-summary>
    <div class="today-top">
      <div style="flex:1;min-width:0">
        <div class="today-day">${esc(h.dateLabel)}</div>
        <div class="today-element">${esc(h.iljinLabel)} <span class="sep">\xB7</span> ${esc(h.elementLabel)}</div>
        <span class="today-tier ${h.tier}" data-hub-tier>\uC624\uB298 \uC9C0\uC218 \xB7 ${esc(h.tierWord)}</span>
      </div>
      <div class="today-score">
        ${ring(h.score, 88)}
        <div class="today-score-cap">\uC624\uB298\uC758 \uC9C0\uC218</div>
      </div>
    </div>
    <div class="today-head" data-hub-headline>${esc(h.summary.headline)}</div>
    <p class="hub-line" data-hub-line>${esc(h.summary.line)}</p>
    <div class="hub-signal ${cls}" data-hub-decision data-code="${dec.code}">
      <span class="sig">${dec.code}</span>
      <div><b>\uC624\uB298 \uACB0\uC815, \uBC00\uAE4C \uB9D0\uAE4C \xB7 ${esc(dec.label)}</b><span>${esc(dec.why)}</span></div>
    </div>
    <div class="hub-two">
      <div class="ht"><span>\uD53C\uD560 \uC2E4\uC218</span><b data-hub-mistake>${esc(h.summary.mistake)}</b></div>
      <div class="ht"><span>\uBA39\uD788\uB294 \uD55C \uC218</span><b data-hub-move>${esc(h.summary.move)}</b></div>
    </div>
  </div>`;
  }
  function renderToday(app2) {
    const h = app2.todayHub;
    const me = app2.me;
    if (!me || !h) return renderOnboarding(app2);
    const st = app2.state.me || {};
    return `${header("\uC624\uB298", `${h.dateLabel} \xB7 ${h.iljinLabel}`)}
  <div class="page" data-page="today" data-today-hub>
    <div class="hub-mini" data-hub-mini>
      ${avatar(st.name || "\uB098", "sm")}
      <div class="hm-t"><b>${esc(st.name || "\uB098")}</b><span>${esc(birthLabel(st))}${st.mbti ? ` \xB7 ${esc(st.mbti)}` : ""}</span></div>
      <button class="icon-btn" data-act="open-edit-me" aria-label="\uB0B4 \uC815\uBCF4 \uC218\uC815">${ICONS.edit}</button>
    </div>
    ${hubSummaryHtml(h)}
    ${h.chapters.map((ch) => hubChapterHtml(ch, app2)).join("")}
    <p class="foot-note">\uC624\uB298 \uC6B4\uC138\uB294 \uB0B4 \uC0AC\uC8FC\uC640 \uC624\uB298 \uB0A0\uC9DC\uB85C \uB9E4\uC77C \uC0C8\uB85C \uACC4\uC0B0\uB3FC\uC694. \uC7AC\uBBF8\uB85C \uBCF4\uB294 \uCF58\uD150\uCE20\uC774\uACE0, \uC0AC\uB78C\uC744 \uB2E8\uC815\uD558\uC9C0 \uC54A\uC544\uC694.</p>
  </div>
  ${nav("today")}`;
  }
  function renderMe(app2) {
    var _a;
    const me = app2.me;
    const r = app2.self;
    if (!me || !r) return renderOnboarding(app2);
    const has = r.core.hasMbti;
    const sd = app2.sajuDetail;
    const invite = inviteUrl({ n: app2.state.me.name || "\uB098", b: app2.state.me.birth, t: app2.state.me.time || "", g: app2.state.me.gender || "F", m: app2.state.me.mbti || "" });
    const cardIcon = { easy: ICONS.heart, tiring: ICONS.warn, fight: ICONS.bolt, cheat: ICONS.key };
    return `${header("\uB0B4 \uC0AC\uC8FC", has ? "\uB0B4 \uC0AC\uC8FC \xD7 MBTI \uB9AC\uD3EC\uD2B8" : "\uB0B4 \uC0AC\uC8FC \uAE30\uBCF8 \uB9AC\uD3EC\uD2B8")}
  <div class="page" data-page="self" data-self-stage="${r.stage}">
    <div class="card summary">
      <div class="inline" style="gap:14px">
        ${avatar(app2.state.me.name || "\uB098", "lg")}
        <div style="flex:1">
          <div style="font-size:20px;font-weight:800;letter-spacing:-.03em">${esc(r.name)}</div>
          <div class="wrap" style="margin-top:6px">
            ${r.mbti ? `<span class="chip violet">${r.mbti}</span>` : '<span class="chip">MBTI \uBAA8\uB984</span>'}
            <span class="chip ${r.weights.mbti ? r.weights.mode === "4ju" ? "mint" : "amber" : "line"}">${esc(r.weights.label)}</span>
            <span class="chip line">${birthLabel(app2.state.me)}</span>
          </div>
        </div>
      </div>
      <div class="badges" style="margin-top:14px">
        <span class="chip rose" data-self-weights>${esc(r.weights.badge)}</span>
        ${has ? '<span class="chip line">\uC0AC\uC8FC\uAC00 \uC18D \xB7 MBTI\uAC00 \uAC89</span><button class="chip chip-btn" data-act="open-mbti-unlock" data-target="me">MBTI \uBC14\uAFB8\uAE30</button>' : '<span class="chip line">MBTI \uB123\uC73C\uBA74 \uAC89\uACFC \uC18D\uAE4C\uC9C0</span>'}
      </div>
      <div class="nick" data-self-nick>${esc(r.character.nickname)}</div>
      <div class="tag">${esc(r.character.tag)}</div>
      <div class="fact mt12" data-self-fact>${esc(r.character.fact)}</div>
    </div>

    ${sd ? wongukHtml(sd, ((_a = app2.ui) == null ? void 0 : _a.pillar) || "day") : ""}
    ${sd ? areasHtml(sd) : ""}
    ${sd ? flowHtml(sd) : ""}

    <div class="section">
      <div class="section-title"><h2>\uB098\uC758 \uD575\uC2EC \uACB0</h2><span class="hint">${has ? "\uD0C0\uACE0\uB09C \uAE30\uC9C8 \xD7 MBTI" : "\uD0C0\uACE0\uB09C \uAE30\uC9C8"}</span></div>
      <div class="card">
        <div class="wrap" style="margin-bottom:10px">
          <span class="chip rose" data-self-core-label>${esc(r.core.label)}</span>
          ${has ? '<span class="chip line">\uC0AC\uC8FC\uAC00 \uC18D \xB7 MBTI\uAC00 \uAC89</span>' : ""}
        </div>
        <div class="lens" data-self-core="innate">
          <div class="who">\uD0C0\uACE0\uB09C \uAE30\uC9C8</div>
          <p>${esc(r.core.innate)}</p>
        </div>
        ${has ? `<div class="lens" data-self-core="visible">
          <div class="who">\uAC89\uC73C\uB85C \uBCF4\uC774\uB294 \uB098 vs \uC18D ${r.core.headline ? `\xB7 ${esc(r.core.headline)}` : ""}</div>
          ${r.core.axes.map((l) => `<div class="bullet" data-core-line="${l.kind}"><span class="d"></span><span>${esc(l.text)}</span></div>`).join("")}
        </div>` : ""}
      </div>
      ${!has ? lockCard({
      attr: "core",
      title: "\uAC89\uACFC \uC18D \uAD50\uCC28 \uBD84\uC11D",
      teasers: r.core.locked.core,
      line: "MBTI\uB97C \uCD94\uAC00\uD558\uBA74 \uB0B4 \uAC89\uACFC \uC18D \uC785\uCCB4 \uBD84\uC11D \xB7 \uC2E4\uC804 \uAD00\uACC4 \uB9E4\uB274\uC5BC\uAE4C\uC9C0 \uC804\uBD80 \uC5F4\uB824\uC694.",
      act: "open-mbti-unlock",
      target: "me",
      cta: "MBTI \uB123\uACE0 \uC5F4\uAE30"
    }) : ""}
    </div>

    <div class="section">
      <div class="section-title"><h2>\uC0AC\uC8FC\uAC00 \uB9D0\uD558\uB294 \uB0B4 \uAD00\uACC4 \uACB0</h2><span class="hint">4\uAC00\uC9C0</span></div>
      ${r.cards.map((c) => c.locked ? `<div class="lock" data-locked="cheat" style="margin-top:10px">
        <div class="lock-top"><span class="lock-ic">${ICONS.lock}</span><span class="lock-title">${esc(c.title)}</span><span class="lock-badge">\uC7A0\uAE08</span></div>
        <p class="lock-line">MBTI\uB97C \uB123\uC73C\uBA74 \uB098\uB97C \uC5EC\uB294 \uB9D0\uD22C\uC640 \uB2EB\uD788\uB294 \uB9D0\uC774 \uAC19\uC774 \uB098\uC634.</p>
        <button class="btn rose sm" data-act="open-mbti-unlock" data-target="me">MBTI \uB123\uACE0 \uC5F4\uAE30</button>
      </div>` : `<div class="talk" data-self-card="${c.key}">
        <h3>${cardIcon[c.key] || ICONS.heart} ${esc(c.title)}</h3>
        ${c.body ? `<p>${esc(c.body)}</p>` : ""}
        ${(c.bullets || []).map((b) => `<div class="bullet"><span class="d"></span><span>${esc(b)}</span></div>`).join("")}
        ${c.note ? `<p class="small muted" style="margin:8px 0 0">${esc(c.note)}</p>` : ""}
      </div>`).join("")}
    </div>

    <div class="section" data-manual-section>
      <div class="section-title"><h2>\uC2E4\uC804 \uAD00\uACC4 \uB9E4\uB274\uC5BC</h2><span class="hint">${has ? "\uAC89 \xD7 \uC18D" : "MBTI \uD574\uAE08"}</span></div>
      ${has && r.manual ? `
        <div class="card" data-manual-head>
          <div class="wrap">
            <span class="chip violet">${r.mbti}</span>
            <span class="chip line">${esc(r.manual.badge)}</span>
          </div>
          <div class="nick" style="font-size:19px;margin-top:10px">${esc(r.manual.headline)}</div>
          <p class="small muted" style="margin:6px 0 0">\uAC89 = MBTI\uB85C \uC2E4\uC81C \uC6C0\uC9C1\uC774\uB294 \uBC29\uC2DD \xB7 \uC18D = \uC0AC\uC8FC\uB85C \uD0C0\uACE0\uB09C \uACB0</p>
        </div>
        ${r.manual.cards.map((c) => `<div class="talk" data-manual-card="${c.key}" style="margin-top:10px">
          <h3>${ICONS.bolt} ${esc(c.title)}</h3>
          <div class="kv"><span class="k">\uAC89</span><span class="v">${esc(c.outer)}</span></div>
          <div class="kv"><span class="k">\uC18D</span><span class="v">${esc(c.inner)}</span></div>
        </div>`).join("")}
        <div class="talk good" data-manual-attack style="margin-top:10px">
          <h3>${ICONS.key} \uC0C1\uB300\uAC00 \uB098\uB97C \uC5EC\uB294 \uBC95</h3>
          <div class="kv"><span class="k">\uC5F4\uB9BC</span><span class="v">${esc(r.manual.attack.approach)}</span></div>
          <div class="kv"><span class="k">\uB2EB\uD798</span><span class="v">${esc(r.manual.attack.avoid)}</span></div>
          ${r.manual.attack.letters.map((t) => `<div class="bullet"><span class="d"></span><span>${esc(t)}</span></div>`).join("")}
        </div>` : lockCard({
      attr: "manual",
      title: "\uC2E4\uC804 \uD589\uB3D9\xB7\uAC08\uB4F1\xB7\uAD00\uACC4 \uB9E4\uB274\uC5BC",
      teasers: r.core.locked.manual,
      line: "MBTI\uB97C \uCD94\uAC00\uD558\uBA74 \uB0B4 \uAC89\uACFC \uC18D \uC785\uCCB4 \uBD84\uC11D \xB7 \uC2E4\uC804 \uAD00\uACC4 \uB9E4\uB274\uC5BC\uAE4C\uC9C0 \uC804\uBD80 \uC5F4\uB824\uC694.",
      act: "open-mbti-unlock",
      target: "me",
      cta: "MBTI \uB123\uACE0 \uC5F4\uAE30"
    })}
    </div>

    <div class="card mt16">
      <div class="row">
        <button class="btn rose" data-act="open-self-share">${ICONS.share} \uB0B4 \uCE74\uB4DC \uC800\uC7A5</button>
        <button class="btn line" data-act="open-invite" style="flex:0 0 124px">\uCD08\uB300 \uB9C1\uD06C</button>
      </div>
      <p class="foot-note" style="margin:10px 0 0">\uCE74\uD1A1 \uD504\uB85C\uD544\xB7\uC2A4\uD1A0\uB9AC\uC5D0 \uADF8\uB300\uB85C \uC62C\uB9AC\uB294 4:5 \uCE74\uB4DC. ${has ? "\uC9C0\uAE08 \uB9AC\uD3EC\uD2B8 \uADF8\uB300\uB85C \uD55C \uC7A5\uC5D0 \uB2F4\uAE40." : "\uC9C0\uAE08\uC740 \uC0AC\uC8FC \uAE30\uBCF8 \uCE74\uB4DC\uB85C \uC800\uC7A5\uB418\uACE0, MBTI\uB97C \uB123\uC73C\uBA74 \uB354 \uCC44\uC6CC\uC838\uC694."}</p>
    </div>

    <div class="section">
      <div class="talk good" data-self-cta>
        <h3>${ICONS.plus} \uC774\uC81C \uB204\uAD6C\uB791 \uCF00\uBBF8 \uBCFC\uB798?</h3>
        <p>\uC0C1\uB300 \uC0DD\uC77C\uB9CC \uC54C\uBA74 \uC0AC\uC8FC \uAE30\uBCF8 \uCF00\uBBF8\uAC00 \uBC14\uB85C \uB098\uC634. \uBAA8\uB974\uBA74 \uB0B4 \uCD08\uB300 \uB9C1\uD06C\uB97C \uBCF4\uB0B4\uC11C \uBC1B\uC544\uB0B4\uBA74 \uB428.</p>
        <button class="btn rose mt12" data-act="open-add">\uC0C1\uB300 \uCD94\uAC00\uD558\uAE30</button>
        <button class="btn line mt8" data-act="copy-invite" data-url="${esc(invite)}">${ICONS.copy} \uCD08\uB300 \uB9C1\uD06C \uBCF5\uC0AC</button>
      </div>
    </div>

    <div class="evidence" data-self-evidence>
      ${r.chips.map((c) => `<span class="chip">${esc(c)}</span>`).join("")}
    </div>
    <p class="foot-note">\uC0AC\uC8FC\uAC00 \uBF08\uB300\uB97C, MBTI\uAC00 \uC2E4\uC81C \uC791\uB3D9 \uBC29\uC2DD\uC744 \uB9E1\uC558\uC5B4\uC694. \uC7AC\uBBF8\uB85C \uBCF4\uB294 \uCF58\uD150\uCE20\uC774\uACE0 \uC0AC\uB78C\uC744 \uB2E8\uC815\uD558\uC9C0 \uC54A\uC544\uC694. \uB0B4 \uC815\uBCF4\uB294 \uC774 \uAE30\uAE30\uC5D0\uB9CC \uC548\uC804\uD558\uAC8C \uC800\uC7A5\uB3FC\uC694.</p>

    <div class="stack mt16">
      <button class="btn line" data-act="open-edit-me">\uB0B4 \uC815\uBCF4 \uC218\uC815</button>
      <button class="btn-ghost" data-act="reset" style="margin:4px auto 0">\uCC98\uC74C\uBD80\uD130 \uB2E4\uC2DC \uC2DC\uC791\uD558\uAE30</button>
    </div>
  </div>
  ${nav("me")}`;
  }
  function renderGroup(app2) {
    var _a, _b;
    const g = app2.group;
    if (!g) return renderMe(app2);
    const invite = inviteUrl({ n: app2.state.me.name || "\uB098", b: app2.state.me.birth, t: app2.state.me.time || "", g: app2.state.me.gender || "F", m: app2.state.me.mbti || "" });
    const hookPerson = g.elementGap ? `${ELEMENT_HOOK[g.elementGap]} (${ELEMENT_LABEL[g.elementGap]} \uAE30\uC6B4)` : g.mbtiGap ? `${MBTI_HOOK[g.mbtiGap]} (${g.mbtiGap})` : "";
    return `${header("\uADF8\uB8F9 \uD1A0\uD06C", `${g.members.length}\uBA85 \xB7 ${g.pairs.length}\uC30D`, `<button class="btn xs line" data-act="tab" data-tab="people">\uBAA9\uB85D</button>`, { back: true })}
  <div class="page" data-page="group">
    <div class="card">
      <div class="inline" style="gap:-4px;flex-wrap:wrap;gap:8px">
        ${g.members.map((m) => `<div class="inline" style="gap:6px">${avatar(m.name, "sm")}<span class="small" style="font-weight:700">${esc(m.name)}</span></div>`).join("")}
      </div>
      <div class="divider"></div>
      <div class="inline" style="gap:16px">
        ${ring(g.avg, 84)}
        <div style="flex:1">
          <div class="fact">${g.avg >= 75 ? "\uC774 \uC870\uD569\uC740 \uADF8\uB0E5 \uBAA8\uC5EC\uB3C4 \uC798 \uB180\uC544\uC694." : g.avg >= 62 ? "\uBAA8\uC774\uBA74 \uC7AC\uBC0C\uB294\uB370, \uD55C \uBA85\uC774 \uC911\uAC04\uC5D0\uC11C \uC815\uB9AC\uD574\uC918\uC57C \uD574\uC694." : "\uBAA8\uC774\uBA74 \uAC01\uC790 \uB2E4\uB978 \uB370\uB85C \uD769\uC5B4\uC9C0\uB294 \uC870\uD569\uC774\uC5D0\uC694. \uADF8\uB798\uB3C4 \uADF8\uAC8C \uB9E4\uB825\uC774\uC5D0\uC694."}</div>
          <div class="small muted mt8">${GROUP_LINE[g.members.length % GROUP_LINE.length]}</div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="section-title"><h2>\uBD84\uC704\uAE30 \uB2F4\uB2F9</h2></div>
      <div class="talk good">
        <h3>${ICONS.heart} ${esc(MOOD_MAKER[g.moodPerson.dayElement] || "\uBD84\uC704\uAE30 \uB2F4\uB2F9")}</h3>
        <div class="inline" style="gap:10px">
          ${avatar(g.moodPerson.name, "sm")}
          <div style="flex:1"><b style="font-size:15px">${esc(g.moodPerson.name)}</b>
            <div class="small muted">${((_b = (_a = MOOD_MAKER_LINE)[g.moodPerson.dayElement]) == null ? void 0 : _b.call(_a, esc(g.moodPerson.name))) || ""}</div></div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="section-title"><h2>\uC30D\uBCC4 \uCF00\uBBF8 \uB7AD\uD0B9</h2><span class="hint">${g.pairs.length}\uC30D</span></div>
      <div class="card">
        <div class="rank">
          ${g.pairs.map((p, i) => `<div class="rank-row ${i === 0 ? "top" : ""} ${i === g.pairs.length - 1 ? "bad" : ""}">
            <span class="nm">${esc(p.a.name)} \xD7 ${esc(p.b.name)}</span>
            <span class="bar"><i style="width:${p.score}%"></i></span>
            <span class="sc">${p.score}</span>
          </div>`).join("")}
        </div>
        <div class="divider"></div>
        <div class="kv" style="display:flex;gap:8px;font-size:13.5px;color:#4E5968;font-weight:600">
          <span style="color:#8B95A1;font-weight:700;flex:0 0 46px">\uCDA9\uB3CC</span>
          <span>${esc(g.conflict.a.name)} \xD7 ${esc(g.conflict.b.name)} \u2014 ${esc(g.conflict.nickname)} (${g.conflict.score})</span>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="section-title"><h2>\uBE48\uC790\uB9AC \uCD08\uB300</h2></div>
      <div class="talk">
        <h3>${ICONS.plus} \uC5EC\uAE30\uC5D0 \uD55C \uBA85 \uB354 \uBD80\uB974\uBA74 \uD310\uC774 \uC644\uC131\uB428</h3>
        <p><b style="color:#191F28">${esc(hookPerson)}</b> \uD55C \uBA85\uC774\uBA74 \uC774 \uC870\uD569\uC758 \uBE48\uC790\uB9AC\uAC00 \uCC44\uC6CC\uC838\uC694.</p>
        <div class="link-box mt12"><span>${esc(invite)}</span></div>
        <button class="btn rose sm mt12" data-act="copy-invite" data-url="${esc(invite)}">${ICONS.copy} \uCD08\uB300 \uB9C1\uD06C \uBCF5\uC0AC</button>
      </div>
    </div>
  </div>
  ${nav("people")}`;
  }
  function renderInvite(app2) {
    const inv = app2.invite;
    if (!inv) return renderOnboarding(app2);
    const done = app2.invitePair;
    if (done) {
      const { pair } = done;
      const full = pair.mbtiStage === "full";
      return `${header("\uCF00\uBBF8 \uCD08\uB300\uC7A5", `${inv.n}\uB2D8\uC758 \uCD08\uB300`, "", { back: false })}
    <div class="page" data-page="invite-result">
      <div class="card summary mt8">
        <div class="badges">
          <span class="chip rose" data-invite-weights>${esc(pair.weights.badge)}</span>
          <span class="chip line">${pair.tone.label}</span>
        </div>
        <div class="nick">${esc(pair.nickname)}</div>
        <div class="tag">${esc(pair.a.name)} \xD7 ${esc(pair.b.name)}</div>
        <div class="score-row">${ring(pair.score)}<div class="fact">${esc(pair.factBomb)}</div></div>
        <div class="float-note">${ICONS.heart}<span>${pair.band.label} \xB7 ${pair.band.line}</span></div>
      </div>
      <div class="talk mt12">
        <h3>${ICONS.heart} \uB458\uC774 \uB9CC\uB098\uBA74 \uC2DC\uAC04 \uC21C\uC0AD</h3>
        <p>${esc(talkOf(pair, "usual").point)}</p>
      </div>
      <div class="talk warn">
        <h3>${ICONS.warn} \uC774 \uB9D0 \uAEBC\uB0B4\uBA74 \uBD84\uC704\uAE30 \uC2F8\uD574\uC9D0</h3>
        ${talkOf(pair, "usual").bans.slice(0, 2).map((t) => `<div class="bullet"><span class="d"></span><span>${esc(t)}</span></div>`).join("")}
      </div>
      ${full ? `<div class="talk good">
        <h3>${ICONS.bolt} \uC2E4\uC804 \uB9E4\uB274\uC5BC \xB7 ${esc(pair.fn.headline)}</h3>
        ${pair.fn.synergy.slice(0, 2).map((t) => `<div class="bullet"><span class="d"></span><span>${esc(t)}</span></div>`).join("")}
        <div class="kv" style="margin-top:10px"><span class="k">${esc(pair.manual.name)} \uC5F4\uB9BC</span><span class="v">${esc(pair.manual.approach)}</span></div>
      </div>` : lockCard({
        attr: "pair-manual",
        title: "\uC2E4\uC804 \uAD00\uACC4 \uB9E4\uB274\uC5BC",
        teasers: LOCK_TEASERS.pair,
        line: "\uB0B4 MBTI\uB97C \uB123\uC73C\uBA74 \uD604\uC2E4 \uAC08\uB4F1\xB7\uC18C\uD1B5\xB7\uACF5\uB7B5 \uB9E4\uB274\uC5BC\uAE4C\uC9C0 \uC804\uBD80 \uC5F4\uB824\uC694.",
        act: "invite-restart",
        cta: "MBTI \uB123\uACE0 \uB2E4\uC2DC \uBCF4\uAE30"
      })}
      <div class="stack mt16">
        <button class="btn rose" data-act="invite-save">\uB0B4 \uC0AC\uB78C\uB4E4\uC5D0 \uC800\uC7A5\uD558\uACE0 \uC804\uCCB4 \uBCF4\uAE30</button>
        <button class="btn line" data-act="invite-restart">\uB2E4\uB978 \uC0AC\uB78C\uC73C\uB85C \uB2E4\uC2DC \uBCF4\uAE30</button>
      </div>
      <p class="foot-note">\uCD08\uB300\uC7A5\uC73C\uB85C \uB9CC\uB4E0 \uCF00\uBBF8\uC608\uC694. \uC800\uC7A5\uD558\uBA74 \uC774 \uAE30\uAE30 \uBAA9\uB85D\uC5D0 \uB0A8\uC544\uC694.</p>
    </div>`;
    }
    return `${header("\uCF00\uBBF8 \uCD08\uB300\uC7A5", "\uAC00\uC785 \uC5C6\uC774 \uBC14\uB85C")}
  <div class="page" data-page="invite">
    <div class="hero">
      <h1>${esc(inv.n)}\uB2D8\uC774<br/><span class="grad">\uCF00\uBBF8 \uCD08\uB300\uC7A5</span>\uC744 \uBCF4\uB0C8\uC5B4\uC694</h1>
      <p>\uB0B4 \uC0DD\uC77C\uB9CC \uB123\uC5B4\uB3C4 \uC0AC\uC8FC \uAE30\uBCF8 \uCF00\uBBF8\uAC00 \uBC14\uB85C \uB098\uC640\uC694. MBTI\uB294 \uB098\uC911\uC5D0.</p>
    </div>
    <div class="card mt16">
      <div class="inline" style="gap:12px">
        ${avatar(inv.n, "lg")}
        <div><div style="font-size:16px;font-weight:800">${esc(inv.n)}</div>
          <div class="small muted">${birthLabel(inv)} ${inv.m ? `\xB7 ${inv.m}` : ""}</div></div>
      </div>
    </div>
    <form id="form-invite" autocomplete="off" class="card mt12">
      <div class="card-title">\uB0B4 \uC815\uBCF4</div>
      <div class="field"><div class="label">\uB0B4 \uBCC4\uBA85</div>
        <input class="input" id="iv-name" placeholder="\uB098" value="\uB098" maxlength="12"/></div>
      <div class="field"><div class="label">\uC0DD\uB144\uC6D4\uC77C</div>
        <input class="input" type="date" id="iv-birth" min="1900-01-01" max="2026-12-31"/></div>
      <div class="field">${timeField("iv", "")}</div>
      <div class="field"><div class="label">\uC131\uBCC4</div>${genderSeg("iv", "F")}</div>
      <div class="field"><div class="label">MBTI <span class="opt">\uC120\uD0DD \xB7 \uBAB0\uB77C\uB3C4 \uC9C0\uAE08 \uACB0\uACFC \uB098\uC634</span></div>
        <select class="select" id="iv-mbti">${mbtiOptions("")}</select></div>
      <button type="submit" class="btn rose mt16">\uCF00\uBBF8 \uC5F4\uAE30</button>
    </form>
    <p class="foot-note">\uC7AC\uBBF8\uB85C \uBCF4\uB294 \uCF58\uD150\uCE20\uC608\uC694. \uB0B4 \uC815\uBCF4\uB294 \uC774 \uAE30\uAE30\uC5D0\uB9CC \uC548\uC804\uD558\uAC8C \uC800\uC7A5\uB3FC\uC694.</p>
  </div>`;
  }

  // src/ui/share.js
  var W = 1080;
  var H = 1350;
  var PAD = 76;
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function wrapText(ctx, text, maxWidth, maxLines = 99) {
    const chars = Array.from(String(text));
    const lines = [];
    let line = "";
    for (const ch of chars) {
      const test = line + ch;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = ch;
        if (lines.length === maxLines) break;
      } else {
        line = test;
      }
    }
    if (line && lines.length < maxLines) lines.push(line);
    if (lines.length === maxLines) lines[maxLines - 1] = lines[maxLines - 1].replace(/.$/, "\u2026");
    return lines;
  }
  function drawLines(ctx, lines, x, y, lh) {
    lines.forEach((l, i) => ctx.fillText(l, x, y + lh * i));
  }
  function drawShareCard(canvas, data) {
    const ctx = canvas.getContext("2d");
    canvas.width = W;
    canvas.height = H;
    const font = "'Pretendard Variable', Pretendard, -apple-system, 'Apple SD Gothic Neo', sans-serif";
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, W, H);
    const glow = ctx.createRadialGradient(W - 80, 60, 20, W - 80, 60, 620);
    glow.addColorStop(0, "rgba(255,90,94,0.20)");
    glow.addColorStop(0.55, "rgba(255,90,94,0.06)");
    glow.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);
    const glow2 = ctx.createRadialGradient(60, H - 40, 20, 60, H - 40, 560);
    glow2.addColorStop(0, "rgba(124,92,255,0.14)");
    glow2.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#191F28";
    ctx.font = `800 30px ${font}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    roundRect(ctx, PAD, 74, 34, 34, 12);
    const bg = ctx.createLinearGradient(PAD, 74, PAD + 34, 108);
    bg.addColorStop(0, "#FF7A7D");
    bg.addColorStop(1, "#7C5CFF");
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = `800 22px ${font}`;
    ctx.textAlign = "center";
    ctx.fillText("\u2665", PAD + 17, 99);
    ctx.fillStyle = "#191F28";
    ctx.font = `800 30px ${font}`;
    ctx.textAlign = "left";
    ctx.fillText("\uCF00\uBBF8\uD1A1", PAD + 50, 100);
    ctx.fillStyle = "#8B95A1";
    ctx.font = `600 22px ${font}`;
    ctx.textAlign = "right";
    ctx.fillText(data.dateLabel || "", W - PAD, 100);
    ctx.textAlign = "left";
    ctx.fillStyle = "#4E5968";
    ctx.font = `600 30px ${font}`;
    ctx.fillText(`${data.nameA}  \xD7  ${data.nameB}`, PAD, 190);
    ctx.fillStyle = "#191F28";
    ctx.font = `800 72px ${font}`;
    const nickLines = wrapText(ctx, data.nickname, W - PAD * 2, 2);
    drawLines(ctx, nickLines, PAD, 290, 86);
    let cursorY = 290 + nickLines.length * 86;
    ctx.fillStyle = "#8B95A1";
    ctx.font = `600 28px ${font}`;
    ctx.fillText(data.tag || "", PAD, cursorY + 2);
    cursorY += 44;
    const ringX = PAD + 96;
    const ringY = cursorY + 150;
    ctx.beginPath();
    ctx.arc(ringX, ringY, 92, 0, Math.PI * 2);
    ctx.strokeStyle = "#F0F2F5";
    ctx.lineWidth = 16;
    ctx.stroke();
    const grad = ctx.createLinearGradient(ringX - 92, ringY - 92, ringX + 92, ringY + 92);
    grad.addColorStop(0, "#FF8A8D");
    grad.addColorStop(1, "#7C5CFF");
    ctx.beginPath();
    ctx.arc(ringX, ringY, 92, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (data.score / 100));
    ctx.strokeStyle = grad;
    ctx.lineWidth = 16;
    ctx.lineCap = "round";
    ctx.stroke();
    ctx.fillStyle = "#191F28";
    ctx.font = `800 62px ${font}`;
    ctx.textAlign = "center";
    ctx.fillText(String(data.score), ringX, ringY + 12);
    ctx.fillStyle = "#8B95A1";
    ctx.font = `700 20px ${font}`;
    ctx.fillText("/ 100", ringX, ringY + 44);
    ctx.textAlign = "left";
    ctx.fillStyle = "#191F28";
    ctx.font = `800 40px ${font}`;
    ctx.fillText(data.bandLabel || "", PAD + 220, ringY - 24);
    ctx.fillStyle = "#4E5968";
    ctx.font = `600 27px ${font}`;
    const bandLines = wrapText(ctx, data.bandLine || "", W - PAD - (PAD + 220), 3);
    drawLines(ctx, bandLines, PAD + 220, ringY + 20, 38);
    cursorY = ringY + 130;
    ctx.fillStyle = "#191F28";
    ctx.font = `700 36px ${font}`;
    const factLines = wrapText(ctx, data.fact, W - PAD * 2, 4);
    drawLines(ctx, factLines, PAD, cursorY + 44, 52);
    cursorY += 44 + factLines.length * 52 + 26;
    const boxH = 236;
    roundRect(ctx, PAD, cursorY, W - PAD * 2, boxH, 28);
    ctx.fillStyle = "#FFF4F4";
    ctx.fill();
    ctx.fillStyle = "#D93B40";
    ctx.font = `800 26px ${font}`;
    ctx.fillText("\uC774 \uB9D0\uC740 \uD558\uC9C0 \uB9C8", PAD + 34, cursorY + 54);
    ctx.fillStyle = "#4E5968";
    ctx.font = `600 31px ${font}`;
    const banLines = wrapText(ctx, data.ban || "", W - PAD * 2 - 68, 3);
    drawLines(ctx, banLines, PAD + 34, cursorY + 106, 44);
    ctx.strokeStyle = "#EDF0F3";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(PAD, H - 132);
    ctx.lineTo(W - PAD, H - 132);
    ctx.stroke();
    ctx.fillStyle = "#8B95A1";
    ctx.font = `600 23px ${font}`;
    const weightLine = `${data.weights.badge || "\uC0AC\uC8FC \uAE30\uBCF8 \uB9AC\uD3EC\uD2B8"}${data.modeLabel ? ` \xB7 ${data.modeLabel}` : ""}`;
    ctx.fillText(weightLine, PAD, H - 84);
    ctx.textAlign = "right";
    ctx.fillStyle = "#B0B8C1";
    ctx.font = `700 22px ${font}`;
    ctx.fillText("chemitalk", W - PAD, H - 84);
    ctx.textAlign = "left";
  }
  function drawSelfCard(canvas, data) {
    const ctx = canvas.getContext("2d");
    canvas.width = W;
    canvas.height = H;
    const font = "'Pretendard Variable', Pretendard, -apple-system, 'Apple SD Gothic Neo', sans-serif";
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, W, H);
    const glow = ctx.createRadialGradient(W - 80, 60, 20, W - 80, 60, 620);
    glow.addColorStop(0, "rgba(255,90,94,0.20)");
    glow.addColorStop(0.55, "rgba(255,90,94,0.06)");
    glow.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);
    const glow2 = ctx.createRadialGradient(60, H - 40, 20, 60, H - 40, 560);
    glow2.addColorStop(0, "rgba(124,92,255,0.14)");
    glow2.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, W, H);
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    roundRect(ctx, PAD, 74, 34, 34, 12);
    const bg = ctx.createLinearGradient(PAD, 74, PAD + 34, 108);
    bg.addColorStop(0, "#FF7A7D");
    bg.addColorStop(1, "#7C5CFF");
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = `800 22px ${font}`;
    ctx.textAlign = "center";
    ctx.fillText("\u2665", PAD + 17, 99);
    ctx.fillStyle = "#191F28";
    ctx.font = `800 30px ${font}`;
    ctx.textAlign = "left";
    ctx.fillText("\uCF00\uBBF8\uD1A1", PAD + 50, 100);
    ctx.fillStyle = "#8B95A1";
    ctx.font = `600 22px ${font}`;
    ctx.textAlign = "right";
    ctx.fillText(data.dateLabel || "", W - PAD, 100);
    ctx.textAlign = "left";
    ctx.fillStyle = "#4E5968";
    ctx.font = `700 27px ${font}`;
    ctx.fillText(`${data.name} \xB7 ${data.reportLabel || "\uB0B4 \uC0AC\uC8FC \xD7 MBTI"}`, PAD, 190);
    ctx.fillStyle = "#191F28";
    ctx.font = `800 56px ${font}`;
    const nickLines = wrapText(ctx, data.nickname, W - PAD * 2, 2);
    drawLines(ctx, nickLines, PAD, 262, 64);
    const cursorY = 262 + (nickLines.length - 1) * 64;
    ctx.fillStyle = "#8B95A1";
    ctx.font = `600 26px ${font}`;
    ctx.textAlign = "left";
    ctx.fillText(data.tag || "", PAD, cursorY + 52);
    if (data.label) {
      ctx.font = `700 21px ${font}`;
      const lw = ctx.measureText(data.label).width + 34;
      roundRect(ctx, W - PAD - lw, cursorY + 26, lw, 38, 19);
      ctx.fillStyle = "#FFF0F0";
      ctx.fill();
      ctx.fillStyle = "#E0474B";
      ctx.textAlign = "center";
      ctx.fillText(data.label, W - PAD - lw / 2, cursorY + 52);
      ctx.textAlign = "left";
    }
    const factTop = cursorY + 78;
    ctx.font = `600 28px ${font}`;
    const factLines = wrapText(ctx, data.fact, W - PAD * 2 - 64, 2);
    const factH = 44 + factLines.length * 44;
    roundRect(ctx, PAD, factTop, W - PAD * 2, factH, 26);
    ctx.fillStyle = "#F7F8FA";
    ctx.fill();
    ctx.fillStyle = "#191F28";
    drawLines(ctx, factLines, PAD + 32, factTop + 40, 44);
    let y = factTop + factH + 34;
    if (data.innate) {
      ctx.fillStyle = "#8B95A1";
      ctx.font = `700 20px ${font}`;
      ctx.fillText("\uD0C0\uACE0\uB09C \uAE30\uC9C8", PAD, y + 18);
      ctx.fillStyle = "#4E5968";
      ctx.font = `600 25px ${font}`;
      const innateLines = wrapText(ctx, data.innate, W - PAD * 2, 2);
      drawLines(ctx, innateLines, PAD, y + 54, 33);
      y += 54 + innateLines.length * 33 + 20;
    }
    (data.cards || []).slice(0, 4).forEach((c) => {
      roundRect(ctx, PAD, y + 4, 6, 22, 3);
      ctx.fillStyle = "#FF5A5E";
      ctx.fill();
      ctx.fillStyle = "#8B95A1";
      ctx.font = `700 21px ${font}`;
      ctx.fillText(c.title, PAD + 26, y + 22);
      ctx.fillStyle = "#191F28";
      ctx.font = `600 26px ${font}`;
      const lines = wrapText(ctx, c.body || "", W - PAD * 2 - 26, 2);
      drawLines(ctx, lines, PAD + 26, y + 56, 34);
      y += 30 + lines.length * 34 + 24;
    });
    y += 14;
    roundRect(ctx, PAD, y, W - PAD * 2, 136, 26);
    ctx.fillStyle = "#F7F4FF";
    ctx.fill();
    ctx.fillStyle = "#6244E0";
    ctx.font = `800 21px ${font}`;
    ctx.fillText(`\uC624\uB298 \uCEE8\uB514\uC158 \xB7 ${data.balanceLabel || ""}`, PAD + 30, y + 40);
    ctx.fillStyle = "#3B2A82";
    ctx.font = `600 25px ${font}`;
    const tipLines = wrapText(ctx, data.balanceTip || "", W - PAD * 2 - 60, 2);
    drawLines(ctx, tipLines, PAD + 30, y + 76, 32);
    let capY = y + 178;
    let showCaption = true;
    if (data.extra) {
      const top = y + 150;
      const boxH = Math.min(74 + data.extra.lines.length * 28 + 30, H - 170 - top);
      if (boxH >= 100) {
        ctx.save();
        ctx.setLineDash([9, 9]);
        roundRect(ctx, PAD, top, W - PAD * 2, boxH, 24);
        ctx.strokeStyle = "#FFC9CB";
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.restore();
        ctx.fillStyle = "#C2414A";
        ctx.font = `800 21px ${font}`;
        ctx.fillText(data.extra.title, PAD + 30, top + 40);
        ctx.fillStyle = "#6B7280";
        ctx.font = `600 23px ${font}`;
        data.extra.lines.forEach((l, i) => ctx.fillText(l, PAD + 30, top + 76 + i * 28));
        showCaption = false;
      }
    }
    if (showCaption) {
      ctx.textAlign = "center";
      ctx.fillStyle = "#B0B8C1";
      ctx.font = `600 22px ${font}`;
      ctx.fillText(data.caption || "\uB0B4 \uC0AC\uC8FC \xD7 MBTI \uC804\uCCB4 \uACB0\uACFC\uB294 \uCF00\uBBF8\uD1A1\uC5D0\uC11C", W / 2, Math.min(capY, H - 160));
      ctx.textAlign = "left";
    }
    ctx.strokeStyle = "#EDF0F3";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(PAD, H - 132);
    ctx.lineTo(W - PAD, H - 132);
    ctx.stroke();
    ctx.fillStyle = "#8B95A1";
    ctx.font = `600 23px ${font}`;
    const selfWeightLine = `${data.weights.badge || "\uC0AC\uC8FC \uAE30\uBCF8 \uB9AC\uD3EC\uD2B8"}${data.modeLabel ? ` \xB7 ${data.modeLabel}` : ""}`;
    ctx.fillText(selfWeightLine, PAD, H - 84);
    ctx.textAlign = "right";
    ctx.fillStyle = "#B0B8C1";
    ctx.font = `700 22px ${font}`;
    ctx.fillText("chemitalk", W - PAD, H - 84);
    ctx.textAlign = "left";
  }
  function drawTodayCard(canvas, data) {
    const ctx = canvas.getContext("2d");
    canvas.width = W;
    canvas.height = H;
    const font = "'Pretendard Variable', Pretendard, -apple-system, 'Apple SD Gothic Neo', sans-serif";
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, W, H);
    const glow = ctx.createRadialGradient(W - 70, 40, 20, W - 70, 40, 640);
    glow.addColorStop(0, "rgba(255,90,94,0.22)");
    glow.addColorStop(0.55, "rgba(255,90,94,0.06)");
    glow.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);
    const glow2 = ctx.createRadialGradient(60, H - 30, 20, 60, H - 30, 580);
    glow2.addColorStop(0, "rgba(124,92,255,0.16)");
    glow2.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, W, H);
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    roundRect(ctx, PAD, 74, 34, 34, 12);
    const bg = ctx.createLinearGradient(PAD, 74, PAD + 34, 108);
    bg.addColorStop(0, "#FF7A7D");
    bg.addColorStop(1, "#7C5CFF");
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = `800 22px ${font}`;
    ctx.textAlign = "center";
    ctx.fillText("\u2665", PAD + 17, 99);
    ctx.fillStyle = "#191F28";
    ctx.font = `800 30px ${font}`;
    ctx.textAlign = "left";
    ctx.fillText("\uCF00\uBBF8\uD1A1", PAD + 50, 100);
    ctx.fillStyle = "#8B95A1";
    ctx.font = `600 22px ${font}`;
    ctx.textAlign = "right";
    ctx.fillText(data.dateLabel || "", W - PAD, 100);
    ctx.textAlign = "left";
    ctx.fillStyle = "#4E5968";
    ctx.font = `700 28px ${font}`;
    ctx.fillText(`${data.name} \xB7 \uC624\uB298\uC758 \uBD80\uC801`, PAD, 196);
    ctx.fillStyle = "#191F28";
    ctx.font = `800 34px ${font}`;
    ctx.fillText(data.iljinLabel || "", PAD, 246);
    if (data.decision) {
      ctx.font = `800 24px ${font}`;
      const dtxt = `\uC624\uB298 \uACB0\uC815 \xB7 ${data.decision.code} \xB7 ${data.decision.label}`;
      const dw = ctx.measureText(dtxt).width + 40;
      roundRect(ctx, PAD, 276, dw, 48, 24);
      ctx.fillStyle = "#FFF0F0";
      ctx.fill();
      ctx.fillStyle = "#D93B40";
      ctx.textAlign = "center";
      ctx.fillText(dtxt, PAD + dw / 2, 308);
      ctx.textAlign = "left";
    }
    ctx.fillStyle = "#191F28";
    ctx.font = `800 62px ${font}`;
    const lineLines = wrapText(ctx, data.amulet || "", W - PAD * 2, 3);
    drawLines(ctx, lineLines, PAD, 412, 82);
    let y = 412 + (lineLines.length - 1) * 82;
    y += 56;
    ctx.strokeStyle = "#EDF0F3";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(PAD, y);
    ctx.lineTo(W - PAD, y);
    ctx.stroke();
    y += 56;
    ctx.fillStyle = "#8B95A1";
    ctx.font = `700 22px ${font}`;
    ctx.fillText("\uC624\uB298 \uD55C \uC904", PAD, y);
    y += 50;
    ctx.fillStyle = "#4E5968";
    ctx.font = `600 33px ${font}`;
    const headLines = wrapText(ctx, data.headline || "", W - PAD * 2, 4);
    drawLines(ctx, headLines, PAD, y, 46);
    y += (headLines.length - 1) * 46;
    const ringX = PAD + 100;
    const ringY = Math.min(y + 200, 870);
    ctx.beginPath();
    ctx.arc(ringX, ringY, 92, 0, Math.PI * 2);
    ctx.strokeStyle = "#F0F2F5";
    ctx.lineWidth = 16;
    ctx.stroke();
    const grad = ctx.createLinearGradient(ringX - 92, ringY - 92, ringX + 92, ringY + 92);
    grad.addColorStop(0, "#FF8A8D");
    grad.addColorStop(1, "#7C5CFF");
    ctx.beginPath();
    ctx.arc(ringX, ringY, 92, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ((data.score || 0) / 100));
    ctx.strokeStyle = grad;
    ctx.lineWidth = 16;
    ctx.lineCap = "round";
    ctx.stroke();
    ctx.fillStyle = "#191F28";
    ctx.font = `800 62px ${font}`;
    ctx.textAlign = "center";
    ctx.fillText(String(data.score || 0), ringX, ringY + 12);
    ctx.fillStyle = "#8B95A1";
    ctx.font = `700 20px ${font}`;
    ctx.fillText("/ 100", ringX, ringY + 44);
    ctx.textAlign = "left";
    ctx.fillStyle = "#191F28";
    ctx.font = `800 42px ${font}`;
    ctx.fillText(`\uC624\uB298 \uC9C0\uC218 \xB7 ${data.tierWord || ""}`, PAD + 230, ringY - 6);
    ctx.fillStyle = "#8B95A1";
    ctx.font = `600 26px ${font}`;
    ctx.fillText("\uB0B4 \uC0AC\uC8FC\uC640 \uC624\uB298 \uB0A0\uC9DC\uB85C \uACC4\uC0B0\uD55C \uAC12\uC774\uC5D0\uC694", PAD + 230, ringY + 42);
    const boxY = H - 320;
    const boxW = (W - PAD * 2 - 20) / 2;
    [
      { label: "\uD53C\uD560 \uC2E4\uC218", value: data.mistake, bg: "#FFF6F6", fg: "#C2414A" },
      { label: "\uBA39\uD788\uB294 \uD55C \uC218", value: data.move, bg: "#F5F2FF", fg: "#6244E0" }
    ].forEach((b, i) => {
      const x = PAD + i * (boxW + 20);
      roundRect(ctx, x, boxY, boxW, 148, 24);
      ctx.fillStyle = b.bg;
      ctx.fill();
      ctx.fillStyle = b.fg;
      ctx.font = `800 21px ${font}`;
      ctx.textAlign = "left";
      ctx.fillText(b.label, x + 28, boxY + 44);
      ctx.fillStyle = "#191F28";
      ctx.font = `700 27px ${font}`;
      const lines = wrapText(ctx, b.value || "", boxW - 56, 2);
      drawLines(ctx, lines, x + 28, boxY + 88, 36);
    });
    ctx.strokeStyle = "#EDF0F3";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(PAD, H - 132);
    ctx.lineTo(W - PAD, H - 132);
    ctx.stroke();
    ctx.fillStyle = "#8B95A1";
    ctx.font = `600 23px ${font}`;
    ctx.fillText("\uC624\uB298 \uD558\uB8E8 \uBD80\uC801 \xB7 \uB9E4\uC77C \uC0C8\uB85C \uBC14\uB01C", PAD, H - 84);
    ctx.textAlign = "right";
    ctx.fillStyle = "#B0B8C1";
    ctx.font = `700 22px ${font}`;
    ctx.fillText("chemitalk", W - PAD, H - 84);
    ctx.textAlign = "left";
  }
  function downloadCanvas(canvas, filename) {
    return new Promise((resolve) => {
      const url = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = url;
      a.download = filename || "chemi-receipt.png";
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        document.body.removeChild(a);
      }, 100);
      resolve(url);
    });
  }

  // src/main.js
  var KEY = "chemitalk.v1";
  var CHECK_KEY = "chemitalk.checks.v1";
  var EMPTY = { me: null, people: [], lastPair: null };
  function isoOf(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  }
  function loadChecks() {
    try {
      const saved = JSON.parse(localStorage.getItem(CHECK_KEY));
      if (saved && saved.date === isoOf(/* @__PURE__ */ new Date()) && saved.done) return saved.done;
    } catch (e) {
    }
    return {};
  }
  function saveChecks(done) {
    try {
      localStorage.setItem(CHECK_KEY, JSON.stringify({ date: isoOf(/* @__PURE__ */ new Date()), done }));
    } catch (e) {
    }
  }
  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY));
      if (!raw || typeof raw !== "object") return { ...EMPTY };
      const st = { ...EMPTY, ...raw, people: Array.isArray(raw.people) ? raw.people : [] };
      if (!st.lastPair && raw.lastPersonId) st.lastPair = { aId: "me", bId: raw.lastPersonId };
      return st;
    } catch (e) {
      return { ...EMPTY };
    }
  }
  var app = {
    state: loadState(),
    ui: { situation: "usual", accOpen: false, selectMode: false, selected: [], groupIds: [], pillar: "day" },
    tab: "today",
    checks: loadChecks(),
    checkDate: isoOf(/* @__PURE__ */ new Date()),
    todayDataUrl: null,
    todayDate: /* @__PURE__ */ new Date(),
    today: computeTodayIljin(/* @__PURE__ */ new Date()),
    me: null,
    self: null,
    flow: null,
    sajuDetail: null,
    todayFortune: null,
    people: [],
    scores: {},
    pair: null,
    group: null,
    daily: null,
    invite: null,
    invitePair: null,
    shareDataUrl: null,
    selfDataUrl: null
  };
  var sajuCache = /* @__PURE__ */ new Map();
  function decorate(p) {
    const key = `${p.birth}|${p.time || ""}|${p.gender || "F"}`;
    let base = sajuCache.get(key);
    if (!base) {
      base = computeSaju({ birth: p.birth, time: p.time, gender: p.gender });
      sajuCache.set(key, base);
    }
    return { ...base, id: p.id, name: p.name, mbti: p.mbti || "", preset: p.preset || null, raw: p };
  }
  function save() {
    localStorage.setItem(KEY, JSON.stringify(app.state));
  }
  function uid() {
    return `p${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  }
  function derive() {
    var _a;
    app.todayDate = /* @__PURE__ */ new Date();
    app.today = computeTodayIljin(app.todayDate);
    app.me = ((_a = app.state.me) == null ? void 0 : _a.birth) ? decorate({ ...app.state.me, id: "me", name: app.state.me.name || "\uB098" }) : null;
    app.self = app.me ? buildSelfReport(app.me, app.today) : null;
    app.flow = app.me ? computeFlow(app.me, app.todayDate) : null;
    app.sajuDetail = app.me && app.flow ? buildSajuDetail(app.me, app.flow) : null;
    app.todayFortune = app.me && app.self ? buildToday(app.me, app.today, app.self.balance, app.todayDate) : null;
    app.people = app.state.people.filter((p) => p.birth).map(decorate);
    app.scores = {};
    if (app.me) {
      app.people.forEach((p) => {
        app.scores[p.id] = { score: analyzePair(app.me, p, app.today).todayScore };
      });
      app.daily = dailyMatches(app.me, app.people, app.today);
    } else {
      app.daily = null;
    }
    if (app.checkDate !== isoOf(app.todayDate)) {
      app.checkDate = isoOf(app.todayDate);
      app.checks = loadChecks();
    }
    app.todayHub = app.me && app.self ? buildTodayHub(app.me, app.today, app.self, app.daily, app.todayFortune, app.todayDate) : null;
    const lp = app.state.lastPair;
    if (app.me && (lp == null ? void 0 : lp.bId)) {
      const aRaw = lp.aId === "me" ? app.me : app.people.find((p) => p.id === lp.aId);
      const bRaw = app.people.find((p) => p.id === lp.bId);
      app.pair = aRaw && bRaw ? analyzePair(aRaw, bRaw, app.today) : null;
    } else {
      app.pair = null;
    }
    if (app.me && app.ui.groupIds.length) {
      const members = app.ui.groupIds.map((id) => app.people.find((p) => p.id === id)).filter(Boolean);
      app.group = members.length >= 2 ? analyzeGroup(app.me, members, app.today) : null;
    } else {
      app.group = null;
    }
  }
  function currentView() {
    if (app.invite && !app.state.me) return renderInvite(app);
    if (!app.me) return renderOnboarding(app);
    if (app.invite) return renderInvite(app);
    if (app.tab === "group") return renderGroup(app);
    if (app.tab === "people") return renderPeople(app);
    if (app.tab === "me") return renderMe(app);
    if (app.tab === "today") return renderToday(app);
    return renderChemi(app);
  }
  function render() {
    derive();
    const root = document.getElementById("app");
    root.innerHTML = currentView();
    if (app.tab !== "group") window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }
  function readPerson(prefix) {
    var _a, _b, _c, _d;
    const name = (((_a = document.getElementById(`${prefix}-name`)) == null ? void 0 : _a.value) || "").trim();
    const birth = ((_b = document.getElementById(`${prefix}-birth`)) == null ? void 0 : _b.value) || "";
    const timeEl = document.getElementById(`${prefix}-time`);
    const time = timeEl && !timeEl.disabled ? timeEl.value : "";
    const gender = ((_c = document.getElementById(`${prefix}-gender`)) == null ? void 0 : _c.value) || "F";
    const mbti = ((_d = document.getElementById(`${prefix}-mbti`)) == null ? void 0 : _d.value) || "";
    return { name, birth, time, gender, mbti };
  }
  function validatePerson(p, { needName = true } = {}) {
    if (needName && !p.name) return "\uC774\uB984(\uBCC4\uBA85)\uC744 \uB123\uC5B4\uC918";
    if (!p.birth) return "\uC0DD\uB144\uC6D4\uC77C\uC744 \uB123\uC5B4\uC918";
    const y = Number(p.birth.slice(0, 4));
    if (!(y >= 1900 && y <= 2100)) return "\uC0DD\uB144\uC6D4\uC77C\uC744 \uB2E4\uC2DC \uD655\uC778\uD574\uC918";
    return null;
  }
  function openSheet(html) {
    const root = document.getElementById("sheet-root");
    root.innerHTML = `<div class="sheet-wrap on"><div class="sheet-back" data-act="close-sheet"></div><div class="sheet"><div class="sheet-grip"></div>${html}</div></div>`;
    document.body.style.overflow = "hidden";
  }
  function closeSheet() {
    document.getElementById("sheet-root").innerHTML = "";
    document.body.style.overflow = "";
  }
  function sheetAddPerson() {
    const invite = inviteLinkForMe();
    openSheet(`
    <h2>\uC0C1\uB300 \uCD94\uAC00</h2>
    <p class="sub">\uC0DD\uC77C\uB9CC \uB123\uC5B4\uB3C4 \uB3FC\uC694. MBTI\uB294 \uBAB0\uB77C\uB3C4 \uB428.</p>
    <form id="form-add-person" autocomplete="off">
      ${personFormHtml("np")}
      <button type="submit" class="btn rose mt16">\uC800\uC7A5\uD558\uACE0 \uCF00\uBBF8 \uBCF4\uAE30</button>
    </form>
    <div class="divider"></div>
    <p class="small muted" style="margin:0 0 10px">\uC0C1\uB300 \uC0DD\uC77C\uC744 \uBAA8\uB974\uBA74? \uB0B4 \uCD08\uB300 \uB9C1\uD06C\uB97C \uBCF4\uB0B4\uBA74 \uC0C1\uB300\uAC00 \uC9C1\uC811 \uB123\uC5B4\uC694.</p>
    <button class="btn line" data-act="copy-invite" data-url="${esc(invite)}">${ICONS.copy} \uCD08\uB300 \uB9C1\uD06C \uBCF5\uC0AC</button>
  `);
  }
  function sheetEditPerson(person) {
    openSheet(`
    <h2>\uC815\uBCF4 \uC218\uC815</h2>
    <p class="sub">${esc(person.name)}</p>
    <form id="form-edit-person" data-id="${person.id}" autocomplete="off">
      ${personFormHtml("ep", person)}
      <div class="row mt16">
        <button type="button" class="btn line" data-act="remove-person" data-id="${person.id}" style="flex:0 0 96px">\uC0AD\uC81C</button>
        <button type="submit" class="btn rose">\uC800\uC7A5</button>
      </div>
    </form>
  `);
  }
  function sheetEditMe() {
    const me = app.state.me || {};
    openSheet(`
    <h2>\uB0B4 \uC815\uBCF4 \uC218\uC815</h2>
    <p class="sub">\uBC14\uAFB8\uBA74 \uBAA8\uB4E0 \uCF00\uBBF8\uAC00 \uB2E4\uC2DC \uACC4\uC0B0\uB3FC\uC694.</p>
    <form id="form-edit-me" autocomplete="off">
      ${personFormHtml("em", { name: me.name || "\uB098", ...me })}
      <button type="submit" class="btn rose mt16">\uC800\uC7A5</button>
    </form>
  `);
  }
  function sheetMbtiUnlock(target = "me", personId = null) {
    var _a;
    const isMe = target === "me";
    const person = isMe ? null : app.state.people.find((p) => p.id === personId);
    if (!isMe && !person) return;
    const selected = isMe ? ((_a = app.state.me) == null ? void 0 : _a.mbti) || "" : person.mbti || "";
    openSheet(`
    <h2>${isMe ? "\uB0B4 MBTI \uCD94\uAC00" : "\uC0C1\uB300 MBTI \uCD94\uAC00"}</h2>
    <p class="sub">\uD55C \uBC88\uB9CC \uACE0\uB974\uBA74 ${isMe ? "\uB0B4 \uAC89\uACFC \uC18D \uAD50\uCC28 \uBD84\uC11D\xB7\uC2E4\uC804 \uAD00\uACC4 \uB9E4\uB274\uC5BC" : "\uD604\uC2E4 \uAC08\uB4F1\xB7\uC18C\uD1B5\xB7\uACF5\uB7B5 \uB9E4\uB274\uC5BC"}\uC774 \uBC14\uB85C \uC5F4\uB824\uC694.</p>
    ${isMe ? "" : `<p class="small muted" style="margin:0 0 10px">${esc(person.name)}</p>`}
    ${mbtiChoiceGrid(isMe ? "me" : personId, selected)}
    <p class="foot-note">\uC815\uD655\uD558\uC9C0 \uC54A\uC544\uB3C4 \uAD1C\uCC2E\uC544\uC694. \uACB0\uACFC \uBCF4\uACE0 \uBC14\uAFC0 \uC218 \uC788\uACE0, \uBAB0\uB77C\uB3C4 \uC0AC\uC8FC \uAE30\uBCF8 \uACB0\uACFC\uB294 \uADF8\uB300\uB85C \uB0A8\uC544\uC694.</p>
    <button class="btn line mt12" data-act="close-sheet">\uB098\uC911\uC5D0 \uD558\uAE30</button>
  `);
  }
  function sheetInvite(url, title = "\uCF00\uBBF8 \uCD08\uB300\uC7A5") {
    openSheet(`
    <h2>${title}</h2>
    <p class="sub">\uC0C1\uB300\uAC00 \uB9C1\uD06C\uB97C \uC5F4\uBA74 \uC0DD\uC77C\xB7MBTI\uB9CC \uB123\uACE0 \uBC14\uB85C \uCF00\uBBF8\uB97C \uBD10\uC694.</p>
    <div class="link-box" style="margin-top:10px"><span>${esc(url)}</span></div>
    <button class="btn rose mt16" data-act="copy-url" data-url="${esc(url)}">${ICONS.copy} \uB9C1\uD06C \uBCF5\uC0AC</button>
    <p class="foot-note">\uB9C1\uD06C\uC5D0\uB294 \uB0B4\uAC00 \uB123\uC740 \uC774\uB984\xB7\uC0DD\uC77C\xB7\uCD9C\uC0DD\uC2DC\uAC04\xB7\uC131\uBCC4\xB7MBTI\uB9CC \uB2F4\uACA8\uC694. \uACC4\uC815 \uC815\uBCF4\uB294 \uC5C6\uC5B4\uC694.</p>
  `);
  }
  function sheetShare() {
    var _a;
    const pair = app.pair;
    if (!pair) return;
    const sit = app.ui.situation;
    const talk = talkOf(pair, sit);
    const modeLabel = pair.weights.label;
    openSheet(`
    <h2>\uCF00\uBBF8 \uC601\uC218\uC99D</h2>
    <p class="sub">\uCE74\uD1A1\xB7\uC778\uC2A4\uD0C0\uC5D0 \uADF8\uB300\uB85C \uC62C\uB9AC\uB294 4:5 \uC774\uBBF8\uC9C0\uB85C \uC800\uC7A5\uB3FC\uC694</p>
    <form id="form-share" style="position:relative;margin:0">
      <canvas id="share-canvas" class="share-preview" style="position:relative"></canvas>
      <div class="row">
        <button type="button" class="btn line" data-act="close-sheet" style="flex:0 0 96px">\uB2EB\uAE30</button>
        <button type="submit" class="btn rose">${ICONS.share} \uC774\uBBF8\uC9C0 \uC800\uC7A5</button>
      </div>
    </form>
    <p class="foot-note">\uB2E8\uD1A1\uBC29\uC5D0 \uC62C\uB9AC\uBA74 \uB418\uB294 1\uC7A5\uC774\uC5D0\uC694. \uC9C0\uAE08 \uACE0\uB978 \uC0C1\uD669(${(_a = SITUATIONS.find((s) => s.key === sit)) == null ? void 0 : _a.label})\uC758 \uAE08\uC9C0\uC5B4\uAC00 \uD568\uAED8 \uB4E4\uC5B4\uAC00\uC694.</p>
  `);
    const canvas = document.getElementById("share-canvas");
    drawShareCard(canvas, {
      nameA: pair.a.name,
      nameB: pair.b.name,
      nickname: pair.nickname,
      tag: pair.tag,
      score: pair.score,
      bandLabel: pair.band.label,
      bandLine: pair.band.line,
      fact: pair.factBomb,
      ban: talk.bans[0] || "",
      weights: pair.weights,
      modeLabel,
      dateLabel: todayLabel(app.todayDate)
    });
    app.shareDataUrl = canvas.toDataURL("image/png");
  }
  function sheetSelfShare() {
    const r = app.self;
    if (!r) return;
    openSheet(`
    <h2>\uB0B4 \uCE74\uB4DC</h2>
    <p class="sub">\uCE74\uD1A1\xB7\uC778\uC2A4\uD0C0\uC5D0 \uADF8\uB300\uB85C \uC62C\uB9AC\uB294 4:5 \uC774\uBBF8\uC9C0\uB85C \uC800\uC7A5\uB3FC\uC694</p>
    <form id="form-share-self" style="position:relative;margin:0">
      <canvas id="self-share-canvas" class="share-preview" style="position:relative"></canvas>
      <div class="row">
        <button type="button" class="btn line" data-act="close-sheet" style="flex:0 0 96px">\uB2EB\uAE30</button>
        <button type="submit" class="btn rose">${ICONS.share} \uC774\uBBF8\uC9C0 \uC800\uC7A5</button>
      </div>
    </form>
    <p class="foot-note">${r.core.hasMbti ? "\uB0B4 \uBCC4\uBA85\xB7\uD575\uC2EC \uACB0\xB7\uC624\uB298 \uCEE8\uB514\uC158\uAE4C\uC9C0 \uD55C \uC7A5\uC5D0 \uB2F4\uC558\uC5B4\uC694. \uCE74\uD1A1 \uD504\uB85C\uD544\xB7\uC2A4\uD1A0\uB9AC\uC5D0 \uADF8\uB300\uB85C \uC62C\uB9AC\uBA74 \uB428." : "\uC9C0\uAE08\uC740 \uC0AC\uC8FC \uAE30\uBCF8 \uCE74\uB4DC\uB85C \uC800\uC7A5\uB3FC\uC694. MBTI\uB97C \uB123\uC73C\uBA74 \uAC89\uACFC \uC18D\xB7\uC2E4\uC804 \uB9E4\uB274\uC5BC\uAE4C\uC9C0 \uD55C \uC7A5\uC5D0 \uB2F4\uACA8\uC694."}</p>
  `);
    const canvas = document.getElementById("self-share-canvas");
    drawSelfCard(canvas, {
      stage: r.stage,
      name: r.name,
      nickname: r.character.nickname,
      tag: r.character.tag,
      fact: r.character.fact,
      reportLabel: r.core.hasMbti ? "\uB0B4 \uC0AC\uC8FC \xD7 MBTI" : "\uB0B4 \uC0AC\uC8FC \uAE30\uBCF8",
      label: r.core.hasMbti ? r.core.label : "",
      innate: r.core.innate,
      cards: r.cards.filter((c) => !c.locked).map((c) => ({ title: c.title, body: c.body || (c.bullets || [])[0] || "" })),
      balanceLabel: r.balance.label,
      balanceTip: r.balance.tip,
      weights: r.weights,
      modeLabel: r.weights.label,
      caption: r.core.hasMbti ? "\uB0B4 \uC0AC\uC8FC \xD7 MBTI \uC804\uCCB4 \uACB0\uACFC\uB294 \uCF00\uBBF8\uD1A1\uC5D0\uC11C" : "\uB0B4 \uC0AC\uC8FC \uAE30\uBCF8 \uACB0\uACFC \xB7 \uCF00\uBBF8\uD1A1",
      extra: r.core.hasMbti ? null : {
        title: "MBTI\uB97C \uB123\uC73C\uBA74 \uC5F4\uB9AC\uB294 \uAC83",
        lines: ["\uAC89\uACFC \uC18D \uAD50\uCC28 \uBD84\uC11D (\uAC2D \xB7 \uC2DC\uB108\uC9C0)", "\uACB0\uC815 \xB7 \uAC08\uB4F1 \xB7 \uAC10\uC815 \xB7 \uC2E4\uD589 \uC2E4\uC804 \uB9E4\uB274\uC5BC", "\uC0C1\uB300\uAC00 \uB098\uB97C \uC5EC\uB294 \uB9D0\uACFC \uB2EB\uD788\uB294 \uB9D0"]
      },
      dateLabel: todayLabel(app.todayDate)
    });
    app.selfDataUrl = canvas.toDataURL("image/png");
  }
  function sheetTodayShare() {
    const h = app.todayHub;
    if (!h) return;
    openSheet(`
    <h2>\uC624\uB298\uC758 \uBD80\uC801</h2>
    <p class="sub">\uC2A4\uD1A0\uB9AC\uC5D0 \uADF8\uB300\uB85C \uC62C\uB9AC\uB294 4:5 \uC774\uBBF8\uC9C0\uB85C \uC800\uC7A5\uB3FC\uC694</p>
    <form id="form-share-today" style="position:relative;margin:0">
      <canvas id="today-share-canvas" class="share-preview" style="position:relative"></canvas>
      <div class="row">
        <button type="button" class="btn line" data-act="close-sheet" style="flex:0 0 96px">\uB2EB\uAE30</button>
        <button type="submit" class="btn rose">${ICONS.share} \uC774\uBBF8\uC9C0 \uC800\uC7A5</button>
      </div>
    </form>
    <p class="foot-note">\uC624\uB298 \uD558\uB8E8 \uC9C0\uB098\uBA74 \uB2E4\uC2DC \uB9CC\uB4E4\uC5B4\uC57C \uD558\uB294 \uCE74\uB4DC\uC608\uC694. \uC9C0\uAE08 \uC800\uC7A5\uD574\uB450\uBA74 \uB428.</p>
  `);
    const canvas = document.getElementById("today-share-canvas");
    drawTodayCard(canvas, {
      name: h.share.name,
      dateLabel: h.dateLabel,
      iljinLabel: h.iljinLabel,
      score: h.share.score,
      tierWord: h.share.tierWord,
      headline: h.share.headline,
      amulet: h.share.amulet,
      decision: h.summary.decision,
      mistake: h.summary.mistake,
      move: h.summary.move
    });
    app.todayDataUrl = canvas.toDataURL("image/png");
  }
  function personFormHtml(prefix, p = {}) {
    return `
    <div class="field">
      <div class="label">\uC774\uB984 / \uBCC4\uBA85</div>
      <input class="input" id="${prefix}-name" placeholder="\uC608: \uAE40\uB300\uB9AC, \uC5C4\uB9C8, \uBBFC\uC9C0" value="${esc(p.name || "")}" maxlength="16"/>
    </div>
    <div class="field">
      <div class="label">\uC0DD\uB144\uC6D4\uC77C</div>
      <input class="input" type="date" id="${prefix}-birth" value="${p.birth || ""}" min="1900-01-01" max="2026-12-31"/>
    </div>
    <div class="field">
      <div class="label">\uCD9C\uC0DD\uC2DC\uAC04 <span class="opt">\uBAA8\uB974\uBA74 \uBE44\uC6CC\uB3C4 \uB428</span></div>
      <div class="row">
        <input class="input" type="time" id="${prefix}-time" value="${p.time || ""}"/>
        <button type="button" class="btn line" style="flex:0 0 96px;height:48px;font-size:13px;border-radius:14px" data-act="time-none" data-target="${prefix}">
          \uC2DC\uAC04 \uBAA8\uB984
        </button>
      </div>
    </div>
    <div class="field">
      <div class="label">\uC131\uBCC4</div>
      <div class="seg" data-seg="${prefix}">
        <button type="button" data-act="gender" data-target="${prefix}" data-value="F" class="${(p.gender || "F") === "F" ? "on" : ""}">\uC5EC\uC131</button>
        <button type="button" data-act="gender" data-target="${prefix}" data-value="M" class="${(p.gender || "F") === "M" ? "on" : ""}">\uB0A8\uC131</button>
      </div>
      <input type="hidden" id="${prefix}-gender" value="${p.gender || "F"}"/>
    </div>
    <div class="field">
      <div class="label">MBTI <span class="opt">\uBAA8\uB974\uBA74 \uBE44\uC6CC\uB3C4 \uB428</span></div>
      <select class="select" id="${prefix}-mbti">
        <option value="">\uC798 \uBAA8\uB984</option>
        ${["ISTJ", "ISFJ", "INFJ", "INTJ", "ISTP", "ISFP", "INFP", "INTP", "ESTP", "ESFP", "ENFP", "ENTP", "ESTJ", "ESFJ", "ENFJ", "ENTJ"].map((m) => `<option value="${m}" ${p.mbti === m ? "selected" : ""}>${m}</option>`).join("")}
      </select>
    </div>`;
  }
  function go(tab) {
    app.tab = tab;
    if (tab !== "group") app.ui.groupIds = [];
    render();
  }
  function startFromOnboarding() {
    const me = readPerson("me");
    const errMe = validatePerson({ ...me, name: me.name || "\uB098" });
    if (errMe) {
      toast(errMe);
      return;
    }
    app.state.me = { name: me.name || "\uB098", birth: me.birth, time: me.time, gender: me.gender, mbti: me.mbti };
    save();
    app.ui.situation = "usual";
    toast(app.state.me.mbti ? `${app.state.me.name} \uC800\uC7A5\uB428` : "\uC624\uB298 \uC6B4\uC138\uBD80\uD130 \uBCFC\uAC8C\uC694 \u2014 MBTI \uB123\uC73C\uBA74 \uB354 \uC5F4\uB824\uC694");
    go("today");
  }
  async function copyUrl(url) {
    await copyText(url);
    toast("\uB9C1\uD06C \uBCF5\uC0AC\uB428");
  }
  function inviteLinkForMe() {
    const me = app.state.me || {};
    return inviteUrl({ n: me.name || "\uB098", b: me.birth, t: me.time || "", g: me.gender || "F", m: me.mbti || "" });
  }
  document.addEventListener("click", async (ev) => {
    var _a, _b, _c;
    const el = ev.target.closest("[data-act]");
    if (!el) return;
    const act = el.dataset.act;
    if (act === "tab") {
      go(el.dataset.tab);
      return;
    }
    if (act === "back") {
      go(app.tab === "group" ? "people" : "people");
      return;
    }
    if (act === "gender") {
      const target = el.dataset.target;
      document.getElementById(`${target}-gender`).value = el.dataset.value;
      el.parentElement.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b === el));
      return;
    }
    if (act === "time-none") {
      const target = el.dataset.target;
      const input = document.getElementById(`${target}-time`);
      input.disabled = !input.disabled;
      if (input.disabled) input.value = "";
      el.textContent = input.disabled ? "\uC2DC\uAC04 \uC785\uB825" : "\uC2DC\uAC04 \uBAA8\uB984";
      input.style.color = input.disabled ? "#B0B8C1" : "";
      if (!input.disabled) input.focus();
      return;
    }
    if (act === "open-person") {
      app.state.lastPair = { aId: "me", bId: el.dataset.id };
      save();
      go("chemi");
      return;
    }
    if (act === "toggle-select") {
      app.ui.selectMode = !app.ui.selectMode;
      app.ui.selected = [];
      render();
      return;
    }
    if (act === "select") {
      const id = el.dataset.id;
      const i = app.ui.selected.indexOf(id);
      if (i >= 0) app.ui.selected.splice(i, 1);
      else app.ui.selected.push(id);
      document.querySelectorAll(".person").forEach((row) => {
        const on = app.ui.selected.includes(row.dataset.id);
        row.classList.toggle("sel", on);
        const chk = row.querySelector(".check");
        if (chk) {
          chk.classList.toggle("on", on);
          chk.innerHTML = on ? ICONS.check : "";
        }
      });
      const hint = document.querySelector(".section-title .hint");
      if (hint && app.ui.selectMode) hint.textContent = `${app.ui.selected.length}\uBA85 \uC120\uD0DD`;
      const b1 = document.querySelector('[data-act="open-pair"]');
      const b2 = document.querySelector('[data-act="open-group"]');
      if (b1) b1.disabled = app.ui.selected.length !== 2;
      if (b2) {
        b2.disabled = app.ui.selected.length < 3;
        b2.textContent = app.ui.selected.length >= 3 ? `\uADF8\uB8F9 \uD1A0\uD06C (${app.ui.selected.length + 1}\uBA85)` : "\uADF8\uB8F9 \uD1A0\uD06C";
      }
      return;
    }
    if (act === "open-pair") {
      const [first, second] = app.ui.selected;
      app.state.lastPair = { aId: first, bId: second };
      app.ui.selectMode = false;
      save();
      go("chemi");
      return;
    }
    if (act === "open-group") {
      app.ui.groupIds = [...app.ui.selected];
      app.ui.selectMode = false;
      go("group");
      return;
    }
    if (act === "situation") {
      app.ui.situation = el.dataset.key;
      render();
      return;
    }
    if (act === "pillar") {
      const key = el.dataset.key;
      const sd = app.sajuDetail;
      if (!sd || !sd.panels || !sd.panels[key]) return;
      app.ui.pillar = key;
      const section = el.closest("[data-saju-wonguk]");
      if (section) {
        section.querySelectorAll('[data-act="pillar"]').forEach((b) => {
          const on = b.dataset.key === key;
          b.classList.toggle("on", on);
          b.setAttribute("aria-pressed", on ? "true" : "false");
        });
        const panel = section.querySelector("[data-tengod-panel]");
        if (panel) panel.outerHTML = tenGodPanelHtml(sd, key);
        const hourCta = section.querySelector("[data-hour-cta]");
        if (hourCta) hourCta.style.display = key === "hour" ? "none" : "";
      }
      return;
    }
    if (act === "toggle-acc") {
      app.ui.accOpen = !app.ui.accOpen;
      (_a = document.querySelector(".acc")) == null ? void 0 : _a.classList.toggle("open", app.ui.accOpen);
      return;
    }
    if (act === "open-today-share") {
      sheetTodayShare();
      return;
    }
    if (act === "check-item") {
      const key = el.dataset.check;
      app.checks = { ...app.checks, [key]: !app.checks[key] };
      saveChecks(app.checks);
      const on = Boolean(app.checks[key]);
      el.classList.toggle("on", on);
      el.setAttribute("aria-pressed", on ? "true" : "false");
      const box = el.querySelector(".hbox");
      if (box) box.innerHTML = on ? ICONS.check : "";
      const wrap = el.closest("[data-hub-checklist], [data-hub-item]");
      const count = wrap == null ? void 0 : wrap.querySelector("[data-check-count]");
      if (count) {
        const total = wrap.querySelectorAll('[data-act="check-item"]').length;
        const now = wrap.querySelectorAll('[data-act="check-item"].on').length;
        count.textContent = `${now}/${total}`;
      }
      return;
    }
    if (act === "open-add") {
      sheetAddPerson();
      return;
    }
    if (act === "open-mbti-unlock") {
      sheetMbtiUnlock("me");
      return;
    }
    if (act === "open-person-mbti") {
      const person = app.state.people.find((p) => p.id === el.dataset.id);
      if (person) sheetMbtiUnlock(person.id, person.id);
      return;
    }
    if (act === "pick-mbti") {
      const target = el.dataset.target;
      const mbti = el.dataset.mbti;
      if (target === "me") {
        if (!app.state.me) return;
        app.state.me.mbti = mbti;
        save();
        closeSheet();
        render();
        toast(`MBTI ${mbti} \uCD94\uAC00 \u2014 \uAC89\uACFC \uC18D\xB7\uC2E4\uC804 \uB9E4\uB274\uC5BC \uC5F4\uB838\uC5B4\uC694`);
      } else {
        const idx = app.state.people.findIndex((p) => p.id === target);
        if (idx < 0) return;
        app.state.people[idx] = { ...app.state.people[idx], mbti };
        save();
        closeSheet();
        render();
        toast(`${app.state.people[idx].name} MBTI \uCD94\uAC00 \u2014 \uC2E4\uC804 \uB9E4\uB274\uC5BC \uC5F4\uB838\uC5B4\uC694`);
      }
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
      const person = app.people.find((p) => p.id === el.dataset.id);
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
      copyUrl(el.dataset.url);
      return;
    }
    if (act === "copy-invite") {
      copyUrl(el.dataset.url || inviteLinkForMe());
      return;
    }
    if (act === "remove-person") {
      const id = el.dataset.id;
      app.state.people = app.state.people.filter((p) => p.id !== id);
      if (((_b = app.state.lastPair) == null ? void 0 : _b.bId) === id) app.state.lastPair = app.state.people[0] ? { aId: "me", bId: app.state.people[0].id } : null;
      save();
      closeSheet();
      toast("\uC0AD\uC81C\uD588\uC5B4\uC694");
      render();
      return;
    }
    if (act === "reset") {
      if (window.confirm("\uC800\uC7A5\uB41C \uB0B4 \uC815\uBCF4\uC640 \uC0AC\uB78C\uB4E4\uC744 \uBAA8\uB450 \uC9C0\uC6B8\uAE4C\uC694? \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694.")) {
        localStorage.removeItem(KEY);
        app.state = { ...EMPTY, people: [] };
        app.tab = "chemi";
        render();
        toast("\uCD08\uAE30\uD654\uD588\uC5B4\uC694");
      }
      return;
    }
    if (act === "invite-save") {
      if (!app.state.me && ((_c = app.inviteSaved) == null ? void 0 : _c.me)) app.state.me = app.inviteSaved.me;
      const inv = app.invite;
      if (inv && !app.state.people.some((p) => p.birth === inv.b && p.name === inv.n)) {
        const person = { id: uid(), name: inv.n, birth: inv.b, time: inv.t || "", gender: inv.g || "F", mbti: inv.m || "", preset: null };
        app.state.people.push(person);
        app.state.lastPair = { aId: "me", bId: person.id };
      }
      save();
      app.invite = null;
      app.inviteSaved = null;
      try {
        history.replaceState({}, "", location.pathname);
      } catch (e) {
      }
      go("chemi");
      return;
    }
    if (act === "invite-restart") {
      app.invite = app.inviteSnapshot || readInvite();
      app.invitePair = null;
      render();
      return;
    }
  });
  document.addEventListener("input", (ev) => {
    if (ev.target.id !== "people-search") return;
    const q = ev.target.value.trim().toLowerCase();
    document.querySelectorAll(".person").forEach((row) => {
      const name = (row.dataset.name || "").toLowerCase();
      row.style.display = !q || name.includes(q) ? "" : "none";
    });
  });
  document.addEventListener("submit", async (ev) => {
    var _a, _b, _c, _d;
    const form = ev.target;
    ev.preventDefault();
    if (form.id === "form-start") {
      startFromOnboarding();
      return;
    }
    if (form.id === "form-add-person") {
      const p = readPerson("np");
      const err = validatePerson(p);
      if (err) {
        toast(err);
        return;
      }
      const person = { id: uid(), ...p, preset: null };
      app.state.people.push(person);
      app.state.lastPair = { aId: "me", bId: person.id };
      save();
      closeSheet();
      go("chemi");
      toast(`${p.name} \uCD94\uAC00\uB428`);
      return;
    }
    if (form.id === "form-edit-person") {
      const id = form.dataset.id;
      const p = readPerson("ep");
      const err = validatePerson(p);
      if (err) {
        toast(err);
        return;
      }
      const idx = app.state.people.findIndex((x) => x.id === id);
      if (idx >= 0) app.state.people[idx] = { ...app.state.people[idx], ...p };
      save();
      closeSheet();
      render();
      toast("\uC218\uC815\uD588\uC5B4\uC694");
      return;
    }
    if (form.id === "form-edit-me") {
      const p = readPerson("em");
      const err = validatePerson({ ...p, name: p.name || "\uB098" });
      if (err) {
        toast(err);
        return;
      }
      app.state.me = { name: p.name || "\uB098", birth: p.birth, time: p.time, gender: p.gender, mbti: p.mbti };
      save();
      closeSheet();
      render();
      toast("\uC218\uC815\uD588\uC5B4\uC694");
      return;
    }
    if (form.id === "form-share") {
      const canvas = document.getElementById("share-canvas");
      await downloadCanvas(canvas, `chemi_${(_a = app.pair) == null ? void 0 : _a.a.name}_${(_b = app.pair) == null ? void 0 : _b.b.name}.png`);
      toast("\uC774\uBBF8\uC9C0 \uC800\uC7A5 \uC644\uB8CC");
      return;
    }
    if (form.id === "form-share-today") {
      const canvas = document.getElementById("today-share-canvas");
      await downloadCanvas(canvas, `today_${((_c = app.state.me) == null ? void 0 : _c.name) || "me"}.png`);
      toast("\uC774\uBBF8\uC9C0 \uC800\uC7A5 \uC644\uB8CC");
      return;
    }
    if (form.id === "form-share-self") {
      const canvas = document.getElementById("self-share-canvas");
      await downloadCanvas(canvas, `chemi_me_${((_d = app.state.me) == null ? void 0 : _d.name) || "me"}.png`);
      toast("\uC774\uBBF8\uC9C0 \uC800\uC7A5 \uC644\uB8CC");
      return;
    }
    if (form.id === "form-invite") {
      const p = readPerson("iv");
      const err = validatePerson({ ...p, name: p.name || "\uB098" });
      if (err) {
        toast(err);
        return;
      }
      const inv = app.invite;
      const inviter = decorate({
        id: "inviter",
        name: inv.n,
        birth: inv.b,
        time: inv.t || "",
        gender: inv.g || "F",
        mbti: inv.m || ""
      });
      const invitee = decorate({ id: "invitee", name: p.name || "\uB098", birth: p.birth, time: p.time, gender: p.gender, mbti: p.mbti });
      app.invitePair = { pair: analyzePair(inviter, invitee, app.today) };
      app.inviteSaved = { me: { name: p.name || "\uB098", birth: p.birth, time: p.time, gender: p.gender, mbti: p.mbti } };
      render();
      return;
    }
  });
  (function boot() {
    const inv = readInvite2();
    if (inv && inv.b) {
      app.invite = inv;
      app.inviteSnapshot = inv;
      app.tab = "invite";
    } else {
      derive();
      app.tab = app.me ? "today" : "chemi";
    }
    if (!app.state.lastPair && app.state.people[0]) app.state.lastPair = { aId: "me", bId: app.state.people[0].id };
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
    setSituation: (k) => {
      app.ui.situation = k;
      render();
    },
    openMbtiSheet: (target = "me", id = null) => sheetMbtiUnlock(target, id || (target === "me" ? null : target)),
    setMbti: (mbti, target = "me") => {
      var _a;
      if (target === "me") app.state.me = { ...app.state.me, mbti };
      else {
        const i = app.state.people.findIndex((p) => p.id === target);
        if (i >= 0) app.state.people[i] = { ...app.state.people[i], mbti };
      }
      save();
      render();
      return ((_a = app.self) == null ? void 0 : _a.stage) || null;
    },
    version: "2.0.0"
  };
})();
