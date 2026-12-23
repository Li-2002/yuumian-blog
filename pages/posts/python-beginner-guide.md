---
title: Python 从零入门到自定义包
categories: 技术
tags:
  - Python
  - 编程入门
  - 学习笔记
date: 2026-11-21
description: 按照从简单到难的顺序，详细学习 Python 的基础语法、关键字、运算符、判断、循环、容器与数组、函数、lambda、类、异常、文件编码和自定义包，配有注释、输出说明和综合案例。
---

Python 入门最重要的不是背下所有语法，而是理解程序如何保存数据、处理数据、决定下一步做什么，以及如何把越来越多的代码组织起来。

本文以 **Python 3.10 及以上版本**为基础，按照「基础语法 → 运算与流程控制 → 容器 → 函数 → 类 → 异常 → 文件编码 → 自定义包」的顺序展开。涉及更高版本的内容会单独注明。除 NumPy 扩展部分外，示例只使用 Python 自带功能和标准库。

阅读时可以新建一个 `practice.py`，每次复制一个代码块运行。**除明确标注文件名的多文件示例外，各个 Python 代码块都可以单独运行**。代码中的 `#` 是注释，用来解释作用或标出预期输出，不需要手动输入输出结果。

## 一 运行程序与基本语法

### 运行第一个程序

Python 源文件通常以 `.py` 结尾。新建 `hello.py`，写入：

```python
# print() 是内置函数，作用是把内容显示到终端。
print("你好，Python！")

# 可以一次输出多个值，默认用空格分隔。
print("今天学习", "Python", 3)

# sep 控制多个值之间的分隔符。
print("2026", "11", "21", sep="-")  # 2026-11-21
```

在文件所在目录打开终端，执行：

```bash
# 查看当前解释器版本。
python --version

# 运行文件；这条命令写在终端里，而不是 Python 文件里。
python hello.py
```

如果 Windows 上配置的是 Python 启动器，可以改用 `py hello.py`；部分 macOS 或 Linux 环境使用 `python3 hello.py`。后文统一使用 `python`。

### 缩进与代码块

Python 用缩进表示代码所属的层级。判断、循环、函数、类等结构通常以冒号 `:` 开始，后面缩进的语句构成一个代码块。一般使用 **4 个空格**，同一层级的缩进必须一致。

```python
age = 20

if age >= 18:
    # 这两行属于 if，只有条件成立才执行。
    print("你已成年")
    print("可以进入成年人的学习分组")

# 这一行没有缩进，已经离开 if 代码块。
print("检查结束")
```

不要把 Tab 和空格混在一起。少写冒号、缩进不一致，都是初学时常见的语法问题。

### 注释和文档字符串

`#` 后面的内容是注释。三引号包围的是字符串；当它放在模块、函数或类的开头时，可以作为文档字符串，说明这段代码的用途。

```python
# 这是单行注释。
message = "字符串里的 # 只是普通字符"

# 三引号可以创建包含多行内容的字符串。
introduction = """你好！
欢迎学习 Python。
这是一个多行字符串。"""

print(message)
print(introduction)
```

三引号本身不是一种独立的「多行注释语法」。解释代码时优先使用 `#`，说明函数用途时再使用文档字符串。

## 二 变量与基本数据类型

### 变量保存什么

可以把变量理解为给一个对象起的名字。`name = "小明"` 表示让名字 `name` 指向这个字符串。Python 不要求先声明变量类型，但对象本身有类型。

```python
name = "小明"       # str：字符串，保存文本。
age = 18            # int：整数。
height = 1.75       # float：浮点数，表示带小数的数值。
is_student = True   # bool：布尔值，只有 True 和 False。
address = None      # None：表示暂时没有值。

print(type(name))        # <class 'str'>
print(type(age))         # <class 'int'>
print(type(height))      # <class 'float'>
print(type(is_student))  # <class 'bool'>
print(address is None)   # True

# 同一个名字可以重新绑定到别的对象。
age = 19
print(age)  # 19
```

`None`、`0`、`False`、空字符串 `""` 含义不同。比如年龄为 `0` 是一个实际数值，而年龄为 `None` 可以表示尚未填写。

变量名可以包含字母、数字和下划线，但不能以数字开头，也不能使用保留关键字。通常用小写字母和下划线，例如 `student_name`。不要使用 `list`、`str`、`sum` 等内置名称作为变量名，否则会遮住原本的功能。

### 字符串与格式化

字符串可以用单引号或双引号创建。索引从 `0` 开始，负索引从末尾往前数。切片用于取出一部分内容，结束位置不包含在内。

```python
language = "Python"

print(language[0])     # P：第一个字符。
print(language[-1])    # n：最后一个字符。
print(language[0:3])   # Pyt：包含索引 0、1、2。
print(len(language))  # 6：字符串长度。

name = "小明"
score = 92.567

# f-string 把花括号里的表达式结果放入字符串。
# :.2f 表示以定点格式显示，并保留两位小数。
print(f"{name}的成绩是 {score:.2f}")  # 小明的成绩是 92.57

text = "  python 入门  "
print(text.strip())       # 去掉两端空白。
print("a,b,c".split(","))  # ['a', 'b', 'c']：按逗号拆分。
print("-".join(["a", "b", "c"]))  # a-b-c：用连字符连接。
```

字符串不可变，不能写 `language[0] = "p"`。需要改变内容时，可以通过拼接、切片或 `replace()` 等操作生成新字符串。

### 类型转换与用户输入

`input()` 读取的结果是字符串。需要把它用于数值计算时，应先转换类型。

```python
# 运行到 input() 时，程序会等待你输入内容并按回车。
age_text = input("请输入年龄：")
age = int(age_text)  # 例如把字符串 "18" 转为整数 18。
print(f"明年你 {age + 1} 岁")

print(int("123"))      # 123
print(float("3.14"))   # 3.14
print(str(2026))       # "2026"，这里输出时不会显示引号。
print(int(3.9))        # 3：向零截断，不是四舍五入。
print(int(-3.9))       # -3
print(bool("False"))   # True：非空字符串的真值为真。
```

如果输入「十八」，`int()` 会抛出 `ValueError`。先理解转换规则，后面的异常章节会介绍如何处理这种情况。

## 三 关键字与内置名称

关键字是 Python 语法中有特定含义的词。例如，`if` 表示条件判断，`for` 表示循环，`def` 表示定义函数。

下面按照用途整理常见保留关键字。暂时不熟悉的词，可以在学习对应章节时回来查。

| 用途 | 关键字 | 主要作用 |
| --- | --- | --- |
| 特殊值 | `True`、`False`、`None` | 表示布尔值或缺少值 |
| 条件判断 | `if`、`elif`、`else` | 根据条件选择分支 |
| 循环 | `for`、`while`、`break`、`continue` | 重复执行、退出或跳过本次循环 |
| 逻辑与关系 | `and`、`or`、`not`、`in`、`is` | 组合条件、检查成员和身份 |
| 函数 | `def`、`return`、`lambda`、`yield` | 定义函数、返回结果、生成值 |
| 类 | `class` | 定义新的对象类型 |
| 异常 | `try`、`except`、`finally`、`raise`、`assert` | 处理错误、主动报错或检查假设 |
| 模块 | `import`、`from`、`as` | 导入模块或为名称起别名 |
| 作用域 | `global`、`nonlocal` | 指定使用哪个作用域里的名字 |
| 其他 | `with`、`pass`、`del` | 管理资源、占位、删除绑定或容器条目 |
| 异步编程 | `async`、`await` | 定义协程并等待异步操作 |

`else` 除了用于判断，还能用于循环和异常处理；`as` 除了用于导入，也会出现在 `with` 和 `except` 中。一个关键字可以参与多种语法结构。

```python
import keyword

# 查询当前解释器实际使用的关键字，不必死记版本对应的数量。
print(keyword.kwlist)
print(keyword.iskeyword("if"))     # True
print(keyword.iskeyword("print"))  # False

# 软关键字只在特定语法位置有特殊含义。
print(keyword.softkwlist)

# print 是内置函数，self 是方法参数的约定名称，都不是保留关键字。
print(keyword.iskeyword("self"))   # False
```

