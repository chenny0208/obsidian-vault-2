// ATR策略族 - 全中文命名
// 更新于 2026-04-27

const STRATEGIES = {
  '孙悟空': {
    name: '孙悟空',
    description: '激进型，ATR阈值0.75，高做空收益',
    params: {
      atr周期: 14,
      atr倍数: 0.75,
      止损比例: 0.0375,
      止盈倍率: 1.0,
      追踪止损: 0.03,
      杠杆: 20,
      仓位比例: 0.10,
      最大持仓根数: 40,
      ema过滤: 0
    },
    validation_8h: {
      年化: '3394%',
      最大回撤: '30.9%',
      胜率: '58%',
      交易次数: 307
    }
  },

  '孙悟饭': {
    name: '孙悟饭',
    description: '稳健型，ATR阈值0.5，平衡收益',
    params: {
      atr周期: 14,
      atr倍数: 0.5,
      止损比例: 0.0375,
      止盈倍率: 1.0,
      追踪止损: 0.03,
      杠杆: 20,
      仓位比例: 0.10,
      最大持仓根数: 40,
      ema过滤: 0
    },
    validation_8h: {
      年化: '2127%',
      最大回撤: '32.3%',
      胜率: '54%',
      交易次数: 352
    }
  },

  '孙悟天': {
    name: '孙悟天',
    description: '趋势型，ATR阈值0.5，EMA200趋势过滤',
    params: {
      atr周期: 14,
      atr倍数: 0.5,
      止损比例: 0.0375,
      止盈倍率: 1.0,
      追踪止损: 0.03,
      杠杆: 20,
      仓位比例: 0.10,
      最大持仓根数: 40,
      ema过滤: 200
    },
    validation_8h: {
      年化: '待验证',
      最大回撤: '待验证',
      胜率: '待验证',
      交易次数: '待验证'
    }
  }
};

function getStrategy(name) { return STRATEGIES[name]; }
function listStrategies() { return Object.keys(STRATEGIES); }

module.exports = { STRATEGIES, getStrategy, listStrategies };
