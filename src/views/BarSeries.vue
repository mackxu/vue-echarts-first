<script setup lang="ts">
import type { EChartsOption } from 'echarts';
import * as echarts from 'echarts';
import { onMounted, useTemplateRef } from 'vue';

const $barList = useTemplateRef('barList');

onMounted(() => {
  const el = $barList.value?.children[0] as HTMLElement;
  const chart = echarts.init(el);

  const option: EChartsOption = {
    title: { text: '入门示例' },
    xAxis: {
      data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    },
    yAxis: {},
    series: [
      {
        type: 'bar',
        name: '销量',
        data: [23, 24, 18, 25, 27, 28, 25],
      },
    ],
  };

  chart.setOption(option);
});

onMounted(() => {
  const el = $barList.value?.children[1] as HTMLElement;
  const chart = echarts.init(el);

  const option: EChartsOption = {
    title: { text: '多系列的柱状图' },
    xAxis: {
      data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    },
    yAxis: {},
    series: [
      {
        type: 'bar',
        name: '销量',
        data: [23, 24, 18, 25, 27, 28, 25],
      },
      {
        type: 'bar',
        name: '销售额',
        data: [26, 24, 18, 22, 23, 20, 27],
        showBackground: true,
      },
    ],
    legend: {},
  };

  chart.setOption(option);
});

onMounted(() => {
  const el = $barList.value?.children[2] as HTMLElement;
  const chart = echarts.init(el);
  const option: EChartsOption = {
    dataset: {
      source: [
        ['product', '2025', '2026', '2027'],
        ['Matcha Latte', 43.3, 85.8, 93.7],
        ['Milk Tea', 83.1, 73.4, 55.1],
        ['Cheese Cocoa', 86.4, 65.2, 82.5],
        ['Walnut Brownie', 72.4, 53.9, 39.1],
      ],
    },
    xAxis: { type: 'category' },
    yAxis: {},
    series: [{ type: 'bar' }, { type: 'bar' }, { type: 'bar' }],
    legend: {},
    tooltip: {},
  };

  chart.setOption(option);
});

// 每个系列series对应dataset每一行数据
onMounted(() => {
  const el = $barList.value?.children[3] as HTMLElement;
  const chart = echarts.init(el);
  const option: EChartsOption = {
    dataset: {
      source: [
        ['product', '2025', '2026', '2027'],
        ['Matcha Latte', 43.3, 85.8, 93.7],
        ['Milk Tea', 83.1, 73.4, 55.1],
        ['Cheese Cocoa', 86.4, 65.2, 82.5],
        ['Walnut Brownie', 72.4, 53.9, 39.1],
      ],
    },
    xAxis: { type: 'category' },
    yAxis: {},
    series: [
      { type: 'bar', seriesLayoutBy: 'row' },
      { type: 'bar', seriesLayoutBy: 'row' },
      { type: 'bar', seriesLayoutBy: 'row' },
      { type: 'bar', seriesLayoutBy: 'row' },
    ],
    legend: {},
    tooltip: {},
  };

  chart.setOption(option);
});
</script>

<template>
  <div class="flex flex-wrap gap-5" ref="barList">
    <div class="w-200 h-100"></div>
    <div class="w-200 h-100"></div>
    <div class="w-200 h-100"></div>
    <div class="w-200 h-100"></div>
  </div>
</template>

<style lang="scss" scoped></style>