`match`、`case` 是模式匹配语句中的软关键字，Python 3.10 起支持。Python 3.12 又加入了用于类型别名语句的软关键字 `type`。它们与处处保留的 `if` 等词不同，具体列表以当前解释器为准。参见 [Python keyword 文档](https://docs.python.org/3/library/keyword.html)。

## 四 运算符

运算符用于计算、比较和组合条件。一个运算符的行为也可能取决于操作对象，例如数字的 `+` 表示加法，字符串的 `+` 表示拼接。

### 算术运算符

| 运算符 | 含义 | 例子与结果 |
| --- | --- | --- |
| `+` | 加法 | `7 + 2` 得到 `9` |
| `-` | 减法 | `7 - 2` 得到 `5` |
| `*` | 乘法 | `7 * 2` 得到 `14` |
| `/` | 普通除法 | `7 / 2` 得到 `3.5` |
| `//` | 向下取整除法 | `7 // 2` 得到 `3` |
| `%` | 取余 | `7 % 2` 得到 `1` |
| `**` | 乘方 | `2 ** 3` 得到 `8` |

```python
print(10 / 2)    # 5.0：整数之间的普通除法也返回浮点数。
print(7 // 2)    # 3
print(-7 // 2)   # -4：向下取整，注意不是 -3。
print(7 % 2)     # 1：可用来判断奇偶。
print(2 ** 4)    # 16

# 运算顺序不同，结果也不同；不确定时加括号。
print(2 + 3 * 4)    # 14
print((2 + 3) * 4)  # 20

# 字符串也支持部分运算符，但含义不同。
print("Hello " + "Python")  # Hello Python
print("ha" * 3)             # hahaha

# 二进制浮点数不能精确表示所有十进制小数。
print(0.1 + 0.2)  # 通常为 0.30000000000000004。

import math
print(math.isclose(0.1 + 0.2, 0.3))  # True：按容差比较。
```

`//` 对负数向负无穷取整，而 `int()` 的数值转换向零截断，二者不要混淆。浮点计算的显示格式可以用 `:.2f` 控制，但控制显示位数并不会让底层计算变成精确十进制计算。

### 赋值与复合赋值

`=` 把右边的结果绑定到左边的名字。`+=`、`-=`、`*=`、`/=`、`//=`、`%=`、`**=` 把运算和赋值合在一起。

```python
count = 10
count += 2   # 对整数来说，可理解为 count = count + 2。
count *= 3   # 现在是 36。
count -= 6   # 现在是 30。
print(count)  # 30

# 同时赋值；右边的表达式会先求值。
a, b = 1, 2
a, b = b, a
print(a, b)  # 2 1

# := 是赋值表达式，在表达式内绑定名字并产生该值。
# 初学时先用普通赋值，只有确实更清楚时再用它。
print((length := len("Python")))  # 6
print(length)                    # 6
```

复合赋值不总等价于创建新对象。例如列表的 `+=` 通常会修改原列表，其他指向同一列表的名字也会看到变化。后面的复制示例会解释这种共享关系。

### 比较运算符

比较运算符包括 `==`、`!=`、`>`、`<`、`>=`、`<=`，通常得到 `True` 或 `False`。

```python
score = 85

print(score == 85)     # True：值是否相等。
print(score != 60)     # True：值是否不相等。
print(score >= 60)     # True
print(0 <= score <= 100)  # True：可以连续比较。

# = 用于赋值，== 用于比较。
name = "小明"
print(name == "小明")  # True
```

### 逻辑运算与短路

`and` 要求两边都为真，`or` 只要求至少一边为真，`not` 用于取反。`and` 和 `or` 还会短路：当左边已经决定结果时，右边不会执行。

```python
age = 20
has_ticket = True

print(age >= 18 and has_ticket)  # True
print(age < 12 or age >= 60)     # False
print(not has_ticket)           # False

divisor = 0
# 左边为 False，右边不会执行，因此不会出现除零异常。
print(divisor != 0 and 10 / divisor > 1)  # False

# and、or 返回参与运算的对象，不保证返回 bool。
print("" or "匿名用户")  # 匿名用户
print("Python" and 123)  # 123
```

### 成员关系与对象身份

`in` 和 `not in` 检查一个值是否存在于容器中。`is` 和 `is not` 检查两个名字是否指向同一个对象，不能用来替代值比较。

```python
print("Py" in "Python")        # True：字符串中是否包含子串。
print(3 in [1, 2, 3])          # True
print("name" in {"name": "小明"})  # True：字典默认检查键。

a = [1, 2]
b = [1, 2]
c = a

print(a == b)  # True：内容相等。
print(a is b)  # False：这是两个不同的列表。
print(a is c)  # True：指向同一个列表。

value = None
print(value is None)  # 判断是否为 None 时使用 is。
```

不要根据小整数或短字符串上偶然出现的身份比较结果总结规则。比较内容用 `==`，检查是否为 `None` 通常用 `is None`。

### 位运算与优先级

位运算针对整数的二进制位：`&` 按位与、`|` 按位或、`^` 按位异或、`~` 按位取反、`<<` 左移、`>>` 右移。它们常见于权限标志、二进制协议等场景。

```python
a = 0b1100  # 十进制 12。
b = 0b1010  # 十进制 10。

print(a & b)   # 8：  1000
print(a | b)   # 14： 1110
print(a ^ b)   # 6：  0110
print(~a)      # -13：Python 整数满足 ~x == -x - 1。
print(1 << 3)  # 8
print(8 >> 2)  # 2
```

日常条件组合用 `and`、`or`，不要随意换成 `&`、`|`。NumPy 数组的规则会在数组扩展部分说明。Python 还定义了矩阵乘法运算符 `@`，同样在 NumPy 示例中介绍。

常用优先级可以先记住：括号优先；乘方通常先于乘除，乘除先于加减；比较先于 `not`，然后是 `and`、`or`。涉及负号与乘方时尤其建议显式加括号：`-2 ** 2` 是 `-4`，`(-2) ** 2` 才是 `4`。

## 五 条件判断

### 单分支与多分支

`if` 后面写条件。条件为真时执行对应代码块；条件为假时跳过。

```python
temperature = 32

if temperature >= 30:
    print("天气较热，记得补水")
```

当需要在多个情况中选择一个时，使用 `if / elif / else`。

```python
score = 85

if not 0 <= score <= 100:
    print("成绩不在有效范围")
elif score >= 90:
    print("优秀")
elif score >= 80:
    print("良好")  # 本例执行这里。
elif score >= 60:
    print("及格")
else:
    print("需要继续努力")
```

这些分支按从上到下的顺序检查，只执行第一个匹配分支。把 `score >= 60` 放在 `score >= 90` 前面，会导致优秀成绩也先落入及格分支。如果写成多个独立的 `if`，则可能有多个代码块执行。

### 真值与嵌套判断

`False`、`None`、数值零和空容器通常被判断为假，非空字符串通常为真。注意 `"0"` 和 `"False"` 都是非空字符串。

```python
username = "小明"
password_correct = True

if username:
    if password_correct:
        print("登录成功")
    else:
        print("密码不正确")
else:
    print("用户名不能为空")

print(bool([]))       # False
print(bool([0]))      # True：列表里有一个元素。
print(bool("False"))  # True
```

嵌套表示先满足外层条件，再检查内层条件。嵌套太深会难读，简单条件可以通过 `and` 合并。

### 条件表达式

条件表达式适合在两个值之间选择：`条件为真时的值 if 条件 else 条件为假时的值`。

```python
age = 16
label = "成年" if age >= 18 else "未成年"
print(label)  # 未成年
```

当每个分支要执行多条语句时，用普通 `if / else` 更清楚。

### 模式匹配

Python 3.10 起支持 `match / case`。它可以按结构匹配数据；入门时先从固定值匹配理解。

```python
command = "start"

match command:
    case "start":
        print("开始任务")
    case "stop":
        print("停止任务")
    case "help" | "?":
        print("显示帮助")
    case _:
        print("未知命令")  # _ 匹配未被前面分支处理的情况。
```

这里的字符串字面量用于比较固定值。不要把 `case start:` 当作与变量 `start` 的值比较，它通常会变成捕获模式。第一遍学习掌握 `if / elif / else` 即可。

## 六 循环

### for 遍历与 range

`for` 从可迭代对象中逐个取出元素。字符串、列表、字典等都可以被遍历。

```python
# 每轮循环把下一个字符绑定给 letter。
for letter in "Python":
    print(letter)

# 用列表保存多个名字，列表的完整用法见下一章。
for name in ["小明", "小红", "小刚"]:
    print(f"你好，{name}")

# range(start, stop, step) 表示一个整数序列，不包含 stop。
for number in range(1, 6):
    print(number)  # 依次输出 1、2、3、4、5。

print(list(range(0, 10, 2)))  # [0, 2, 4, 6, 8]
print(list(range(5, 0, -1)))  # [5, 4, 3, 2, 1]

total = 0
for number in range(1, 101):
    total += number
print(total)  # 5050
```

`range(5)` 相当于 `range(0, 5)`，步长默认为 `1`，不能为 `0`。`range` 不会预先创建包含所有整数的列表，只有调用 `list()` 时才会把它展开成列表。

### while 按条件重复

`while` 在每一轮开始前检查条件。条件为真就继续执行，为假就结束。

```python
count = 1

while count <= 3:
    print(f"第 {count} 次练习")
    count += 1  # 改变条件相关的值，让循环最终能够结束。

print("练习结束")
```

如果忘记更新 `count`，条件会一直成立，形成无限循环。确实需要持续运行时可以使用 `while True`，并通过 `break` 在合适的地方退出。

### break 与 continue

`break` 退出所在的最内层循环；`continue` 跳过当前这一轮剩余语句，进入下一轮。

```python
for number in range(1, 8):
    if number == 3:
        continue  # 不打印 3，但后续数字仍可能处理。
    if number == 6:
        break     # 整个循环到此结束。
    print(number)

# 输出依次为 1、2、4、5。
```

### 循环的 else

循环也可以带 `else`。当循环正常结束，没有因为 `break` 退出时，执行 `else`。它适合表达「遍历结束仍未找到」。

```python
target = 7

for number in [2, 4, 6]:
    if number == target:
        print("找到了")
        break
else:
    print("没有找到")  # 本例执行这里。
```

`continue` 不会阻止循环的 `else`；触发 `break` 才会。这里的 `else` 与 `for` 对齐，不与 `if` 对齐。

### 嵌套循环

嵌套循环表示每进行一轮外层循环，都要完整执行一次内层循环。

```python
for row in range(1, 4):
    for column in range(1, 4):
        # end=" " 让每个单元输出后不立即换行。
        print(f"{row}×{column}={row * column}", end=" ")
    print()  # 内层循环结束后换行。
```

这个例子会输出三行，每行三个乘法结果。循环层数增加时，总执行次数也会增加；这里内层语句总共执行 `3 × 3 = 9` 次。

## 七 各类容器与数组

日常说的「数组」在 Python 中可能指不同东西。最常用的是列表 `list`，但元组、字典和集合也用于保存一组数据，它们并不是同一种数组。

### 五大容器的特点

入门时常说的「五大容器」是字符串 `str`、列表 `list`、元组 `tuple`、字典 `dict` 和集合 `set`。它们都能包含多个数据项，但访问方式和允许的操作不同。

**序列**强调元素有位置顺序，可以按整数索引访问，并支持切片。在这五类中，字符串、列表和元组是序列。字典虽然保持插入顺序，但按键访问，因此不是这里所说的序列。

**可变**是指可以修改对象本身，而不是变量名能否重新赋值。例如，字符串不能原地修改，但同一个变量名可以重新绑定到另一个字符串。

| 容器 | 是否为序列 | 是否可变 | 顺序与访问方式 | 重复规则 |
| --- | --- | --- | --- | --- |
| `str` 字符串 | 是，文本序列 | 否 | 有序，按索引访问字符，支持切片 | 字符可以重复 |
| `list` 列表 | 是 | 是 | 有序，按索引访问，支持切片 | 元素可以重复 |
| `tuple` 元组 | 是 | 否，元素槽位不能修改 | 有序，按索引访问，支持切片 | 元素可以重复 |
| `dict` 字典 | 否，属于映射 | 是 | 保持插入顺序，按键访问，不支持序列切片 | 键唯一，值可以重复 |
| `set` 集合 | 否 | 是 | 不保证位置顺序，不支持索引和切片 | 元素不能重复 |

```python
text = "python"
changed = text.upper()  # 得到转换后的字符串，没有修改 text。
print(text)            # python
print(changed)         # PYTHON

text = "另一个字符串"   # 这是重新赋值，不是原地修改原来的字符串。
print(text)

numbers = [10, 20]
numbers[0] = 99        # 修改列表对象本身。
print(numbers)        # [99, 20]

# 元组不能替换元素槽位；如果其中含有列表，列表内部仍可能改变。
# 这一点见后面的「元组与解包」。
```

除了这五类，后文还会介绍以下扩展类型：

| 类型 | 常见用途 | 能否修改 | 顺序与访问方式 |
| --- | --- | --- | --- |
| `frozenset` 冻结集合 | 保存不可变的集合 | 不可以 | 不支持索引 |
| `range` 整数序列 | 生成循环需要的整数范围 | 不可以 | 按规则表示整数序列 |
| `array.array` | 紧凑保存指定类型的数值 | 可以 | 有序，按索引访问 |
| `numpy.ndarray` | 多维数值计算 | 通常可以 | 多维索引，需要 NumPy |

### 容器的通用操作

先区分两种调用方式：`len(container)` 是调用内置函数，`container.index(value)` 是调用对象的方法。**五类容器都能使用 `len()`，但并不是都有 `.index()` 方法**。

| 写法 | 适用范围 | 作用与返回值 | 注意事项 |
| --- | --- | --- | --- |
| `len(container)` | 五类容器 | 返回数据项数量，结果为整数 | 字典统计键值对数量；字符串统计 Unicode 码点数量 |
| `bool(container)` | 五类容器 | 空容器为 `False`，非空为 `True` | `[0]`、`"0"` 都不是空容器 |
| `value in container` | 五类容器 | 判断成员是否存在，返回布尔值 | 字符串检查子串；字典默认检查键 |
| `value not in container` | 五类容器 | 判断成员是否不存在 | 与 `in` 的结果相反 |
| `for item in container` | 五类容器 | 逐项遍历 | 遍历字典默认得到键；集合的遍历顺序不能当作固定位置 |
| `min(container)`、`max(container)` | 元素能相互比较的容器 | 返回最小项、最大项 | 字典默认比较键；空容器未指定默认值时会报错 |
| `sorted(container)` | 元素能排序的容器 | 返回排序后的新列表 | 不修改原容器；字典默认排序键 |
| `sum(container)` | 元素适合数值求和的容器 | 返回求和结果 | 不用于拼接字符串；字典默认对键求和 |
| `list()`、`tuple()`、`set()` | 可迭代对象 | 按遍历结果构造对应容器 | 字典默认提供键；转集合会去重 |
| `dict(pairs)` | 由二元键值对组成的可迭代对象等 | 构造字典 | 不是任意列表都能转换；重复键由后面的值覆盖 |

```python
print(len("Python"))           # 6
print(len([10, 20, 30]))        # 3
print(len((10, 20)))            # 2
print(len({"name": "小明", "age": 18}))  # 2 个键值对。
print(len({1, 2, 2, 3}))        # 3：重复元素已经去掉。

print(bool([]))     # False
print(bool([0]))    # True
print("Py" in "Python")  # True：检查子串。
print(30 not in [10, 20])  # True

student = {"name": "小明", "age": 18}
print("name" in student)         # True：默认检查键。
print("小明" in student)          # False：不是检查值。
print("小明" in student.values()) # True：显式检查值。

for key in student:
    print(key)  # 依次输出 name、age。
```

排序和转换不会把所有容器都变成同一种访问规则。尤其是字典，直接遍历、转换或排序时处理的是键：

```python
numbers = [30, 10, 20]
print(min(numbers), max(numbers))  # 10 30
print(sum(numbers))               # 60
print(sorted(numbers))            # [10, 20, 30]
print(numbers)                    # [30, 10, 20]：原列表没有变化。

student = {"name": "小明", "age": 18}
print(list(student))          # ['name', 'age']：取到的是键。
print(sorted(student))        # ['age', 'name']：按键排序。
print(list(student.items()))  # [('name', '小明'), ('age', 18)]：显式取键值对。

print(list("abc"))        # ['a', 'b', 'c']
print(tuple([1, 2, 3]))   # (1, 2, 3)
print(sorted(set([1, 1, 2])))  # [1, 2]：转集合去重后排序显示。
print(dict([("name", "小明"), ("age", 18)]))  # {'name': '小明', 'age': 18}
```

### 序列常用操作与方法

下面这些操作同时适用于字符串、列表、元组；字典和集合没有按位置查找的 `.index()`，也没有这里的 `.count()`。序列的 `.index()` 和 `.count()` 都不会修改原对象。

| 写法 | 作用 | 返回值或注意事项 |
| --- | --- | --- |
| `sequence[index]` | 读取某个位置的元素 | 索引越界会报错 |
| `sequence[start:stop:step]` | 读取切片 | 返回对应序列，详细规则见后面的切片章节 |
| `sequence.index(value)` | 查找第一次出现的位置 | 返回整数索引，找不到时抛出 `ValueError` |
| `sequence.index(value, start, stop)` | 在指定索引区间内查找 | `start`、`stop` 可省略；返回相对于原序列的索引 |
| `sequence.count(value)` | 统计出现次数 | 找不到时返回 `0`；字符串统计不重叠的子串次数 |
| `sequence1 + sequence2` | 拼接同类型序列 | 返回拼接后的序列，例如两个列表相加 |
| `sequence * n` | 重复序列内容 | 返回重复结果；内部元素可能仍然共享引用 |

```python
text = "Python Python"
numbers = [10, 20, 30, 20]
point = (10, 20, 20)

print(text.index("Python"))   # 0：字符串查找子串。
print(text.count("Python"))   # 2
print(numbers.index(20))      # 1：列表查找一个完整元素。
print(numbers.index(20, 2))   # 3：从索引 2 开始找，结果仍是原列表索引。
print(numbers.count(20))      # 2
print(point.index(20))        # 1
print(point.count(20))        # 2
print(numbers.count(99))      # 0：没有找到。

print("Py" + "thon")  # Python
print([1, 2] + [3])   # [1, 2, 3]
print((1, 2) * 2)     # (1, 2, 1, 2)

# numbers.index(99) 会抛出 ValueError，而不是返回 -1。
```

### 字符串的常用方法

字符串类型写作 `str`，不是 `Str`。字符串不可变，下面的方法会返回处理结果，不会原地修改原字符串。需要保留结果时，应接收返回值，例如 `text = text.strip()`。

#### 查找与计数

| 方法 | 作用 | 返回值与失败情况 |
| --- | --- | --- |
| `text.find(sub)` | 从左侧查找子串 | 找到返回首次出现的索引，找不到返回 `-1` |
| `text.rfind(sub)` | 从右侧查找子串 | 返回最后一次出现的索引，找不到返回 `-1` |
| `text.index(sub)` | 从左侧查找子串 | 找到返回索引，找不到抛出 `ValueError` |
| `text.rindex(sub)` | 从右侧查找子串 | 返回最后一次出现的索引，找不到抛出 `ValueError` |
| `text.count(sub)` | 统计不重叠的子串出现次数 | 返回整数，没有则为 `0` |
| `text.startswith(prefix)` | 判断是否以指定内容开头 | 返回布尔值 |
| `text.endswith(suffix)` | 判断是否以指定内容结尾 | 返回布尔值 |

这些方法还可以接收可选的开始、结束索引，限定检查区间；位置查找得到的仍然是原字符串中的索引。只想判断是否包含子串时，用 `in` 更直接。参见 [Python 字符串查找方法](https://docs.python.org/zh-cn/3/library/stdtypes.html#str.find)。

```python
text = "Python is fun. Python is useful."

print(text.find("Python"))      # 0
print(text.find("Python", 1))   # 15：从索引 1 开始找。
print(text.rfind("Python"))     # 15
print(text.index("fun"))        # 10
print(text.rindex("Python"))    # 15
print(text.count("Python"))     # 2
print(text.startswith("Python"))  # True
print(text.endswith("useful."))   # True
print(text.find("Java"))       # -1
print("Java" in text)           # False

# 不要写 if text.find("Python") 来判断是否存在：索引 0 的真值为假。
# 需要位置时，使用 position != -1 判断 find() 的结果。
position = text.find("Python")
if position != -1:
    print(f"找到了，位置是 {position}")

# text.index("Java") 会抛出 ValueError。
```

#### 清理两端内容与移除前后缀

| 方法 | 作用 | 返回值与注意事项 |
| --- | --- | --- |
| `text.strip()` | 移除两端的空白字符 | 返回字符串，不会移除中间的空格；空白还包括换行、制表符等 |
| `text.lstrip()` | 只移除左端空白 | 返回字符串，右侧保留 |
| `text.rstrip()` | 只移除右端空白 | 返回字符串，左侧保留 |
| `text.strip(chars)` | 从两端连续移除属于 `chars` 的字符 | `chars` 表示字符集合，不是一个完整的前缀或后缀 |
| `text.removeprefix(prefix)` | 移除匹配的完整前缀 | 只移除一次，不匹配时内容不变 |
| `text.removesuffix(suffix)` | 移除匹配的完整后缀 | 只移除一次，不匹配时内容不变 |

`lstrip()`、`rstrip()` 也支持 `chars` 参数。**`strip("ab")` 表示不断去掉两端的 `a` 或 `b`，不是删除完整字符串 `"ab"`**；要处理明确前后缀，用 `removeprefix()`、`removesuffix()` 更合适。

```python
raw = "  Python 入门  "

# repr() 方便看清结果两侧还剩多少空格。
print(repr(raw.strip()))   # 'Python 入门'
print(repr(raw.lstrip()))  # 'Python 入门  '
print(repr(raw.rstrip()))  # '  Python 入门'
print(repr(raw))           # '  Python 入门  '：原字符串没有改变。

print("\tPython\n".strip())     # Python：也能清理制表符与换行。
print("abPythonba".strip("ab")) # Python：两端的 a、b 都被去掉。
print("draft_report".removeprefix("draft_"))  # report
print("report.txt".removesuffix(".txt"))      # report

cleaned = raw.strip()  # 接收返回值，后续使用清理后的结果。
print(cleaned)        # Python 入门
```

#### 替换拆分与拼接

| 方法 | 作用 | 返回值与注意事项 |
| --- | --- | --- |
| `text.replace(old, new, count)` | 替换指定子串 | 返回字符串，`count` 可省略，默认替换所有匹配项 |
| `text.split(sep, maxsplit)` | 从左侧拆分 | 返回字符串列表；参数均可省略，默认按连续空白拆分 |
| `text.rsplit(sep, maxsplit)` | 从右侧限制拆分次数 | 返回字符串列表，指定 `maxsplit` 时更能体现与 `split()` 的区别 |
| `text.splitlines()` | 按换行边界拆分 | 返回字符串列表，默认不保留换行符 |
| `separator.join(parts)` | 用分隔符连接多个字符串 | 返回字符串，`parts` 中每项都必须是字符串 |

`split()` 不指定分隔符时，会合并连续空白，并忽略两端空白；明确指定分隔符时，连续分隔符或首尾分隔符会产生空字符串。不要把这两种行为混在一起。

```python
print("one one one".replace("one", "two", 2))  # two two one
print("  a   b\tc  ".split())                # ['a', 'b', 'c']
print("a,,b,".split(","))                    # ['a', '', 'b', '']
print("key=value=extra".split("=", 1))        # ['key', 'value=extra']
print("a/b/c".rsplit("/", 1))                 # ['a/b', 'c']
print("first\nsecond\r\nthird".splitlines())  # ['first', 'second', 'third']

parts = ["2026", "11", "23"]
print("-".join(parts))  # 2026-11-23

# "-".join([2026, 11, 23]) 会抛出 TypeError，整数应先转换成字符串。
```

#### 大小写转换与内容检查

| 方法 | 作用 | 返回值与注意事项 |
| --- | --- | --- |
| `text.lower()` | 把可转换的字母转为小写 | 返回字符串 |
| `text.upper()` | 把可转换的字母转为大写 | 返回字符串 |
| `text.capitalize()` | 首字符大写，其余字符小写 | 返回字符串 |
| `text.title()` | 按单词边界转换为标题形式 | 返回字符串，含缩写或撇号的文本可能需要额外处理 |
| `text.isalpha()` | 检查是否全部为 Unicode 字母类字符 | 非空且全部符合时为 `True`，不只限于英文字母 |
| `text.isdigit()` | 检查是否全部为数字字符 | 非空且全部符合时为 `True`，包含一些上标数字等字符 |
| `text.isdecimal()` | 检查是否全部为十进制数码字符 | 非空且全部符合时为 `True`，范围比 `isdigit()` 更窄 |
| `text.isalnum()` | 检查是否全部为字母或数值类字符 | 非空且全部符合时为 `True`，下划线、空格不符合 |
| `text.isspace()` | 检查是否全部为空白字符 | 非空且全部符合时为 `True` |

```python
print("python".upper())           # PYTHON
print("PYTHON".lower())           # python
print("hello WORLD".capitalize()) # Hello world
print("hello world".title())      # Hello World

print("Python".isalpha())  # True
print("123".isdigit())    # True
print("123".isdecimal())  # True
print("²".isdigit())      # True：上标数字也属于 isdigit() 接受的范围。
print("²".isdecimal())    # False
print("Python3".isalnum())  # True
print(" \t\n".isspace())    # True

print("-3".isdigit())    # False：包含负号。
print("3.14".isdigit())  # False：包含小数点。
print("".isalpha())      # False：空字符串不满足这个检查。
```

`isdigit()` 为真不等于一定能用 `int()` 转换，例如 `"²"`。它也不适合判断带正负号、小数点的所有数值输入；需要读取数字时，应使用转换函数，并按后面的异常章节处理转换失败。

### 列表的创建与索引

列表用方括号 `[]` 创建，可以保存重复元素，也可以混合保存不同类型的对象。实际项目中，同一个列表尽量存放用途一致的数据，后续处理会更容易。

```python
scores = [80, 90, 75, 90]
mixed = ["小明", 18, True]  # 语法允许混合类型。
empty = []

print(scores[0])    # 80
print(scores[-1])   # 90
print(len(scores))  # 4

scores[1] = 95      # 修改第二个元素。
print(scores)       # [80, 95, 75, 90]

# scores[100] 会引发 IndexError，不能访问不存在的位置。
```

### 列表的常用方法

列表既能按位置访问，又能原地增删和排序。下表汇总常用方法；其中查找、计数和复制不会修改原列表。

| 方法 | 作用 | 返回值 | 是否修改原列表 |
| --- | --- | --- | --- |
| `items.append(value)` | 在末尾添加一个元素 | `None` | 是 |
| `items.extend(iterable)` | 逐个添加可迭代对象中的元素 | `None` | 是 |
| `items.insert(index, value)` | 在指定索引之前插入元素 | `None` | 是 |
| `items.remove(value)` | 删除第一个相等的元素 | `None`；不存在时抛出 `ValueError` | 是 |
| `items.pop(index)` | 删除并返回指定位置元素 | 被删除的元素；默认索引为 `-1` | 是 |
| `items.clear()` | 清空全部元素 | `None` | 是 |
| `items.index(value)` | 返回第一次出现的位置 | 整数索引；不存在时抛出 `ValueError` | 否 |
| `items.count(value)` | 统计相等元素的数量 | 整数；不存在时为 `0` | 否 |
| `items.sort()` | 对列表原地排序 | `None`；可用 `key`、`reverse` 控制排序 | 是 |
| `items.reverse()` | 原地颠倒当前元素顺序 | `None`；不是按大小降序排序 | 是 |
| `items.copy()` | 创建外层列表的浅拷贝 | 一个新列表 | 否 |

`append()` 添加一个元素，`extend()` 逐个添加另一个可迭代对象中的元素，`insert()` 在指定位置插入。

```python
numbers = [10, 20]

numbers.append(30)       # [10, 20, 30]
numbers.extend([40, 50]) # [10, 20, 30, 40, 50]
numbers.insert(1, 15)    # [10, 15, 20, 30, 40, 50]
print(numbers)

numbers.remove(20)      # 按值删除第一个 20；不存在时会报错。
last = numbers.pop()    # 删除并返回最后一个元素。
del numbers[0]          # 按索引删除第一个元素。

print(last)     # 50
print(numbers)  # [15, 30, 40]

# append 不会自动展开另一个列表。
items = [1, 2]
items.append([3, 4])
print(items)  # [1, 2, [3, 4]]
```

`pop()` 可以接收索引，例如 `pop(0)`。空列表上调用 `pop()` 会报错。`clear()` 用于清空列表内容。

```python
numbers = [30, 10, 20, 10]
print(numbers.index(10))  # 1
print(numbers.count(10))  # 2

copied = numbers.copy()
result = copied.reverse()  # 只把当前顺序反过来，不会按数值大小排序。
print(copied)  # [10, 20, 10, 30]
print(result)  # None：原地修改的方法通常不返回修改后的容器。

copied.clear()
print(copied)   # []
print(numbers)  # [30, 10, 20, 10]：复制后修改外层列表不影响原列表。
```

不要写 `numbers = numbers.append(40)`，这会把变量 `numbers` 绑定到返回值 `None`。直接调用 `numbers.append(40)` 即可。排序的 `key` 和 `reverse` 用法见后面的排序与 lambda 示例。

### 切片操作

索引用来取出一个元素，切片用来按照一定顺序取出一段或一组元素。比如，从成绩列表中取出前三项、从字符串中截取一部分，或者每隔一个元素取一次，都可以使用切片。

#### 基本语法与索引位置

切片写作 `序列[start:stop:step]`，也就是 `序列[开始位置:结束位置:步长]`。这些位置指的是**索引，不是元素本身的值**。

| 参数 | 含义 | 省略时的规则 |
| --- | --- | --- |
| `start` | 从哪个索引开始，包含这个位置 | 正向切片从第一个元素开始，反向切片从最后一个元素开始 |
| `stop` | 到哪个索引之前结束，不包含这个位置 | 正向切到末尾，反向切到开头 |
| `step` | 索引每次改变多少 | 默认为 `1`；正数向后取，负数向前取，不能为 `0` |

先记住最常用的规则：**包含开始位置，不包含结束位置；索引从 `0` 开始**。步长为 `1` 时，可以省略第二个冒号，写成 `序列[start:stop]`。详细规则参见 [Python 通用序列操作](https://docs.python.org/zh-cn/3/library/stdtypes.html#common-sequence-operations)。

```python
numbers = [10, 20, 30, 40, 50]
# 正索引：  0   1   2   3   4
# 负索引： -5  -4  -3  -2  -1

print(numbers[1])    # 20：索引只取一个元素。
print(numbers[1:4])  # [20, 30, 40]：取索引 1、2、3，不含索引 4。
print(numbers[1:2])  # [20]：即使只选中一个元素，结果仍然是列表。
```

#### 省略参数与正向步长

当步长为正数时，省略开始位置表示从开头取，省略结束位置表示一直取到末尾。步长为 `2` 表示每次将索引增加 `2`，不是每次取两个元素。

```python
numbers = [10, 20, 30, 40, 50, 60]

print(numbers[:3])    # [10, 20, 30]：前三个元素。
print(numbers[2:])    # [30, 40, 50, 60]：从索引 2 取到末尾。
print(numbers[:])     # [10, 20, 30, 40, 50, 60]：取全部元素。
print(numbers[::2])   # [10, 30, 50]：取索引 0、2、4。
print(numbers[1::2])  # [20, 40, 60]：取索引 1、3、5。
print(numbers[1:5:2]) # [20, 40]：取索引 1、3，索引 5 不包含在内。
```

读取列表切片会得到一个新的外层列表，不会直接改变原列表，但其中的嵌套对象仍可能共享。这属于浅拷贝，后面的「别名与复制」会进一步说明。

#### 负索引与反向切片

负索引用来从末尾定位，`-1` 是最后一个元素，`-2` 是倒数第二个元素。**负索引只改变位置的表示方式，不会自动改变遍历方向**；是否反向由步长决定。

```python
numbers = [10, 20, 30, 40, 50]

print(numbers[-3:])    # [30, 40, 50]：最后三个元素，仍按正向顺序取。
print(numbers[:-1])    # [10, 20, 30, 40]：排除最后一个元素。
print(numbers[-4:-1])  # [20, 30, 40]：从倒数第四个取到倒数第一个之前。

print(numbers[::-1])   # [50, 40, 30, 20, 10]：从末尾反向取全部元素。
print(numbers[4:1:-1]) # [50, 40, 30]：取索引 4、3、2，不含索引 1。
print(numbers[::-2])   # [50, 30, 10]：反向每隔一个元素取一次。

# 反向切片时，省略结束位置与显式写 -1 不同。
print(numbers[4::-1])    # [50, 40, 30, 20, 10]：一直取到开头。
print(numbers[4:-1:-1])  # []：-1 指最后一个元素，与开始位置相同。
```

反向切片省略 `stop` 时，结束边界在第一个元素之前，因此可以取到索引 `0`；显式写 `-1` 则表示最后一个元素的位置，并不表示这个边界。

#### 越界与空切片

对于这里的内置序列，切片边界超出长度时会按实际范围截取，通常不会像单个索引那样报 `IndexError`。如果按照步长方向无法从开始位置走到结束位置之前，结果就是空序列。

```python
numbers = [10, 20, 30, 40, 50]

print(numbers[:100])     # [10, 20, 30, 40, 50]：结束边界超过长度。
print(numbers[-100:2])   # [10, 20]：开始边界超过左侧范围。
print(numbers[100:])     # []：开始位置已经超过末尾。
print(numbers[2:2])      # []：开始与结束位置相同。
print(numbers[4:1])      # []：默认正向，无法从索引 4 走到索引 1 之前。
print(numbers[1:4:-1])   # []：要求反向，但开始位置在结束位置前面。

# numbers[100] 会抛出 IndexError，但 numbers[100:] 返回空列表。
# numbers[::0] 会抛出 ValueError，因为步长不能为 0。
```

#### 字符串元组和其他序列的切片

切片不只用于列表，字符串、元组、`range` 等序列也支持。它们的结果类型不一定是列表：字符串切片仍是字符串，元组切片仍是元组，`range` 切片仍是 `range`。

```python
text = "Python"
print(text[1:4])   # yth
print(text[::-1])  # nohtyP

point = (10, 20, 30, 40)
print(point[1:3])  # (20, 30)

numbers = range(0, 10, 2)  # 表示 0、2、4、6、8。
part = numbers[1:4]
print(part)        # range(2, 8, 2)
print(list(part))  # [2, 4, 6]：转换后方便观察元素。
```

字典按键访问，集合也不支持按位置访问，二者都不支持这里的序列切片。即使字典保持插入顺序，也不能把它直接当列表切片。`list(student.items())[:2]` 表示先把键值对转换成列表，再取前两项，已经是对新列表操作了。

#### 列表切片赋值与删除

前面的例子都是读取数据。列表是可变序列，还可以给切片赋值，一次替换多个元素；这会**修改原列表**。步长为 `1` 时，替换前后的元素数量可以不同，因此列表长度也可以变化。

```python
numbers = [10, 20, 30, 40]

# 把索引 1、2 的两个元素替换成一个元素。
numbers[1:3] = [200]
print(numbers)  # [10, 200, 40]

# 给一个空切片赋值，相当于在这个位置插入元素。
numbers[1:1] = [15, 18]
print(numbers)  # [10, 15, 18, 200, 40]

# del 配合切片，删除选中的元素；这里删除 15 和 18。
del numbers[1:3]
print(numbers)  # [10, 200, 40]
```

当步长不是 `1` 时，赋值提供的元素数量必须与选中的位置数量相同：

```python
numbers = [0, 1, 2, 3, 4, 5]

# 选中索引 0、2、4，一共三个位置，因此也要提供三个值。
numbers[::2] = [10, 20, 30]
print(numbers)  # [10, 1, 20, 3, 30, 5]

# numbers[::2] = [100] 会抛出 ValueError，不能用一个值替换三个位置。
```

字符串和元组虽然支持读取切片，但它们不可变，不能进行这种切片赋值或删除。日常可以先掌握 `[:n]` 取前几项、`[-n:]` 取后几项、`[::2]` 间隔取值和 `[::-1]` 反转，再根据需要使用切片修改列表。

### 列表排序

`sorted()` 返回一个排序后的新列表，列表的 `sort()` 方法则直接修改原列表。

```python
scores = [90, 60, 80]
ordered = sorted(scores)  # 返回新列表。
print(ordered)  # [60, 80, 90]
print(scores)   # [90, 60, 80]：原列表没变。

result = scores.sort(reverse=True)  # 原地降序排序。
print(scores)  # [90, 80, 60]
print(result)  # None：sort() 不返回排序后的列表。
```

### 别名与复制

`b = a` 只会让两个名字指向同一个列表，不会复制列表。`a.copy()` 或 `a[:]` 可以创建一个新的外层列表，但这属于浅拷贝，内部对象仍可能共享。

```python
a = [1, 2]
b = a
b.append(3)
print(a)  # [1, 2, 3]：a 与 b 指向同一个列表。

c = a.copy()
c.append(4)
print(a)  # [1, 2, 3]
print(c)  # [1, 2, 3, 4]

matrix = [[1, 2], [3, 4]]
shallow = matrix.copy()
shallow[0][0] = 99
print(matrix)  # [[99, 2], [3, 4]]：内部的行仍然共享。

import copy
deep = copy.deepcopy(matrix)
deep[0][0] = 100
print(matrix[0][0])  # 99：本例中的内部列表也被复制了。
```

只在确实需要独立复制嵌套数据时使用深拷贝；普通的一维列表往往浅拷贝就够了。

### 元组与解包

元组常用来保存一组结构固定的数据，例如坐标、函数返回的多个结果。元组的关键是逗号，圆括号主要用于让结构更清晰。

| 方法 | 作用 | 返回值与注意事项 |
| --- | --- | --- |
| `values.index(value)` | 查找第一个相等元素的位置 | 返回整数索引，找不到时抛出 `ValueError`；可指定查找区间 |
| `values.count(value)` | 统计相等元素的数量 | 返回整数，找不到时返回 `0` |

元组没有 `append()`、`remove()`、`sort()` 等原地修改方法。需要排序时可以使用 `sorted(values)`，但返回的是列表。

```python
point = (10, 20)
x, y = point  # 解包：把两个元素分别绑定给两个名字。
print(x, y)   # 10 20
print(point.index(20))  # 1
print(point.count(20))  # 1
print(sorted((30, 10, 20)))  # [10, 20, 30]：返回列表，原元组不变。

single = (10,)  # 一个元素的元组必须保留逗号。
not_tuple = (10)
print(type(single))     # <class 'tuple'>
print(type(not_tuple))  # <class 'int'>

first, *middle, last = (1, 2, 3, 4)
print(first, middle, last)  # 1 [2, 3] 4

# 元组不可变，是指不能替换它所包含的元素槽位。
# 如果某个元素本身是列表，该列表内部仍然可以改变。
record = ("小明", [80, 90])
record[1].append(95)
print(record)  # ('小明', [80, 90, 95])
```

### 字典

字典用 `{键: 值}` 保存映射关系。键不能重复，给已有键赋值会覆盖旧值。键必须可哈希，常见的字符串、整数可以作键，列表和字典不能作键；元组能否作键还取决于其中的元素。

| 方法 | 作用 | 返回值 | 是否修改原字典 |
| --- | --- | --- | --- |
| `data.get(key, default)` | 读取键对应的值，缺失时返回默认值 | 对应值；默认值省略时为 `None` | 否，不会插入缺失键 |
| `data.keys()` | 查看全部键 | 键视图 | 否 |
| `data.values()` | 查看全部值 | 值视图 | 否 |
| `data.items()` | 查看全部键值对 | 键值对视图，每项可解包为键和值 | 否 |
| `data.update(other)` | 批量添加键值对，覆盖已有键的值 | `None` | 是 |
| `data.setdefault(key, default)` | 存在时读取，不存在时插入默认值 | 已有值或插入的默认值；默认值省略时为 `None` | 键不存在时会修改 |
| `data.pop(key, default)` | 删除指定键并取出值 | 对应值；缺失时返回指定默认值，未指定则抛出 `KeyError` | 键存在时会修改 |
| `data.popitem()` | 删除最后插入的键值对 | `(key, value)` 元组；空字典时抛出 `KeyError` | 是 |
| `data.clear()` | 清空字典 | `None` | 是 |
| `data.copy()` | 创建浅拷贝 | 一个新字典，内部可变值仍可能共享 | 否 |
| `dict.fromkeys(keys, value)` | 用一组键和统一初始值创建字典 | 一个新字典；`value` 省略时为 `None` | 不修改现有字典 |

```python
student = {"name": "小明", "age": 18, "score": 90}

print(student["name"])  # 小明：按键访问。
student["score"] = 95   # 修改已有键。
student["city"] = "上海" # 添加新键。

# [] 访问不存在的键会引发 KeyError；get 可以指定缺失时的默认值。
print(student.get("email", "未填写"))  # 未填写

for key, value in student.items():
    print(key, value)  # 同时遍历键和值。

print(list(student.keys()))    # 所有键组成的列表。
print(list(student.values()))  # 所有值组成的列表。

removed = student.pop("city")
print(removed)  # 上海
```

字典保持插入顺序，但它不是按位置访问的序列。`student[0]` 表示查找键 `0`，并不是取第一个元素。Python 3.7 起，保持插入顺序是语言保证。

`keys()`、`values()`、`items()` 返回的是视图，不是已经复制出来的列表，能够反映原字典后续的变化。需要某个时刻的列表结果时，用 `list()` 转换；不要在遍历同一个字典视图时随意增删键。

```python
student = {"name": "小明", "score": 80}
keys_view = student.keys()

student.update({"score": 90, "city": "上海"})
print(student["score"])  # 90：已有键被更新。

print(student.setdefault("city", "杭州"))  # 上海：已有值不会被覆盖。
print(student.setdefault("age", 18))       # 18：缺失时才插入。
print(list(keys_view))  # ['name', 'score', 'city', 'age']：视图反映新键。

copied = student.copy()
print(copied.popitem())  # ('age', 18)：最后插入的键值对。
print(copied.pop("missing", "没有这个键"))  # 没有这个键。
copied.clear()
print(copied)           # {}
print(len(student))     # 4：原字典仍有四个键值对。

counts = dict.fromkeys(["Python", "SQL"], 0)
print(counts)  # {'Python': 0, 'SQL': 0}
```

`get()` 和 `setdefault()` 的区别是后者可能插入数据。`fromkeys()` 的初始值会被多个键共享，如果希望每个键对应一个独立的列表，应使用 `{key: [] for key in keys}`，而不是 `dict.fromkeys(keys, [])`。

### 集合与冻结集合

集合保存不重复的元素，适合去重和集合运算。集合元素也必须可哈希。集合的显示顺序不能当作固定位置顺序使用。

| 方法 | 作用 | 返回值 | 是否修改原集合 |
| --- | --- | --- | --- |
| `items.add(value)` | 添加一个元素 | `None`；已有元素不会重复添加 | 是 |
| `items.update(iterable)` | 逐项添加多个元素 | `None` | 是 |
| `items.remove(value)` | 删除指定元素 | `None`；不存在时抛出 `KeyError` | 是 |
| `items.discard(value)` | 删除指定元素 | `None`；不存在也不报错 | 元素存在时会修改 |
| `items.pop()` | 移除并返回任意一个元素 | 被移除的元素；空集合时抛出 `KeyError` | 是 |
| `items.clear()` | 清空集合 | `None` | 是 |
| `items.copy()` | 创建浅拷贝 | 一个新集合 | 否 |
| `items.union(other)` | 求并集 | 一个新集合 | 否 |
| `items.intersection(other)` | 求交集 | 一个新集合 | 否 |
| `items.difference(other)` | 求差集 | 一个新集合 | 否 |
| `items.symmetric_difference(other)` | 求只出现在一边的元素 | 一个新集合，即对称差集 | 否 |
| `items.issubset(other)` | 判断是否为对方的子集 | 布尔值 | 否 |
| `items.issuperset(other)` | 判断是否包含对方全部元素 | 布尔值 | 否 |
| `items.isdisjoint(other)` | 判断是否没有共同元素 | 布尔值 | 否 |

```python
numbers = {1, 2, 2, 3}
print(sorted(numbers))  # [1, 2, 3]：排序后方便观察。

empty_set = set()  # {} 创建的是空字典。
numbers.add(4)
numbers.discard(99)  # 元素不存在也不会报错。

a = {1, 2, 3}
b = {3, 4, 5}
print(sorted(a | b))  # [1, 2, 3, 4, 5]：并集。
print(sorted(a & b))  # [3]：交集。
print(sorted(a - b))  # [1, 2]：差集。
print(sorted(a ^ b))  # [1, 2, 4, 5]：对称差集。

fixed = frozenset(["Python", "SQL"])
print("Python" in fixed)  # True
# fixed 没有 add()，创建后不能增删元素。
```

`set` 的 `remove()` 在元素不存在时会报错，`discard()` 则不会。需要去重又保留第一次出现的顺序时，可以使用 `list(dict.fromkeys(原列表))`。

集合方法也可以表达前面用运算符完成的并集、交集等操作。下面为了让输出顺序便于比较，统一用 `sorted()` 显示结果：

```python
a = {1, 2, 3}
b = {3, 4, 5}

print(sorted(a.union(b)))                 # [1, 2, 3, 4, 5]
print(sorted(a.intersection(b)))          # [3]
print(sorted(a.difference(b)))            # [1, 2]
print(sorted(a.symmetric_difference(b)))  # [1, 2, 4, 5]

print({1, 2}.issubset(a))     # True：1、2 都在 a 中。
print(a.issuperset({1, 2}))   # True：a 包含 1、2。
print(a.isdisjoint({7, 8}))   # True：没有共同元素。
print(sorted(a))             # [1, 2, 3]：上述操作没有修改 a。
```

集合的 `pop()` 不接受索引，不能理解成「删除最后一个元素」，也不保证随机抽样。如果需要指定删除哪个值，用 `remove()` 或 `discard()`。

```python
tags = {"Python", "SQL"}
tags.update(["SQL", "Git"])  # 一次加入多个元素，SQL 不会重复。
print(sorted(tags))          # ['Git', 'Python', 'SQL']

tags.remove("SQL")
copied = tags.copy()
removed = copied.pop()       # 任意移除一个元素，不依赖它具体是哪一个。
print(removed in tags)       # True：原集合仍保留这个元素。
print(len(copied))           # 1

copied.clear()
print(copied)       # set()：空集合。
print(sorted(tags)) # ['Git', 'Python']：原集合不受这个副本修改的影响。
```

### 多维列表

Python 中可以用「列表里放列表」表示二维数据。访问时先取行，再取列。

```python
matrix = [
    [1, 2, 3],
    [4, 5, 6],
]

print(matrix[1][2])  # 6：第二行第三列。

for row in matrix:
    for value in row:
        print(value, end=" ")
    print()

# 正确创建彼此独立的行。
grid = [[0] * 3 for _ in range(2)]
grid[0][0] = 1
print(grid)  # [[1, 0, 0], [0, 0, 0]]

# 常见错误：乘法只重复了对同一个内部列表的引用。
shared_rows = [[0] * 3] * 2
shared_rows[0][0] = 1
print(shared_rows)  # [[1, 0, 0], [1, 0, 0]]
```

`_` 在这里是普通循环变量名，表示不需要使用它的值。它与 `match` 中的通配符处于不同语法环境。

### 推导式与常用遍历方式

推导式用简洁的表达式从已有数据生成新容器。先理解普通循环，再使用推导式，避免把复杂业务逻辑压成一行。

```python
# 对 1 到 5 求平方。
squares = [number ** 2 for number in range(1, 6)]
print(squares)  # [1, 4, 9, 16, 25]

# 末尾的 if 表示只保留满足条件的元素。
even_squares = [n ** 2 for n in range(1, 7) if n % 2 == 0]
print(even_squares)  # [4, 16, 36]

square_map = {n: n ** 2 for n in range(1, 4)}
print(square_map)  # {1: 1, 2: 4, 3: 9}

remainders = {n % 3 for n in range(6)}
print(sorted(remainders))  # [0, 1, 2]

# enumerate 同时给出编号与元素。
for index, name in enumerate(["小明", "小红"], start=1):
    print(index, name)

# zip 将多个可迭代对象按位置配对，默认到最短的那个为止。
for name, score in zip(["小明", "小红"], [80, 90]):
    print(name, score)
```

不要一边遍历同一个列表，一边随意删除里面的元素，否则容易跳过数据。筛选时通常生成新列表更清楚，例如 `[n for n in numbers if n >= 0]`。

### 标准库的数值数组

当数据是一批同类型的基础数值时，可以使用标准库 `array` 模块。它与列表不同，创建时需要用类型码指定存储类型，例如 `i` 表示 C 风格的有符号整数，`d` 表示双精度浮点数。整数的可表示范围与类型码及平台有关，不能像普通 Python `int` 一样任意增大。参见 [array 文档](https://docs.python.org/3/library/array.html)。

```python
from array import array

numbers = array("i", [10, 20, 30])
numbers.append(40)
numbers[0] = 15

print(numbers.tolist())  # [15, 20, 30, 40]
print(numbers.itemsize)  # 每个元素占用的字节数，以当前平台为准。

temperatures = array("d", [23.5, 24.0, 25.2])
print(temperatures[0])   # 23.5

# numbers.append("四十") 会引发 TypeError，不能混入字符串。
```

普通列表最适合一般业务数据；`array.array` 适合类型明确的数值序列。它本身不提供 NumPy 那样完整的多维矩阵运算功能。

### NumPy 数组扩展

NumPy 是第三方库，它的 `ndarray` 用于多维数组计算。一个数组具有形状 `shape`、维数 `ndim` 和数据类型 `dtype`，数值运算通常按元素进行。这里先认识用法，暂时不展开广播规则等进阶内容。参见 [NumPy 入门文档](https://numpy.org/doc/stable/user/absolute_beginners.html)。

这一部分需要额外安装 NumPy。可以在**已激活的项目虚拟环境**里运行：

```bash
# 此命令仅用于可选的 NumPy 示例，前面的标准库示例不需要安装它。
python -m pip install numpy
```

```python
import numpy as np  # np 是常用别名。

numbers = np.array([1, 2, 3], dtype=np.int64)
print(numbers + 10)  # [11 12 13]：每个元素加 10。
print(numbers * 2)   # [2 4 6]：每个元素乘 2。

# 普通列表的加法是拼接，乘法是重复。
print([1, 2, 3] + [4])  # [1, 2, 3, 4]
print([1, 2, 3] * 2)    # [1, 2, 3, 1, 2, 3]

matrix = np.array([[1, 2], [3, 4]])
print(matrix.shape)  # (2, 2)：两行两列。
print(matrix.ndim)   # 2：二维。
print(matrix[1, 0])  # 3

print(matrix * matrix)  # 逐元素相乘：[[1, 4], [9, 16]]。
print(matrix @ matrix)  # 矩阵乘法：[[7, 10], [15, 22]]。

# 数组不能直接用 and 组合逐元素条件。
# 用 &，并为每个比较表达式加括号。
mask = (numbers >= 2) & (numbers <= 3)
print(numbers[mask])  # [2 3]：布尔索引筛选。

# NumPy 的基本切片通常返回视图，修改后可能影响原数组。
independent = numbers[1:].copy()
independent[0] = 99
print(numbers)  # [1 2 3]：显式 copy 后相互独立。
```

NumPy 数组具有统一的 `dtype`，混合输入可能发生类型转换。它与列表在切片、比较、加法等方面都有差异，不能把二者的规则混着使用。

## 八 函数

### 定义与调用

函数把一段有明确任务的代码组织起来，方便重复调用。用 `def` 定义函数，括号中是参数，缩进部分是函数体。定义函数时，函数体通常还不会执行；调用时才会执行。

```python
def greet(name):
    """根据姓名生成问候语。"""
    message = f"你好，{name}！"
    return message  # 把计算结果交给调用方。


result = greet("小明")
print(result)  # 你好，小明！
print(greet("小红"))  # 同一段逻辑可以复用。
```

定义时的 `name` 称为形参，调用时传入的 `"小明"` 称为实参。`return` 会立即结束本次函数调用；如果没有执行带值的 `return`，函数返回 `None`。

### return 与 print 的区别

`print()` 把内容显示出来，`return` 把结果交给调用者。需要继续计算时，应当返回结果，而不是只打印。

```python
def add(a, b):
    return a + b


def show_sum(a, b):
    print(a + b)  # 只显示结果，没有显式返回计算结果。


total = add(2, 3)
print(total * 10)  # 50：返回值可以继续参与运算。

result = show_sum(2, 3)  # 先输出 5。
print(result)           # None


def divide(a, b):
    # 看起来返回两个值，实际返回的是一个二元元组。
    return a // b, a % b


quotient, remainder = divide(17, 5)
print(quotient, remainder)  # 3 2
```

### 位置参数与关键字参数

位置参数根据顺序对应，关键字参数根据名字对应。默认参数使调用方可以省略某些参数。

```python
def introduce(name, age=18, city="上海"):
    return f"{name}，{age} 岁，来自{city}"


print(introduce("小明"))
print(introduce("小红", 20))
print(introduce("小刚", city="杭州", age=22))


def calculate_price(price, quantity, *, discount=1.0):
    # * 后面的参数只能使用参数名传入，减少顺序混淆。
    return price * quantity * discount


print(calculate_price(100, 2, discount=0.8))  # 160.0
```

普通调用中，位置参数应当放在关键字参数前面。同一个参数不能同时用位置和名字重复传值。定义时，不带默认值的普通参数通常放在带默认值的普通参数前面。更严格的接口还可以用 `/` 指定仅限位置参数，初学时先掌握上面的用法。

### 可变数量的参数

`*args` 收集多余的位置参数，结果是元组；`**kwargs` 收集多余的关键字参数，结果是字典。`args`、`kwargs` 是约定名称，真正发挥语法作用的是星号。

```python
def add_all(*numbers):
    total = 0
    for number in numbers:
        total += number
    return total


def describe_person(**information):
    for key, value in information.items():
        print(f"{key}: {value}")


print(add_all(1, 2, 3))  # 6
print(add_all())         # 0
describe_person(name="小明", age=18)

# 调用时，* 和 ** 反过来用于展开现有容器。
values = [10, 20, 30]
print(add_all(*values))  # 相当于 add_all(10, 20, 30)，得到 60。

person = {"name": "小红", "age": 20}
describe_person(**person)
```

### 默认参数与可变对象

默认参数在**函数定义时**求值，不会在每次调用时重新创建。因此不要把需要每次独立使用的列表、字典直接作为默认参数。

```python
def add_bad(item, items=[]):
    # 演示错误写法：多次调用会共享这个默认列表。
    items.append(item)
    return items


print(add_bad("A"))  # ['A']
print(add_bad("B"))  # ['A', 'B']：上次的数据还在。


def add_good(item, items=None):
    # 正确写法：没有传列表时，在本次调用中创建新列表。
    if items is None:
        items = []
    items.append(item)
    return items


print(add_good("A"))  # ['A']
print(add_good("B"))  # ['B']
```

### 参数传递与作用域

函数参数也只是指向对象的名字。修改可变对象的内容，调用者能看到；只把局部名字重新绑定到另一个对象，不会改变调用者原来的绑定。

```python
def add_score(scores):
    scores.append(100)  # 修改传入的列表对象。


def replace_scores(scores):
    scores = [0]  # 只重新绑定局部参数，不会替换外面的列表。
    return scores


original = [80, 90]
add_score(original)
print(original)  # [80, 90, 100]

print(replace_scores(original))  # [0]
print(original)                 # [80, 90, 100]
```

函数内部创建的普通变量通常属于局部作用域。查找名字时，可以先按「局部 → 外层函数 → 模块全局 → 内置」的顺序理解。

```python
count = 0


def increase_global():
    global count  # 表示下面重新赋值的是模块级变量。
    count += 1


def make_counter():
    value = 0

    def increase():
        nonlocal value  # 修改外层函数中已有的绑定。
        value += 1
        return value

    return increase


increase_global()
print(count)  # 1

counter = make_counter()
print(counter())  # 1
print(counter())  # 2：返回的函数记住了外层的 value。
```

这种内部函数保留外层环境的机制称为闭包。`global` 指向模块全局作用域，`nonlocal` 指向外层函数作用域。日常代码优先通过参数和返回值传递数据，不必为了省参数而大量修改全局变量。

### 类型注解与递归

类型注解帮助人和工具理解接口，**默认不会自动检查或转换运行时参数**。

```python
def average(scores: list[float]) -> float:
    """计算平均分；空列表按 0.0 处理。"""
    if not scores:
        return 0.0
    return sum(scores) / len(scores)


print(average([80.0, 90.0, 100.0]))  # 90.0
print(average([]))                  # 0.0


def factorial(n: int) -> int:
    """用递归计算非负整数的阶乘。"""
    if n < 0:
        raise ValueError("n 不能小于 0")
    if n <= 1:
        return 1  # 终止条件，避免一直调用自己。
    return n * factorial(n - 1)


print(factorial(5))  # 120，示例按约定传入整数。
```

递归就是函数直接或间接调用自己，必须有能到达的终止条件。Python 的递归深度有限，处理很长的简单序列时通常使用循环更合适。

### yield 与生成器

普通函数用 `return` 返回后结束；包含 `yield` 的函数会生成一个生成器对象，在迭代时逐个提供值，并记住暂停的位置。

```python
def countdown(start):
    while start > 0:
        yield start  # 交出一个值，暂停到下一次迭代。
        start -= 1


for number in countdown(3):
    print(number)  # 3、2、1。

generator = (n * n for n in range(3))  # 圆括号推导式创建生成器。
print(list(generator))  # [0, 1, 4]
print(list(generator))  # []：已经消耗完，不会自动重来。
```

生成器适合按需处理数据，避免一次性创建完整结果列表。它不是可以任意反复遍历的列表，也不能直接用索引读取元素。

### async 与 await 初识

这部分可以在第一遍阅读时跳过。`async def` 定义协程函数，调用后得到协程对象；`await` 在协程中等待一个可等待对象，让事件循环有机会调度其他任务。

```python
import asyncio


async def greet_later(name):
    await asyncio.sleep(0.01)  # 异步等待，不是同步的 time.sleep。
    return f"你好，{name}"


async def main():
    message = await greet_later("小明")
    print(message)


# 适用于直接运行的 Python 脚本。
asyncio.run(main())
```

异步不会自动让 CPU 密集计算变快，它主要用于协调可以等待的操作。某些交互环境已经有运行中的事件循环，此时通常直接 `await main()`，而不是再调用 `asyncio.run()`。

## 九 lambda 匿名函数

`lambda` 用来创建只有一个表达式的小函数，形式是 `lambda 参数: 表达式`。表达式的结果就是返回值，不写 `return`。

它适合给排序、映射、筛选等操作临时提供一个简单规则。需要多行逻辑、复杂条件或清晰文档时，使用普通 `def`。

### 作为排序规则

```python
students = [
    {"name": "小明", "score": 82},
    {"name": "小红", "score": 95},
    {"name": "小刚", "score": 76},
]

# key 接收一个函数：从每个学生字典中取出排序依据。
ranked = sorted(students, key=lambda student: student["score"], reverse=True)

for student in ranked:
    print(student["name"], student["score"])

# 输出顺序：小红 95、小明 82、小刚 76。
# sorted 返回新列表，不会把 students 本身重新排序。
```

### 配合 map 与 filter

`map()` 对每个元素应用函数，`filter()` 保留使判断函数结果为真的元素。在 Python 3 中，它们返回迭代器，可以用 `list()` 查看全部结果。

```python
numbers = [1, 2, 3, 4, 5]

squares = list(map(lambda number: number ** 2, numbers))
evens = list(filter(lambda number: number % 2 == 0, numbers))

print(squares)  # [1, 4, 9, 16, 25]
print(evens)    # [2, 4]

# 对简单转换和筛选，推导式通常也很直接。
print([number ** 2 for number in numbers])
print([number for number in numbers if number % 2 == 0])

# lambda 可以接收多个参数，也可以包含条件表达式。
print((lambda a, b: a + b)(2, 3))  # 5：创建后立即调用，仅用于演示。
print(list(map(lambda n: "偶数" if n % 2 == 0 else "奇数", numbers)))
```

### 循环中的闭包问题

`lambda` 不会自动冻结外层变量当时的值。循环中创建的函数，稍后调用时可能都读取到同一个最终值。

```python
functions = [lambda: number for number in range(3)]
print([function() for function in functions])  # [2, 2, 2]

# 默认参数在创建函数时求值，因此可以保存当前 number。
fixed_functions = [lambda number=number: number for number in range(3)]
print([function() for function in fixed_functions])  # [0, 1, 2]
```

这个问题来自闭包的名字查找规则，普通 `def` 创建的闭包也可能遇到，并不是 `lambda` 独有的问题。

## 十 类与面向对象

### 类与实例

函数用于组织行为，类则可以把一类事物的数据和行为放在一起。例如，学生具有姓名、成绩等数据，也具有添加成绩、计算平均分等行为。

可以把类理解为描述对象结构与行为的模板，根据类创建出来的具体对象称为实例。`class` 定义类，`Student(...)` 创建实例。

```python
class Student:
    # 类属性：放在类上，实例没有同名属性时会从类上查找。
    school = "Python 学习班"

    def __init__(self, name, scores=None):
        # __init__ 在实例创建后执行，用来初始化实例状态。
        self.name = name
        # 每个实例创建自己的列表；传入列表时也复制外层列表。
        self.scores = list(scores) if scores is not None else []

    def add_score(self, score):
        self.scores.append(score)

    def average(self):
        if not self.scores:
            return 0.0
        return sum(self.scores) / len(self.scores)

    def __str__(self):
        # print(实例) 时使用这个方法返回的字符串。
        return f"{self.name}，平均分 {self.average():.1f}"


ming = Student("小明", [80, 90])
hong = Student("小红")
ming.add_score(100)

print(ming.name)       # 小明
print(ming.school)     # Python 学习班
print(ming.average())  # 90.0
print(hong.scores)     # []：没有与 ming 共享成绩列表。
print(ming)           # 小明，平均分 90.0
```

`self` 表示当前实例，是约定名称，不是关键字。调用 `ming.add_score(100)` 时，Python 会把 `ming` 作为第一个参数传给方法，因此定义中要写 `self`，调用时通常不用再手动传它。

`__init__` 常被口语化地称为构造方法，更准确地说它负责初始化；实例的创建主要由 `__new__` 参与完成，入门时通常不用重写后者。

**不要把每个实例独有的可变列表直接写成类属性**，例如 `class Student: scores = []`，否则实例可能操作同一个列表。参见 [Python 类教程中的类与实例变量](https://docs.python.org/zh-cn/3/tutorial/classes.html#class-and-instance-variables)。

### 继承与方法重写

继承用于表达「某种对象也是另一种对象」。子类可以复用父类的行为，并覆盖需要改变的方法。

```python
class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return "发出声音"


class Dog(Animal):
    def __init__(self, name, breed):
        super().__init__(name)  # 复用父类初始化姓名的逻辑。
        self.breed = breed

    def speak(self):
        return f"{self.name}：汪汪"  # 重写父类方法。


class Cat(Animal):
    def speak(self):
        return f"{self.name}：喵喵"


dog = Dog("旺财", "中华田园犬")
cat = Cat("小橘")  # 没重写 __init__，使用继承来的初始化方法。

for animal in [dog, cat]:
    print(animal.speak())  # 同样的调用，根据对象执行不同的方法。

print(isinstance(dog, Dog))     # True
print(isinstance(dog, Animal))  # True
```

这种统一调用、由具体对象决定行为的方式体现了多态。`super()` 会按方法解析顺序继续查找方法，在这里可以先理解为调用父类逻辑。

不要为了复用几行代码就建立很深的继承关系。对象之间是「包含」关系时，直接让一个对象持有另一个对象，往往更自然。

### 属性与访问约定

Python 没有与部分语言完全相同的严格私有字段机制。单下划线开头的 `_score` 通常表示内部实现，调用方应当避免直接依赖它。双下划线名称会发生名称改写，但并不是安全隔离机制。

`@property` 可以把一个方法作为属性访问，用来统一读取逻辑；配合 setter，可以在赋值时检查数据。

```python
class ExamResult:
    def __init__(self, score):
        self.score = score  # 通过 setter 完成检查。

    @property
    def score(self):
        return self._score

    @score.setter
    def score(self, value):
        if not 0 <= value <= 100:
            raise ValueError("成绩必须在 0 到 100 之间")
        self._score = value


result = ExamResult(85)
print(result.score)  # 85：像普通属性一样读取，不加括号。

result.score = 95
print(result.score)  # 95

try:
    result.score = 120
except ValueError as error:
    print(error)  # 成绩必须在 0 到 100 之间。
```

以 `@` 开头的写法叫装饰器语法，会在定义时对函数进行处理。这里先掌握 `property` 的用途即可，后面的异常章节会完整解释 `raise` 与 `try / except`。

### 实例方法与类方法及静态方法

| 方法类型 | 第一个参数 | 适合的用途 |
| --- | --- | --- |
| 普通实例方法 | `self`，自动接收实例 | 读取或修改某个对象的状态 |
| `@classmethod` | `cls`，自动接收类 | 根据另一种输入方式创建实例等 |
| `@staticmethod` | 没有自动传入的参数 | 与这个类有关，但不依赖实例或类状态的工具逻辑 |

```python
class Temperature:
    def __init__(self, celsius):
        self.celsius = celsius

    def to_fahrenheit(self):
        return self.celsius * 9 / 5 + 32

    @classmethod
    def from_fahrenheit(cls, fahrenheit):
        # cls 是接收到的类，通过它构造实例。
        return cls((fahrenheit - 32) * 5 / 9)

    @staticmethod
    def is_freezing(celsius):
        return celsius <= 0


temperature = Temperature.from_fahrenheit(212)
print(temperature.celsius)          # 100.0
print(temperature.to_fahrenheit())  # 212.0
print(Temperature.is_freezing(-3))  # True
```

`self` 和 `cls` 都是命名约定，区别来自方法的绑定方式和装饰器。与类没有明确关系的工具函数，直接写成普通函数就好。

## 十一 异常处理

### 认识异常

语法不符合规则时，Python 可能在执行前就无法解析程序。代码语法正确，也可能在运行到某一步时出错，例如把非数字字符串转为整数。

| 异常 | 常见原因 |
| --- | --- |
| `SyntaxError` | 语法错误，例如少写冒号 |
| `IndentationError` | 缩进错误 |
| `NameError` | 使用尚未定义的名字 |
| `TypeError` | 操作不支持该类型，或调用参数不合要求 |
| `ValueError` | 类型可以接受，但具体值不符合要求 |
| `IndexError` | 序列索引越界 |
| `KeyError` | 字典中不存在对应键 |
| `ZeroDivisionError` | 除数为零 |
| `FileNotFoundError` | 要读取的文件不存在 |
| `UnicodeDecodeError` | 字节不能按指定编码解码 |

```python
examples = ["42", "abc", "3.14"]

for text in examples:
    try:
        number = int(text)
    except ValueError:
        print(f"{text!r} 不能直接转换成整数")
    else:
        print(f"转换成功：{number}")

# !r 使用对象的 repr 表示，便于观察引号和转义字符。
# int("3.14") 会报错；float("3.14") 才能直接处理这个小数字符串。
```

遇到报错时，先看异常类型和最后一行消息，再沿着调用栈找到自己代码中出错的位置。不要一看到异常就加一个忽略错误的 `except`。

### try except else finally

这四部分分别表示：尝试执行、处理匹配异常、没有异常时执行、离开时执行清理。`else` 和 `finally` 都是可选的。参见 [Python 异常教程](https://docs.python.org/3/tutorial/errors.html)。

```python
text = "0"

try:
    number = int(text)
    result = 100 / number
except ValueError as error:
    print(f"输入不是有效整数：{error}")
except ZeroDivisionError:
    print("除数不能为零")  # 本例执行这里。
else:
    print(f"计算成功：{result}")
finally:
    print("本次计算结束")
```

异常一旦发生，当前 `try` 中剩余语句会被跳过，程序查找匹配的处理分支。没有合适处理分支时，异常继续向调用方传播。子类异常应放在更宽泛的父类异常前面。

`finally` 通常在正常结束、抛出异常或执行 `return` 时都会运行，但进程被强制终止等情况不能依赖它。不要在 `finally` 中随意写 `return`，以免覆盖原本的返回值或异常。

### 主动抛出异常

`raise` 用来告诉调用者：这次操作无法按约定完成。函数负责说明失败原因，调用方决定提示用户、重试还是终止。

```python
def calculate_average(scores):
    if not scores:
        raise ValueError("成绩列表不能为空")
    return sum(scores) / len(scores)


try:
    print(calculate_average([]))
except ValueError as error:
    print(f"无法计算：{error}")
```

前面的平均分函数把空列表定义为返回 `0.0`，这里把空列表定义为错误。两种选择都可以，但接口约定必须明确，不能让调用方猜测 `0` 是实际平均分还是缺少数据。

### 自定义异常与 assert

当业务错误需要单独识别时，可以继承 `Exception` 或合适的异常子类。

```python
class InvalidScoreError(ValueError):
    """成绩不在允许范围内。"""
    pass  # 占位语句；这里不需要额外的方法。


def check_score(score):
    if not 0 <= score <= 100:
        raise InvalidScoreError(f"不合法的成绩：{score}")
    return score


try:
    check_score(120)
except InvalidScoreError as error:
    print(error)

# assert 检查程序内部应当成立的假设，失败时抛出 AssertionError。
values = [1, 2, 3]
assert len(values) == 3, "列表长度不符合预期"
```

`assert` 可以在优化模式下被移除，因此不能用它作为用户输入校验、权限检查等必须执行的判断。需要始终执行的校验，应使用 `if` 和 `raise`。

捕获异常时尽量具体。不要写 `except: pass` 把所有问题吞掉，否则文件读取失败、变量拼错等问题都可能被隐藏。

## 十二 文件操作与编码

### 先分清字符与字节

Python 的 `str` 表示 Unicode 文本，`bytes` 表示字节序列。文件中保存的是字节，文本读写需要在字符与字节之间转换。

**编码**是 `str → bytes`，用 `encode()`；**解码**是 `bytes → str`，用 `decode()`。UTF-8、GBK 是不同的编码规则，不能随意互换。参见 [Python Unicode 指南](https://docs.python.org/3/howto/unicode.html)。

```python
text = "你好，Python"
data = text.encode("utf-8")

print(type(text))  # <class 'str'>
print(type(data))  # <class 'bytes'>
print(len("你好"))                 # 2 个 Unicode 码点。
print(len("你好".encode("utf-8")))  # 6 个字节。
print(data.decode("utf-8"))        # 你好，Python

# 一个 bytes 元素取出来是 0 到 255 之间的整数。
print(b"ABC"[0])  # 65

gbk_data = "你好".encode("gbk")
print(gbk_data.decode("gbk"))  # 你好

try:
    gbk_data.decode("utf-8")  # 故意用错误编码解码。
except UnicodeDecodeError:
    print("这些 GBK 字节不能按 UTF-8 解码")
```

`len(str)` 统计 Unicode 码点数量，复杂表情或组合字符不一定等于肉眼看到的字符数量。也不能笼统认为所有汉字在 UTF-8 中都占三个字节，这里选用的「你」「好」各占三个字节。

### 源文件编码与数据文件编码

这是两件不同的事：

- 源文件编码决定 Python 如何理解 `.py` 文件里的文字，Python 3 默认使用 UTF-8。
- 数据文件编码决定 `open()` 如何把外部文件字节转换成字符串，通常应显式写出 `encoding`。

```python
# -*- coding: utf-8 -*-
# 这是一条源文件编码声明，若使用，应放在第一行或第二行。
# Python 3 的 UTF-8 源文件一般不需要专门写它。

message = "源文件请在编辑器里保存为 UTF-8"
print(message)
```

仅写编码声明不会自动转换文件字节，实际保存编码也必须匹配。`# coding: utf-8` 也不会替后面的 `open()` 设置文件编码。

### 文件打开模式

| 模式 | 含义 | 文件不存在时 |
| --- | --- | --- |
| `r` | 读取文本，默认模式 | 抛出异常 |
| `w` | 写入文本，已有内容会被截断 | 创建文件 |
| `a` | 追加文本到末尾 | 创建文件 |
| `x` | 仅在文件不存在时创建 | 创建；已存在则报错 |
| `rb` | 读取二进制字节 | 抛出异常 |
| `wb` | 写入二进制字节，覆盖原内容 | 创建文件 |

`+` 表示同时读写，例如 `r+`，但是否截断仍取决于基础模式。初学时把读取和写入分开更容易理解。

下面的示例会在**当前工作目录**创建或覆盖明确命名的演示文件。练习时使用单独目录，不要把 `w` 指向已有的重要文件。

### 使用 with 读写文本

`with` 负责在离开代码块时关闭文件，即使代码块中发生异常也会进行资源清理，因此通常优先使用它。文本读写方式参见 [Python 输入与输出教程](https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files)。

```python
# 写入模式 w 会替换这个演示文件的已有内容。
with open("python_notes.txt", "w", encoding="utf-8") as file:
    file.write("第一行：学习 Python\n")
    file.write("第二行：理解文件编码\n")

# 追加模式 a 不会清空前面的内容。
with open("python_notes.txt", "a", encoding="utf-8") as file:
    file.write("第三行：练习文件读写\n")

# read() 读出整个文件；大文件可改为逐行处理。
with open("python_notes.txt", "r", encoding="utf-8") as file:
    content = file.read()

print(content)

# 逐行读取，不必一次把整个文件内容放进内存。
with open("python_notes.txt", "r", encoding="utf-8") as file:
    for line_number, line in enumerate(file, start=1):
        print(line_number, line.rstrip("\r\n"))
```

`\n` 表示换行。文件读取还有 `readline()` 读取一行、`readlines()` 读取所有行并返回列表。文件游标会随读取前进，读到末尾后再次 `read()` 通常得到空字符串；需要重新读取时，可以重新打开文件或按要求使用 `seek(0)`。

### 默认编码与 BOM

未指定 `encoding` 时，默认文本编码会受 Python 版本、系统配置和 UTF-8 模式影响。显式使用实际编码，比依赖运行环境更容易复现行为。

少数 UTF-8 文本文件开头带有 BOM 标记。读取这类文件时，`utf-8-sig` 可以识别并去掉开头的 UTF-8 BOM；读取不带 BOM 的 UTF-8 文件也可以使用它。

```python
from pathlib import Path

path = Path("python_bom_demo.txt")

# utf-8-sig 写入时会添加 UTF-8 BOM，此处只用于演示。
path.write_text("姓名,成绩\n小明,90\n", encoding="utf-8-sig")

content = path.read_text(encoding="utf-8-sig")
print(content.startswith("姓名"))  # True：开头的 BOM 已被处理。

# 若按普通 UTF-8 解码，BOM 会作为开头的 \ufeff 字符保留下来。
raw_text = path.read_text(encoding="utf-8")
print(raw_text.startswith("\ufeff"))  # True
```

编码错了不一定总会报错，有时会产生乱码。`errors="ignore"` 会丢弃无法解码的数据，`errors="replace"` 会替换它；二者都不能恢复真实内容，不应拿来掩盖未知编码。应优先确认文件来源和实际编码。

### 二进制文件与路径

图片、压缩包、音频等应按二进制处理，得到的是 `bytes`，不能给二进制 `open()` 再传 `encoding`。`pathlib.Path` 用来处理路径，避免手动拼接不同系统的分隔符。

```python
from pathlib import Path

folder = Path("python_demo_data")
folder.mkdir(exist_ok=True)  # 创建演示目录，已存在则继续使用。
path = folder / "example.bin"

with path.open("wb") as file:
    file.write(bytes([0, 1, 2, 255]))

with path.open("rb") as file:
    data = file.read()

print(list(data))    # [0, 1, 2, 255]
print(path.name)     # example.bin
print(path.suffix)   # .bin
print(Path.cwd())    # 当前工作目录，决定相对路径从哪里开始。
```

相对路径并不总是相对于 `.py` 文件所在目录。如果需要相对于脚本定位文件，在普通脚本中可以使用 `Path(__file__).resolve().parent`；交互环境中不一定存在 `__file__`。

### JSON 与中文保存

JSON 可以把字典、列表、字符串、数字、布尔值和空值等数据保存成通用文本格式。JSON 文本中的布尔值写作 `true`、`false`，空值写作 `null`；在 Python 对象中则是 `True`、`False`、`None`。

```python
import json
from pathlib import Path

student = {"name": "小明", "scores": [80, 90, 100], "active": True}
path = Path("python_student.json")

with path.open("w", encoding="utf-8") as file:
    # ensure_ascii=False 让中文直接以可读字符写入 JSON 文本。
    # indent=2 让文件按两格缩进排版。
    json.dump(student, file, ensure_ascii=False, indent=2)

with path.open("r", encoding="utf-8") as file:
    loaded = json.load(file)

print(loaded["name"])    # 小明
print(loaded["scores"])  # [80, 90, 100]
```

`ensure_ascii=False` 控制 JSON 转义方式，`encoding="utf-8"` 控制文件的字节编码，二者作用不同。集合和普通自定义类实例不能直接交给默认的 `json.dump()`，通常先整理为字典和列表。

## 十三 模块与自定义包

### 模块是什么

通常，一个 `.py` 文件就是一个模块。把函数放进模块后，其他文件可以导入使用，不必到处复制代码。

先创建下面的两个文件，放在同一个 `module_demo` 目录里。

```text
module_demo/
├── math_tools.py
└── main.py
```

`math_tools.py` 保存可复用的计算函数：

```python
# 文件：module_demo/math_tools.py

def add(a, b):
    """返回两个数的和。"""
    return a + b


def average(numbers):
    """计算平均值；没有数据时抛出异常。"""
    if not numbers:
        raise ValueError("不能对空序列计算平均值")
    return sum(numbers) / len(numbers)
```

`main.py` 导入并调用这些函数：

```python
# 文件：module_demo/main.py
import math_tools
from math_tools import average
from math_tools import add as add_numbers

print(math_tools.add(2, 3))  # 5：通过模块名访问。
print(average([80, 90]))    # 85.0：直接导入函数后使用。
print(add_numbers(10, 20))  # 30：as 为导入的名称起别名。
```

在终端进入该目录运行：

```bash
cd module_demo
python main.py
```

`import math_tools` 保留模块名，代码来源通常更清楚。`from math_tools import average` 适合只使用少数函数时。不要习惯性使用 `from math_tools import *`，否则不容易看出名字来自哪里，也容易覆盖已有名字。

### 包是什么

当多个相关模块需要放在一起时，可以组织成包。这里采用带有 `__init__.py` 的普通包结构；Python 也支持不依赖该文件的命名空间包，但入门时先使用普通包更直观。参见 [Python 模块与包教程](https://docs.python.org/3/tutorial/modules.html#packages)。

新建独立的 `package_demo` 目录：

```text
package_demo/
├── main.py
└── learning_tools/
    ├── __init__.py
    ├── __main__.py
    └── calculator.py
```

各文件职责如下：`calculator.py` 放计算功能，`__init__.py` 初始化包并提供常用导入入口，`__main__.py` 定义通过 `python -m learning_tools` 运行这个包时要做什么，外层 `main.py` 演示调用。

先写计算模块：

```python
# 文件：package_demo/learning_tools/calculator.py

def average(numbers):
    """计算一组数的平均值。"""
    if not numbers:
        raise ValueError("数据不能为空")
    return sum(numbers) / len(numbers)


def passed_scores(scores, threshold=60):
    """返回达到指定分数线的成绩。"""
    return [score for score in scores if score >= threshold]
```

再提供包的导入入口：

```python
# 文件：package_demo/learning_tools/__init__.py

# 开头的点表示从当前包内导入，而不是寻找顶层 calculator 模块。
from .calculator import average, passed_scores
```

然后写调用方：

```python
# 文件：package_demo/main.py
from learning_tools import average, passed_scores


def main():
    scores = [55, 70, 85, 90]
    print(f"平均分：{average(scores):.1f}")  # 平均分：75.0
    print("及格成绩：", passed_scores(scores))  # [70, 85, 90]


if __name__ == "__main__":
    main()
```

最后写包作为程序运行时的入口：

```python
# 文件：package_demo/learning_tools/__main__.py
from .calculator import average


def main():
    print(f"包运行成功，平均值为 {average([80, 90, 100]):.1f}")


if __name__ == "__main__":
    main()
```

终端进入 `package_demo` 后，可以运行调用脚本，也可以直接运行这个包：

```bash
cd package_demo

# 方式一：运行外层调用脚本。
python main.py

# 方式二：以包的形式运行，执行 learning_tools/__main__.py。
python -m learning_tools
```

### __name__ 与导入路径

直接运行一个文件时，它的 `__name__` 通常是 `"__main__"`；作为模块被导入时，则是模块名。`if __name__ == "__main__":` 可以让演示代码只在直接执行时运行，避免别人导入函数就自动启动程序。

```python
def main():
    print("这里放脚本直接运行时要执行的操作")


print(f"当前模块名称：{__name__}")

if __name__ == "__main__":
    main()
```

首次导入模块时，模块顶层语句会执行，因此不要在包导入时就弹输入提示、写文件或发送请求。同一解释器中常规的再次导入通常复用已缓存的模块。

包内相对导入依赖包上下文。不要直接运行 `python learning_tools/__main__.py` 后，再期待 `.calculator` 仍按包导入规则工作；应在包的上层目录执行 `python -m learning_tools`。

另一个常见问题是文件重名：不要随意把自己的文件命名为 `json.py`、`keyword.py`、`array.py` 或 `numpy.py`，否则可能遮住要导入的标准库或第三方模块。

### 自定义包与安装包的区别

前面的普通包已经可以在该项目结构中导入，**不必先发布到包仓库**。如果以后要让其他项目安装使用，再学习 `pyproject.toml`、构建和发布。

第三方包则需要先安装。为了把项目依赖分开，可以使用项目虚拟环境。下面以 Windows PowerShell 为例，直接调用虚拟环境中的解释器，不要求修改系统执行策略：

```powershell
# 在自己的练习项目目录中创建虚拟环境。
python -m venv .venv

# 只向这个项目的虚拟环境安装 NumPy。
.\.venv\Scripts\python.exe -m pip install numpy

# 用同一个环境运行自己的练习文件。
.\.venv\Scripts\python.exe practice.py
```

macOS 或 Linux 对应的解释器通常位于 `.venv/bin/python`。遇到「安装了却无法导入」时，先检查安装和运行是否使用同一个解释器，而不是反复安装。

## 十四 综合案例 学生成绩报告

下面把前面的知识组合成一个可以独立运行的小程序：用字典和列表保存原始数据，用类表示学生，用函数计算和整理，用 `lambda` 排序，用异常处理无效成绩或文件写入失败，最后把中文报告保存成 UTF-8 JSON。

把整段代码保存为 `student_report.py`。它不依赖上一章的自定义包，直接执行 `python student_report.py` 即可。运行会创建或覆盖当前目录下的 `student_report.json`。

```python
import json
from pathlib import Path


class InvalidScoreError(ValueError):
    """成绩超出允许范围。"""
    pass


def check_score(score):
    """示例约定传入数值，检查它是否在成绩范围内。"""
    if not 0 <= score <= 100:
        raise InvalidScoreError(f"成绩必须在 0 到 100 之间：{score}")
    return score


def get_level(average_score):
    """通过条件判断给出成绩等级。"""
    if average_score >= 90:
        return "优秀"
    if average_score >= 80:
        return "良好"
    if average_score >= 60:
        return "及格"
    return "需要努力"


class Student:
    def __init__(self, name, scores):
        self.name = name
        # 推导式创建每个实例自己的成绩列表，并检查每个成绩。
        self.scores = [check_score(score) for score in scores]

    def average(self):
        if not self.scores:
            raise InvalidScoreError(f"{self.name}没有成绩，无法计算平均分")
        return sum(self.scores) / len(self.scores)

    def to_dict(self):
        average_score = self.average()
        return {
            "name": self.name,
            "scores": self.scores,
            "average": round(average_score, 2),
            "level": get_level(average_score),
        }


def save_report(records, path):
    """接收已整理好的字典列表，保存为中文 JSON。"""
    with path.open("w", encoding="utf-8") as file:
        json.dump(records, file, ensure_ascii=False, indent=2)


def main():
    raw_students = [
        {"name": "小明", "scores": [80, 85, 90]},
        {"name": "小红", "scores": [95, 92, 98]},
        {"name": "小刚", "scores": [55, 60, 65]},
    ]

    try:
        # 根据原始字典创建学生对象。
        students = [
            Student(record["name"], record["scores"])
            for record in raw_students
        ]

        # 按平均分从高到低排序。
        ranked = sorted(students, key=lambda student: student.average(), reverse=True)
        report = [student.to_dict() for student in ranked]

        for rank, record in enumerate(report, start=1):
            print(
                f"第 {rank} 名：{record['name']}，"
                f"平均分 {record['average']:.2f}，{record['level']}"
            )

        output_path = Path("student_report.json")
        save_report(report, output_path)
    except InvalidScoreError as error:
        print(f"成绩数据有误：{error}")
    except OSError as error:
        print(f"无法保存报告：{error}")
    else:
        print(f"报告已保存到：{output_path.resolve()}")


if __name__ == "__main__":
    main()
```

正常运行时，成绩输出为：

```text
第 1 名：小红，平均分 95.00，优秀
第 2 名：小明，平均分 85.00，良好
第 3 名：小刚，平均分 60.00，及格
报告已保存到：当前工作目录中的 student_report.json 的绝对路径
```

可以做三个小改动来检验自己是否真正理解：把一个成绩改成 `120`，观察自定义异常；给一位学生传入空成绩列表，观察平均分校验；把排序的 `reverse=True` 改为 `False`，观察排名顺序。

如果想进一步练习模块化，可以把 `Student` 和异常类移入自己的包，再让入口文件负责创建数据和调用保存函数。

## 十五 学完之后如何练习

不要只看示例的输出，试着先预测结果，再运行验证。遇到结果不同，回到变量绑定、分支顺序、容器是否共享、函数返回值和文件编码这几个问题上检查。

建议按下面的顺序完成练习：

1. **简单计算器**：输入两个数字，选择加减乘除；验证除数为零和非数字输入能得到明确提示。
2. **成绩统计**：用列表保存成绩，计算最高分、最低分、平均分和及格人数；明确空列表如何处理。
3. **词频统计**：把文本拆成单词，用字典累计出现次数，再按次数排序；先统一大小写。
4. **学生对象**：定义学生类，保存姓名与成绩，用实例方法计算平均分；验证两个实例不共享成绩列表。
5. **文件报告**：读取 UTF-8 文本或 JSON，处理后再保存；分别观察文件不存在、内容格式错误时的异常。
6. **自定义工具包**：把统计函数和学生类拆到不同模块，用入口脚本导入调用；分别练习脚本运行与 `python -m`。

下面这个小例子把字符串、循环、字典和排序组合起来，可以作为词频统计的起点：

```python
text = "Python is fun Python is useful"
counts = {}

for word in text.lower().split():
    counts[word] = counts.get(word, 0) + 1

for word, count in sorted(counts.items(), key=lambda item: item[1], reverse=True):
    print(word, count)

# python 2
# is 2
# fun 1
# useful 1
```

当你能独立完成「接收数据 → 校验 → 计算 → 组织结果 → 保存 → 拆成模块」这条流程时，就可以开始写有实际用途的小工具了。
