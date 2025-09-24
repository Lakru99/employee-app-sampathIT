package org.example.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;

@Data
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@ToString
@Entity
@Table(name = "employee")

public class EmployeeEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long employeeId;
    private String employeeFName;
    private String employeeLName;
    private String employeeEmail;
    @Column(name = "salary", precision = 15, scale = 2, nullable = false)
    private BigDecimal employeeSalary;
}
