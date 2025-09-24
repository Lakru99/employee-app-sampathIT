package org.example.dto;

import lombok.*;

import java.math.BigDecimal;

@Data
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@ToString

public class Employee {
    private Long employeeId;
    private String employeeFName;
    private String employeeLName;
    private String employeeEmail;
    private BigDecimal employeeSalary;
}
