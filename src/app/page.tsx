"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { TrendingUp, TrendingDown, Users, ShoppingCart, Package, DollarSign, Baby, Heart } from "lucide-react";

const salesData = [
  { month: "1月", sales: 45000, orders: 320, newCustomers: 85 },
  { month: "2月", sales: 52000, orders: 380, newCustomers: 92 },
  { month: "3月", sales: 48000, orders: 350, newCustomers: 78 },
  { month: "4月", sales: 61000, orders: 420, newCustomers: 105 },
  { month: "5月", sales: 55000, orders: 390, newCustomers: 88 },
  { month: "6月", sales: 67000, orders: 460, newCustomers: 120 },
];

const categoryData = [
  { name: "奶粉", value: 35, color: "#3b82f6" },
  { name: "尿布", value: 28, color: "#8b5cf6" },
  { name: "玩具", value: 20, color: "#ec4899" },
  { name: "服装", value: 12, color: "#f59e0b" },
  { name: "其他", value: 5, color: "#10b981" },
];

const ageGroupData = [
  { age: "0-6个月", count: 450, percentage: 25 },
  { age: "6-12个月", count: 380, percentage: 21 },
  { age: "1-2岁", count: 520, percentage: 29 },
  { age: "2-3岁", count: 320, percentage: 18 },
  { age: "3岁以上", count: 130, percentage: 7 },
];

const topProducts = [
  { name: "爱他美奶粉3段", sales: 12580, stock: 45 },
  { name: "花王纸尿裤L码", sales: 10240, stock: 23 },
  { name: "费雪健身架", sales: 8560, stock: 67 },
  { name: "巴拉巴拉连体衣", sales: 7230, stock: 89 },
  { name: "贝亲奶瓶套装", sales: 6890, stock: 34 },
];

export default function MaternalDashboard() {
  const [timeRange, setTimeRange] = useState("6months");

  const stats = [
    {
      title: "总销售额",
      value: "¥328,000",
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
      color: "text-green-600",
    },
    {
      title: "订单总数",
      value: "2,350",
      change: "+8.2%",
      trend: "up",
      icon: ShoppingCart,
      color: "text-blue-600",
    },
    {
      title: "活跃客户",
      value: "1,850",
      change: "+15.3%",
      trend: "up",
      icon: Users,
      color: "text-purple-600",
    },
    {
      title: "商品种类",
      value: "156",
      change: "+5",
      trend: "up",
      icon: Package,
      color: "text-orange-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">母婴电商平台数据看板</h1>
          <p className="text-gray-600">实时监控母婴产品销售数据和客户行为分析</p>
        </div>

        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-4">
            <Baby className="h-8 w-8 text-pink-500" />
            <Heart className="h-8 w-8 text-red-500" />
          </div>
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="选择时间范围" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">最近7天</SelectItem>
              <SelectItem value="30days">最近30天</SelectItem>
              <SelectItem value="6months">最近6个月</SelectItem>
              <SelectItem value="1year">最近1年</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.title}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="flex items-center text-xs text-muted-foreground">
                    {stat.trend === "up" ? (
                      <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                    )}
                    <span className={stat.trend === "up" ? "text-green-500" : "text-red-500"}>
                      {stat.change}
                    </span>
                    <span className="ml-1">vs 上月</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">销售概览</TabsTrigger>
            <TabsTrigger value="products">商品分析</TabsTrigger>
            <TabsTrigger value="customers">客户画像</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>销售趋势</CardTitle>
                  <CardDescription>过去6个月的销售额变化</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={salesData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`¥${value}`, "销售额"]} />
                      <Legend />
                      <Line type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={2} name="销售额" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>品类销售占比</CardTitle>
                  <CardDescription>各品类销售额占比分布</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>订单量趋势</CardTitle>
                <CardDescription>月度订单量和新客户增长</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="orders" fill="#8b5cf6" name="订单量" />
                    <Bar dataKey="newCustomers" fill="#ec4899" name="新客户" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>热销商品TOP5</CardTitle>
                  <CardDescription>按销售额排序的畅销商品</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topProducts.map((product, index) => (
                      <div key={product.name} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm font-bold text-blue-600">
                            {index + 1}
                          </div>
                          <div>
                            <p className="text-sm font-medium">{product.name}</p>
                            <p className="text-xs text-gray-500">库存: {product.stock}件</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold">¥{product.sales.toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>库存预警</CardTitle>
                  <CardDescription>库存低于安全线的商品</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {topProducts
                      .filter(product => product.stock < 50)
                      .map(product => (
                        <div key={product.name} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                          <div>
                            <p className="text-sm font-medium text-red-800">{product.name}</p>
                            <p className="text-xs text-red-600">仅剩 {product.stock} 件</p>
                          </div>
                          <div className="text-red-600">
                            <Package className="h-4 w-4" />
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="customers" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>客户年龄分布</CardTitle>
                  <CardDescription>按宝宝年龄段划分的客户分布</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={ageGroupData} layout="horizontal">
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="age" type="category" />
                      <Tooltip />
                      <Bar dataKey="count" fill="#3b82f6" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>客户洞察</CardTitle>
                  <CardDescription>关键客户行为数据</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-blue-800">平均客单价</p>
                        <p className="text-2xl font-bold text-blue-600">¥398</p>
                      </div>
                      <DollarSign className="h-8 w-8 text-blue-500" />
                    </div>
                    <div className="flex justify-between items-center p-4 bg-purple-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-purple-800">复购率</p>
                        <p className="text-2xl font-bold text-purple-600">68%</p>
                      </div>
                      <Users className="h-8 w-8 text-purple-500" />
                    </div>
                    <div className="flex justify-between items-center p-4 bg-pink-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-pink-800">会员占比</p>
                        <p className="text-2xl font-bold text-pink-600">45%</p>
                      </div>
                      <Heart className="h-8 w-8 text-pink-500" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}